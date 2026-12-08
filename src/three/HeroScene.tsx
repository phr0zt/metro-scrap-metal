import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, PerformanceMonitor } from '@react-three/drei'
import {
  Bloom,
  BrightnessContrast,
  ChromaticAberration,
  EffectComposer,
  HueSaturation,
  Noise,
  Vignette,
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { scrollState } from '../lib/scrollState'
import { Backdrop } from './Backdrop'
import { createMetalMaterial, disposeMaterials, type MetalLook } from './metalSurface'

type MetalKind = 'copper' | 'brass' | 'aluminum' | 'steel'

/**
 * Palette: copper orange, brass gold, aluminum silver, steel dark grey.
 * `roughness` is an upper bound — the shared ORM map modulates it down (see metalSurface.ts).
 */
const METALS: Record<MetalKind, MetalLook> = {
  copper: { color: '#ff7a1a', roughness: 0.58, metalness: 0.92, emissive: '#3a1200', emissiveIntensity: 0.6, envMapIntensity: 2.2 },
  brass: { color: '#e2b84a', roughness: 0.6, metalness: 0.92, emissive: '#1a1000', emissiveIntensity: 0.4, envMapIntensity: 2 },
  aluminum: { color: '#dfe3e8', roughness: 0.48, metalness: 0.9, clearcoat: 0.55, clearcoatRoughness: 0.35, envMapIntensity: 1.9 },
  steel: { color: '#6d7580', roughness: 0.72, metalness: 0.9, anisotropy: 0.65, envMapIntensity: 1.8 },
}
const METAL_KINDS = Object.keys(METALS) as MetalKind[]
const VARIANTS = [0, 1] as const

/** Deterministic PRNG so the yard looks the same every load. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Crumple a geometry by pushing vertices along their normals with pseudo-noise. */
function crumple(geo: THREE.BufferGeometry, amount: number, rand: () => number) {
  // Polyhedron geometries are already non-indexed; only unweld when there is an index.
  const g = geo.index ? geo.toNonIndexed() : geo
  if (g !== geo) geo.dispose()
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  const seedA = rand() * 10
  const seedB = rand() * 10
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const n =
      Math.sin(v.x * 3.1 + seedA) * Math.cos(v.y * 2.7 + seedB) * Math.sin(v.z * 3.3 + seedA * 0.5)
    v.multiplyScalar(1 + n * amount)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

type ChunkSpec = {
  kind: MetalKind
  variant: (typeof VARIANTS)[number]
  geo: THREE.BufferGeometry
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  speed: number
  floatIntensity: number
}

function buildChunks(count: number): ChunkSpec[] {
  const rand = mulberry32(1337)
  const kinds: MetalKind[] = ['copper', 'copper', 'brass', 'aluminum', 'steel', 'steel', 'copper']
  const out: ChunkSpec[] = []
  for (let i = 0; i < count; i++) {
    const kind = kinds[Math.floor(rand() * kinds.length)]
    const type = rand()
    let geo: THREE.BufferGeometry
    if (type < 0.35) {
      geo = crumple(new THREE.IcosahedronGeometry(1, 2), 0.28, rand)
    } else if (type < 0.6) {
      geo = crumple(new THREE.DodecahedronGeometry(1, 1), 0.22, rand)
    } else if (type < 0.8) {
      geo = new THREE.CylinderGeometry(0.42, 0.42, 2.4, 24, 1, false)
    } else {
      geo = new THREE.TorusKnotGeometry(0.6, 0.18, 96, 12, 2, 3)
    }
    const angle = rand() * Math.PI * 2
    const radius = 2.6 + rand() * 5
    out.push({
      kind,
      variant: rand() < 0.5 ? 0 : 1,
      geo,
      position: [Math.cos(angle) * radius, (rand() - 0.5) * 5.5, Math.sin(angle) * radius - 2 - rand() * 4],
      rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
      // Kept small on purpose: at this size the low-poly facets read as debris, not as blobs.
      scale: 0.16 + rand() * 0.34,
      speed: 0.4 + rand() * 0.8,
      floatIntensity: 0.6 + rand() * 1.2,
    })
  }
  return out
}

type MaterialPool = Record<MetalKind, Record<(typeof VARIANTS)[number], THREE.MeshPhysicalMaterial>>

/** One material per (kind, variant) — 8 total — shared by all 26 chunks. */
function useMaterialPool(): MaterialPool {
  const pool = useMemo(() => {
    const out = {} as MaterialPool
    for (const kind of METAL_KINDS) {
      out[kind] = { 0: createMetalMaterial(METALS[kind], 0), 1: createMetalMaterial(METALS[kind], 1) }
    }
    return out
  }, [])
  useEffect(
    () => () => {
      disposeMaterials(METAL_KINDS.flatMap((k) => VARIANTS.map((v) => pool[k][v])))
    },
    [pool],
  )
  return pool
}

function Chunk({ spec, material }: { spec: ChunkSpec; material: THREE.MeshPhysicalMaterial }) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (!mesh.current) return
    mesh.current.rotation.x += dt * 0.12 * spec.speed
    mesh.current.rotation.y += dt * 0.18 * spec.speed
  })
  return (
    <Float speed={spec.speed * 1.4} rotationIntensity={0.3} floatIntensity={spec.floatIntensity}>
      <mesh
        ref={mesh}
        geometry={spec.geo}
        material={material}
        position={spec.position}
        rotation={spec.rotation}
        scale={spec.scale}
      />
    </Float>
  )
}

/** The hero piece: a big crumpled copper bale front and centre. */
function HeroCopper() {
  const ref = useRef<THREE.Mesh>(null)
  // Was radius 1.55 (filled half the viewport). Smaller so it sits in the yard rather than in front of it.
  const geo = useMemo(() => crumple(new THREE.IcosahedronGeometry(0.65, 3), 0.2, mulberry32(42)), [])
  const material = useMemo(
    () =>
      createMetalMaterial(
        {
          color: '#ff8a2a',
          roughness: 0.56,
          metalness: 0.92,
          emissive: '#3a1200',
          emissiveIntensity: 0.75,
          envMapIntensity: 2.4,
          normalScale: 0.8,
        },
        1,
      ),
    [],
  )
  useEffect(
    () => () => {
      geo.dispose()
      material.dispose()
    },
    [geo, material],
  )
  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.15
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
  })
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} geometry={geo} material={material} position={[1.6, -0.1, 0]} />
    </Float>
  )
}

/** Sparks / dust drifting through the yard. */
function Particles({ count = 420 }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const rand = mulberry32(7)
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 24
      arr[i * 3 + 1] = (rand() - 0.5) * 14
      arr[i * 3 + 2] = (rand() - 0.5) * 18 - 4
    }
    return arr
  }, [count])
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.015
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ffb469"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Camera rig: mouse parallax + scroll-driven dolly. */
function Rig() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3())
  useFrame((state, dt) => {
    const p = scrollState.heroProgress // 0 at top → 1 when hero scrolled past
    const mx = state.pointer.x
    const my = state.pointer.y
    target.current.set(mx * 0.9 - p * 2.5, my * 0.5 + p * 1.5, 9 - p * 4)
    camera.position.lerp(target.current, 1 - Math.exp(-dt * 3))
    camera.lookAt(0.6, -0.1 - p * 1.2, 0)
  })
  return null
}

function Yard() {
  // More, smaller pieces: the first 26 are unchanged (seeded PRNG), the extra ten fill the gaps left by the downsizing.
  const chunks = useMemo(() => buildChunks(36), [])
  const pool = useMaterialPool()
  const group = useRef<THREE.Group>(null)
  useEffect(
    () => () => {
      for (const c of chunks) c.geo.dispose()
    },
    [chunks],
  )
  useFrame((state, dt) => {
    if (!group.current) return
    const p = scrollState.heroProgress
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.12 + p * 0.9, 3, dt)
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, -p * 2.2, 3, dt)
  })
  return (
    <group ref={group}>
      <HeroCopper />
      {chunks.map((c, i) => (
        <Chunk key={i} spec={c} material={pool[c.kind][c.variant]} />
      ))}
      <Particles />
    </group>
  )
}

export function HeroScene() {
  const [dpr, setDpr] = useState(1.5)
  const [degraded, setDegraded] = useState(false)
  const caOffset = useMemo(() => new THREE.Vector2(0.0006, 0.0006), [])
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 9], fov: 40, near: 0.1, far: 80 }}
      gl={{
        antialias: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      shadows={false}
      style={{ position: 'absolute', inset: 0 }}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
    >
      <PerformanceMonitor
        onIncline={() => setDpr(Math.min(2, window.devicePixelRatio))}
        onDecline={() => {
          setDpr(1)
          setDegraded(true)
        }}
      />
      <color attach="background" args={['#0a0a0b']} />
      <fog attach="fog" args={['#0a0a0b', 13, 30]} />
      <Suspense fallback={null}>
        <Rig />
        <Backdrop />
        <Yard />
        <ambientLight intensity={0.3} />
        <hemisphereLight args={['#fff1dc', '#1a1208', 0.8]} />
        {/* Key: warm, high from the right. */}
        <directionalLight position={[5, 8, 6]} intensity={2.4} color="#ffe2c4" />
        <spotLight position={[6, 8, 6]} angle={0.5} penumbra={1} intensity={110} color="#ffd9b0" />
        {/* Fill: brand orange bounce from the lower left. */}
        <pointLight position={[-6, -2, 4]} intensity={36} color="#ff7a1a" />
        {/* Rim: cool-green kicker from behind so edges separate from the plate. */}
        <pointLight position={[0, 3, -6]} intensity={12} color="#1ed66a" />
        <Environment resolution={256} frames={1}>
          {/* Dim warm dome: gives every facet a floor of reflected light so metals never read as black plastic. */}
          <mesh scale={60}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshBasicMaterial color="#3a2616" side={THREE.BackSide} toneMapped={false} />
          </mesh>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} color="#fff1e0" />
            <Lightformer form="ring" intensity={2.2} position={[-5, 1, -1]} scale={6} color="#ff8a2a" />
            <Lightformer form="rect" intensity={3} position={[5, -1, 2]} scale={[10, 2, 1]} color="#dfe7ff" />
            <Lightformer form="rect" intensity={1} position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} color="#202024" />
            <Lightformer form="rect" intensity={1.5} position={[10, 2, -3]} rotation-y={-Math.PI / 2} scale={[12, 4, 1]} color="#ffffff" />
            {/* Dim warm "yard" fill so metal faces that mirror empty sky never go pure black. */}
            <Lightformer form="rect" intensity={0.7} position={[0, 0, -14]} scale={[40, 24, 1]} color="#5a3a24" />
            <Lightformer form="rect" intensity={0.5} position={[-12, 0, 0]} rotation-y={Math.PI / 2} scale={[24, 24, 1]} color="#3a2416" />
          </group>
        </Environment>
        {!degraded && (
          <EffectComposer multisampling={0}>
            {/* HDR-side: only hot copper speculars and emissive cores cross the threshold. */}
            <Bloom mipmapBlur luminanceThreshold={0.9} luminanceSmoothing={0.25} intensity={0.75} radius={0.55} />
            <ChromaticAberration offset={caOffset} radialModulation modulationOffset={0.45} />
            {/* Display-side grade: a touch more saturation + contrast → warm orange on near-black. */}
            <HueSaturation saturation={0.12} />
            <BrightnessContrast brightness={-0.02} contrast={0.14} />
            <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.22} />
            <Vignette eskil={false} offset={0.2} darkness={0.85} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  )
}

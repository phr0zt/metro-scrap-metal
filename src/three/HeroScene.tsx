import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { Bloom, ChromaticAberration, EffectComposer, Noise, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Suspense, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { scrollState } from '../lib/scrollState'

type MetalKind = 'copper' | 'brass' | 'aluminum' | 'steel'

const METALS: Record<MetalKind, { color: string; roughness: number; emissive?: string }> = {
  copper: { color: '#ff7a1a', roughness: 0.28, emissive: '#2a0d00' },
  brass: { color: '#e2b84a', roughness: 0.32 },
  aluminum: { color: '#dfe3e8', roughness: 0.22 },
  steel: { color: '#6d7580', roughness: 0.42 },
}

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
  const g = geo.toNonIndexed()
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
      geo,
      position: [Math.cos(angle) * radius, (rand() - 0.5) * 5.5, Math.sin(angle) * radius - 2 - rand() * 4],
      rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
      scale: 0.35 + rand() * 0.75,
      speed: 0.4 + rand() * 0.8,
      floatIntensity: 0.6 + rand() * 1.2,
    })
  }
  return out
}

function Chunk({ spec }: { spec: ChunkSpec }) {
  const mesh = useRef<THREE.Mesh>(null)
  const m = METALS[spec.kind]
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
        position={spec.position}
        rotation={spec.rotation}
        scale={spec.scale}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={m.color}
          metalness={0.9}
          roughness={m.roughness + 0.08}
          emissive={m.emissive ?? '#000000'}
          emissiveIntensity={0.6}
          envMapIntensity={1.8}
        />
      </mesh>
    </Float>
  )
}

/** The hero piece: a big crumpled copper bale front and centre. */
function HeroCopper() {
  const ref = useRef<THREE.Mesh>(null)
  const geo = useMemo(() => crumple(new THREE.IcosahedronGeometry(1.55, 4), 0.2, mulberry32(42)), [])
  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.15
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
  })
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.8}>
      <mesh ref={ref} geometry={geo} position={[1.6, -0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color="#ff8a2a"
          metalness={0.92}
          roughness={0.3}
          emissive="#3a1200"
          emissiveIntensity={0.7}
          envMapIntensity={2}
        />
      </mesh>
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
  const chunks = useMemo(() => buildChunks(26), [])
  const group = useRef<THREE.Group>(null)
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
        <Chunk key={i} spec={c} />
      ))}
      <Particles />
    </group>
  )
}

export function HeroScene() {
  const [dpr, setDpr] = useState(1.5)
  const [degraded, setDegraded] = useState(false)
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 9], fov: 40, near: 0.1, far: 80 }}
      gl={{ antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 }}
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
        <Yard />
        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#fff4e6', '#1a1208', 0.9]} />
        <directionalLight position={[5, 8, 6]} intensity={2.6} color="#ffe2c4" />
        <spotLight position={[6, 8, 6]} angle={0.5} penumbra={1} intensity={120} color="#ffd9b0" />
        <pointLight position={[-6, -2, 4]} intensity={40} color="#ff7a1a" />
        <pointLight position={[0, 3, -6]} intensity={10} color="#1ed66a" />
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} color="#fff1e0" />
            <Lightformer form="ring" intensity={2} position={[-5, 1, -1]} scale={6} color="#ff8a2a" />
            <Lightformer form="rect" intensity={3} position={[5, -1, 2]} scale={[10, 2, 1]} color="#dfe7ff" />
            <Lightformer form="rect" intensity={1} position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[20, 20, 1]} color="#202024" />
            <Lightformer form="rect" intensity={1.5} position={[10, 2, -3]} rotation-y={-Math.PI / 2} scale={[12, 4, 1]} color="#ffffff" />
          </group>
        </Environment>
        {!degraded && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.2} intensity={0.9} radius={0.6} />
            <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation modulationOffset={0.4} />
            <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.25} />
            <Vignette eskil={false} offset={0.2} darkness={0.85} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  )
}

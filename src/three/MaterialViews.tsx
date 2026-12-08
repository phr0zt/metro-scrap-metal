import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, View } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import type { MetalKind } from '../data/types'
import { createMetalMaterial, type MetalLook } from './metalSurface'

type Shape = 'bale' | 'pipe' | 'knot' | 'ingot' | 'coil' | 'car'

/** Same palette as the hero; `roughness` is an upper bound modulated by the shared ORM map. */
const LOOK: Record<MetalKind, MetalLook & { shape: Shape }> = {
  copper: { color: '#ff7a1a', roughness: 0.52, metalness: 0.92, emissive: '#2a0d00', emissiveIntensity: 0.45, envMapIntensity: 2, shape: 'pipe' },
  brass: { color: '#e2b84a', roughness: 0.54, metalness: 0.92, emissive: '#1a1000', emissiveIntensity: 0.3, envMapIntensity: 1.9, shape: 'knot' },
  aluminum: { color: '#dfe3e8', roughness: 0.42, metalness: 0.9, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 1.8, shape: 'ingot' },
  steel: { color: '#6d7580', roughness: 0.7, metalness: 0.9, anisotropy: 0.6, envMapIntensity: 1.7, normalScale: 0.9, shape: 'bale' },
  wire: { color: '#ff8c3a', roughness: 0.56, metalness: 0.92, emissive: '#2a0d00', emissiveIntensity: 0.35, envMapIntensity: 1.9, shape: 'coil' },
  lead: { color: '#5c5f66', roughness: 0.85, metalness: 0.82, envMapIntensity: 1.5, normalScale: 1, shape: 'ingot' },
  stainless: { color: '#c9ced6', roughness: 0.34, metalness: 0.95, anisotropy: 0.85, envMapIntensity: 2, normalScale: 0.35, shape: 'pipe' },
  auto: { color: '#8a2f2a', roughness: 0.55, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.5, shape: 'car' },
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function crumple(geo: THREE.BufferGeometry, amount: number, seed: number) {
  const rand = mulberry32(seed)
  const g = geo.index ? geo.toNonIndexed() : geo
  if (g !== geo) geo.dispose()
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  const a = rand() * 10
  const b = rand() * 10
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const n = Math.sin(v.x * 3.1 + a) * Math.cos(v.y * 2.7 + b) * Math.sin(v.z * 3.3 + a * 0.5)
    v.multiplyScalar(1 + n * amount)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

function buildShape(shape: Shape, seed: number): THREE.BufferGeometry {
  switch (shape) {
    case 'bale':
      return crumple(new THREE.BoxGeometry(1.5, 1.1, 1.1, 10, 10, 10), 0.12, seed)
    case 'pipe':
      return new THREE.TorusGeometry(0.75, 0.22, 24, 48, Math.PI * 1.35)
    case 'knot':
      return new THREE.TorusKnotGeometry(0.6, 0.2, 128, 16, 2, 3)
    case 'ingot':
      return new THREE.CylinderGeometry(0.75, 0.95, 0.5, 4, 1)
    case 'coil':
      return new THREE.TorusGeometry(0.7, 0.3, 32, 64)
    case 'car':
      return crumple(new THREE.BoxGeometry(1.8, 0.7, 1, 12, 6, 8), 0.1, seed)
  }
}

function Specimen({ kind }: { kind: MetalKind }) {
  const look = LOOK[kind]
  const geo = useMemo(() => buildShape(look.shape, kind.length * 31), [look.shape, kind])
  const material = useMemo(() => createMetalMaterial(look, 1), [look])
  useEffect(
    () => () => {
      geo.dispose()
      material.dispose()
    },
    [geo, material],
  )
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.35
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.25
  })
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.5}>
      {/* ~60% of the old size: leaves air around the piece so the low-poly facets read, instead of filling the card. */}
      <mesh ref={ref} geometry={geo} material={material} scale={0.62} />
    </Float>
  )
}

export function MaterialView({ kind, className }: { kind: MetalKind; className?: string }) {
  return (
    <View className={className}>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#fff4e8', '#101010', 0.8]} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#fff2e2" />
      <spotLight position={[4, 6, 5]} intensity={80} angle={0.5} penumbra={1} color="#fff2e2" />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#1ed66a" />
      <pointLight position={[3, -3, -2]} intensity={14} color="#ff7a1a" />
      <Specimen kind={kind} />
    </View>
  )
}

/**
 * One shared canvas that renders every MaterialView into its tracked DOM rect.
 *
 * The canvas is pinned to the viewport (`position: fixed`), not to the section. drei's
 * `View` offsets each tracked rect by the canvas's own viewport position, and fiber only
 * re-measures that position on a 50 ms scroll debounce. A section-anchored canvas therefore
 * drifts against its cards for the whole of a Lenis smooth scroll — the specimens were
 * drawn a card-height below their thumbnails. Fixed to the viewport, that offset is a
 * constant 0 and only the per-frame card rect matters.
 *
 * Because it now covers the whole page, the loop is paused (and the canvas hidden) while
 * the materials section is well outside the viewport.
 */
export function MaterialsCanvas({ eventSource }: { eventSource: RefObject<HTMLElement | null> }) {
  const [active, setActive] = useState(true)
  useEffect(() => {
    const el = eventSource.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '40% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [eventSource])
  return (
    <Canvas
      eventSource={eventSource as RefObject<HTMLElement>}
      className="materials__canvas"
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      camera={{ position: [0, 0, 4.2], fov: 35 }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', visibility: active ? 'visible' : 'hidden' }}
    >
      <View.Port />
      <Environment resolution={128} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} color="#fff1e0" />
          <Lightformer form="rect" intensity={3} position={[5, -1, 2]} scale={[10, 2, 1]} color="#dfe7ff" />
          <Lightformer form="ring" intensity={2} position={[-5, 1, -1]} scale={6} color="#1ed66a" />
          <Lightformer form="rect" intensity={1.5} position={[10, 2, -3]} rotation-y={-Math.PI / 2} scale={[12, 4, 1]} color="#ffffff" />
        </group>
      </Environment>
    </Canvas>
  )
}

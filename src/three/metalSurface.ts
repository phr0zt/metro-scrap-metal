import * as THREE from 'three'

/**
 * Procedural "crumpled / oxidised metal" surface maps + a shared material factory.
 *
 * Two tileable 256² DataTextures are generated once (lazily, on first use) and shared
 * by every metal material in both canvases:
 *  - normalMap : tangent-space normals from a dented / creased height field
 *  - ormMap    : G = roughness modulation (0.55..1), B = metalness modulation (oxidation spots)
 *
 * Both are plain Linear (data) textures — only albedo maps get SRGBColorSpace.
 */

const SIZE = 256
const LATTICE = 64

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Tileable bilinear value-noise lattice; period = LATTICE cells. */
function makeLattice(rand: () => number) {
  const n = LATTICE
  const v = new Float32Array(n * n)
  for (let i = 0; i < v.length; i++) v[i] = rand()
  return (x: number, y: number) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const fx = x - xi
    const fy = y - yi
    const sx = fx * fx * (3 - 2 * fx)
    const sy = fy * fy * (3 - 2 * fy)
    const x0 = ((xi % n) + n) % n
    const x1 = (x0 + 1) % n
    const y0 = ((yi % n) + n) % n
    const y1 = (y0 + 1) % n
    const a = v[y0 * n + x0]
    const b = v[y0 * n + x1]
    const c = v[y1 * n + x0]
    const d = v[y1 * n + x1]
    const top = a + (b - a) * sx
    const bot = c + (d - c) * sx
    return top + (bot - top) * sy
  }
}

/** fBm over integer frequencies so the result tiles at SIZE. */
function fbm(sample: (x: number, y: number) => number, x: number, y: number, octaves: number, baseFreq: number) {
  let sum = 0
  let amp = 0.5
  let norm = 0
  let freq = baseFreq
  for (let o = 0; o < octaves; o++) {
    sum += sample((x / SIZE) * freq, (y / SIZE) * freq) * amp
    norm += amp
    amp *= 0.5
    freq *= 2
  }
  return sum / norm
}

export type SurfaceMaps = { normalMap: THREE.DataTexture; ormMap: THREE.DataTexture }

let cache: SurfaceMaps | null = null

export function getSurfaceMaps(): SurfaceMaps {
  if (cache) return cache

  const rand = mulberry32(2024)
  const dents = makeLattice(rand)
  const creases = makeLattice(rand)
  const spots = makeLattice(rand)
  const grain = makeLattice(rand)

  // Height field: soft dents + sharp creases (ridged noise).
  const height = new Float32Array(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const soft = fbm(dents, x, y, 4, 3)
      const ridge = 1 - Math.abs(fbm(creases, x, y, 3, 6) * 2 - 1)
      height[y * SIZE + x] = soft * 0.6 + ridge * ridge * 0.4
    }
  }

  const normalData = new Uint8Array(SIZE * SIZE * 4)
  const ormData = new Uint8Array(SIZE * SIZE * 4)
  const strength = 3.2
  const h = (x: number, y: number) => height[(((y % SIZE) + SIZE) % SIZE) * SIZE + (((x % SIZE) + SIZE) % SIZE)]

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4
      // Tangent-space normal (OpenGL convention, +Y up) from central differences.
      let nx = (h(x - 1, y) - h(x + 1, y)) * strength
      let ny = (h(x, y - 1) - h(x, y + 1)) * strength
      let nz = 1
      const len = Math.hypot(nx, ny, nz)
      nx /= len
      ny /= len
      nz /= len
      normalData[i] = (nx * 0.5 + 0.5) * 255
      normalData[i + 1] = (ny * 0.5 + 0.5) * 255
      normalData[i + 2] = (nz * 0.5 + 0.5) * 255
      normalData[i + 3] = 255

      // Oxidation / dirt spots: low-frequency blobs, thresholded.
      const spot = fbm(spots, x, y, 3, 2)
      const oxide = THREE.MathUtils.smoothstep(spot, 0.56, 0.7)
      const fine = fbm(grain, x, y, 4, 12)
      // G: roughness factor — creases and oxide are rougher, fine grain adds texture.
      const rough = 0.55 + 0.3 * fine + 0.15 * oxide + 0.1 * (1 - h(x, y))
      // B: metalness factor — oxide patches read slightly dielectric.
      const metal = 1 - oxide * 0.3
      ormData[i] = 255
      ormData[i + 1] = Math.min(255, rough * 255)
      ormData[i + 2] = metal * 255
      ormData[i + 3] = 255
    }
  }

  const normalMap = new THREE.DataTexture(normalData, SIZE, SIZE, THREE.RGBAFormat)
  const ormMap = new THREE.DataTexture(ormData, SIZE, SIZE, THREE.RGBAFormat)
  for (const t of [normalMap, ormMap]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.minFilter = THREE.LinearMipmapLinearFilter
    t.magFilter = THREE.LinearFilter
    t.generateMipmaps = true
    t.anisotropy = 4
    t.repeat.set(2, 2)
    t.needsUpdate = true
  }

  cache = { normalMap, ormMap }
  return cache
}

export type MetalLook = {
  color: string
  /** Upper-bound roughness; the ORM map modulates it down to ~55%. */
  roughness: number
  metalness?: number
  emissive?: string
  emissiveIntensity?: number
  envMapIntensity?: number
  /** Painted / anodised / lacquered surfaces. */
  clearcoat?: number
  clearcoatRoughness?: number
  /** Brushed steel / stainless. */
  anisotropy?: number
  normalScale?: number
}

/**
 * Build one MeshPhysicalMaterial for a metal look. `variant` nudges roughness and
 * normal strength so a shared-per-kind material pool still reads as individual chunks.
 */
export function createMetalMaterial(look: MetalLook, variant = 0): THREE.MeshPhysicalMaterial {
  const { normalMap, ormMap } = getSurfaceMaps()
  const roughMul = variant === 0 ? 0.9 : 1.12
  const ns = (look.normalScale ?? 0.65) * (variant === 0 ? 0.85 : 1.15)
  const m = new THREE.MeshPhysicalMaterial({
    color: look.color,
    metalness: look.metalness ?? 1,
    roughness: Math.min(1, look.roughness * roughMul),
    emissive: look.emissive ?? '#000000',
    emissiveIntensity: look.emissiveIntensity ?? 0.5,
    envMapIntensity: look.envMapIntensity ?? 1.6,
    normalMap,
    normalScale: new THREE.Vector2(ns, ns),
    roughnessMap: ormMap,
    metalnessMap: ormMap,
  })
  if (look.clearcoat) {
    m.clearcoat = look.clearcoat
    m.clearcoatRoughness = look.clearcoatRoughness ?? 0.3
  }
  if (look.anisotropy) {
    m.anisotropy = look.anisotropy
    m.anisotropyRotation = Math.PI / 4
  }
  return m
}

/** Materials own nothing but themselves — the surface maps are a process-wide singleton. */
export function disposeMaterials(mats: Iterable<THREE.Material>) {
  for (const m of mats) m.dispose()
}

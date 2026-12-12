import * as THREE from 'three'

/** Deterministic PRNG so the yard looks the same every load. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Crumple a geometry by pushing vertices along their normals with pseudo-noise. */
export function crumple(geo: THREE.BufferGeometry, amount: number, rand: () => number) {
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

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from '../lib/scrollState'

/**
 * Camera-facing yard plate far behind the scrap chunks.
 *
 * Loads `/gen/hero-yard.jpg`, then upgrades to a muted/looping `/gen/hero-yard.mp4`
 * VideoTexture when it exists and the user hasn't asked for reduced motion.
 * Missing assets (404) are swallowed: the plane just stays hidden.
 *
 * Grading is done in a tiny ShaderMaterial so we control the darkness independently
 * of scene fog: the left ~55% (where the DOM headline sits) is crushed near-black, the
 * rest gets a warm tint + radial falloff biased right of centre.
 */

const BACK_Z = -14
/** Plane is oversized by this factor relative to the frustum so parallax never shows an edge. */
const COVER = 1.3
const IMAGE_URL = '/gen/hero-yard.jpg'
const VIDEO_URL = '/gen/hero-yard.mp4'
/** Lighter encode for phones / Save-Data; falls back to the full file if it 404s. */
const VIDEO_URL_SMALL = '/gen/hero-yard-720.mp4'

type NetInfo = { saveData?: boolean; effectiveType?: string }

function connection(): NetInfo | undefined {
  if (typeof navigator === 'undefined') return undefined
  return (navigator as Navigator & { connection?: NetInfo }).connection
}

/** Save-Data or a 2G-class link: keep the still, skip the video download entirely. */
function videoConstrained() {
  const c = connection()
  return c?.saveData === true || c?.effectiveType === 'slow-2g' || c?.effectiveType === '2g'
}

function pickVideoUrl() {
  if (typeof window === 'undefined') return VIDEO_URL
  return window.innerWidth < 900 ? VIDEO_URL_SMALL : VIDEO_URL
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D map;
  uniform float uOpacity;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  uniform float uTime;
  uniform float uDrift;
  uniform vec3 uTint;
  varying vec2 vUv;

  void main() {
    // Approximate screen-space coords (plane is oversized by COVER).
    vec2 s = (vUv - 0.5) * COVER + 0.5;

    // Cover-fit the image into the plane at any viewport aspect.
    vec2 uv = vUv - 0.5;
    float r = uPlaneAspect / uImageAspect;
    uv *= mix(vec2(r, 1.0), vec2(1.0, 1.0 / r), step(1.0, r));
    // Slow Ken Burns push when we only have the still.
    float zoom = 1.0 - 0.06 * uDrift * (0.5 + 0.5 * sin(uTime * 0.07));
    uv = uv * zoom + 0.5;

    vec3 c = texture2D(map, uv).rgb * uTint;

    // Warm, desaturated industrial grade.
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(c, lum * vec3(1.15, 0.72, 0.42), 0.4);

    // Keep the left ~55% dark so the headline stays legible.
    float left = smoothstep(0.6, 0.15, s.x);
    c *= mix(1.0, 0.3, left);

    // Radial falloff, centred right of middle where the hero copper lives.
    float d = distance(s * vec2(uPlaneAspect, 1.0), vec2(0.7 * uPlaneAspect, 0.5));
    c *= 1.0 - 0.6 * smoothstep(0.35 * uPlaneAspect, 1.0 * uPlaneAspect, d);
    // Soften the top band (bright sky) so it never competes with the chunks.
    c *= mix(1.0, 0.6, smoothstep(0.72, 1.0, s.y));

    gl_FragColor = vec4(c, uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

type Slot = {
  ready: boolean
  isVideo: boolean
  texture: THREE.Texture | null
  video: HTMLVideoElement | null
  playing: boolean
}

type Uniforms = {
  map: { value: THREE.Texture | null }
  uOpacity: { value: number }
  uPlaneAspect: { value: number }
  uImageAspect: { value: number }
  uTime: { value: number }
  uDrift: { value: number }
  uTint: { value: THREE.Color }
}

const noop = () => {}

export function Backdrop() {
  const mesh = useRef<THREE.Mesh>(null)
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const slot = useRef<Slot>({ ready: false, isVideo: false, texture: null, video: null, playing: false })

  const matRef = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo<Uniforms>(
    () => ({
      map: { value: null },
      uOpacity: { value: 0 },
      uPlaneAspect: { value: 16 / 9 },
      uImageAspect: { value: 16 / 9 },
      uTime: { value: 0 },
      uDrift: { value: 1 },
      uTint: { value: new THREE.Color('#bfae9f') },
    }),
    [],
  )
  const defines = useMemo(() => ({ COVER: COVER.toFixed(2) }), [])

  useEffect(() => {
    const st = slot.current
    let cancelled = false
    const reduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const adopt = (tex: THREE.Texture, aspect: number) => {
      if (cancelled) {
        tex.dispose()
        return
      }
      tex.colorSpace = THREE.SRGBColorSpace
      tex.minFilter = THREE.LinearFilter
      tex.magFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      st.texture?.dispose()
      st.texture = tex
      st.isVideo = (tex as THREE.VideoTexture).isVideoTexture === true
      const u = matRef.current?.uniforms as Uniforms | undefined
      if (u) {
        u.map.value = tex
        u.uImageAspect.value = aspect
      }
      st.ready = true
    }

    // 1. Still image (poster). Missing file → onError → stay hidden.
    new THREE.TextureLoader().load(
      IMAGE_URL,
      (tex) => {
        if (cancelled || st.isVideo) {
          tex.dispose()
          return
        }
        const img = tex.image as { width?: number; height?: number }
        adopt(tex, img.width && img.height ? img.width / img.height : 16 / 9)
      },
      undefined,
      noop,
    )

    // 2. Video upgrade — skipped under prefers-reduced-motion, Save-Data, or slow links.
    if (!reduced && !videoConstrained()) {
      const video = document.createElement('video')
      video.muted = true
      video.loop = true
      video.autoplay = true
      video.playsInline = true
      video.setAttribute('playsinline', '')
      video.preload = 'auto'
      video.poster = IMAGE_URL
      video.crossOrigin = 'anonymous'
      const dropVideo = () => {
        video.pause()
        video.removeAttribute('src')
        video.load()
        if (st.video === video) st.video = null
      }
      let triedFull = false
      video.addEventListener('error', () => {
        // The small encode may not exist; retry once with the full file, then give up.
        if (!cancelled && !triedFull && video.currentSrc.endsWith(VIDEO_URL_SMALL)) {
          triedFull = true
          video.src = VIDEO_URL
          video.load()
          return
        }
        dropVideo()
      })
      video.addEventListener(
        'loadeddata',
        () => {
          if (cancelled || !video.videoWidth) {
            dropVideo()
            return
          }
          const vt = new THREE.VideoTexture(video)
          adopt(vt, video.videoWidth / video.videoHeight)
          const u = matRef.current?.uniforms as Uniforms | undefined
          if (u) u.uDrift.value = 0
          st.video = video
          st.playing = true
          video.play().catch(noop)
        },
        { once: true },
      )
      video.src = pickVideoUrl()
      video.load()
      st.video = video
    } else {
      const u = matRef.current?.uniforms as Uniforms | undefined
      if (u) u.uDrift.value = 0
    }

    return () => {
      cancelled = true
      if (st.video) {
        st.video.pause()
        st.video.removeAttribute('src')
        st.video.load()
        st.video = null
      }
      st.texture?.dispose()
      st.texture = null
      st.ready = false
      st.isVideo = false
    }
  }, [])

  useFrame((state, dt) => {
    const m = mesh.current
    const mat = matRef.current
    if (!m || !mat) return
    const st = slot.current
    const u = mat.uniforms as Uniforms
    u.uOpacity.value = THREE.MathUtils.damp(u.uOpacity.value, st.ready ? 1 : 0, 1.6, dt)
    m.visible = u.uOpacity.value > 0.002
    if (!m.visible) return

    const p = scrollState.heroProgress
    u.uTime.value = state.clock.elapsedTime
    const aspect = state.size.width / Math.max(1, state.size.height)
    u.uPlaneAspect.value = aspect

    // Size the plane to the frustum at BACK_Z for the current camera dolly.
    const dist = camera.position.z - BACK_Z
    const h = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * dist
    m.scale.set(h * aspect * COVER, h * COVER, 1)
    // Soft parallax: follow the camera a little, drift up with scroll.
    m.position.set(camera.position.x * 0.35, camera.position.y * 0.35 + p * 0.9, BACK_Z)
    m.quaternion.copy(camera.quaternion)

    // Don't decode video while the hero is scrolled out of view.
    if (st.video && st.isVideo) {
      const shouldPlay = p < 0.98
      if (shouldPlay !== st.playing) {
        st.playing = shouldPlay
        if (shouldPlay) st.video.play().catch(noop)
        else st.video.pause()
      }
    }
  })

  return (
    <mesh ref={mesh} position={[0, 0, BACK_Z]} renderOrder={-1} visible={false} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        defines={defines}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        fog={false}
      />
    </mesh>
  )
}

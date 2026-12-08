import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { gallery } from '../data/content'
import type { GalleryItem } from '../data/types'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

const NARROW = '(max-width: 760px)'
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(NARROW)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useNarrow = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(NARROW).matches,
    () => false,
  )

const LABEL: Record<GalleryItem['kind'], string> = {
  photo: 'Yard photo',
  render: 'Concept render',
}

function Frame({ item, i }: { item: GalleryItem; i: number }) {
  return (
    <figure className={`yard__item yard__item--${item.kind}`} style={{ aspectRatio: `${item.width} / ${item.height}` }}>
      <Photo
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        fallback={<div className="yard__missing" aria-hidden />}
      />
      <figcaption className="yard__cap">
        <span className={`yard__tag yard__tag--${item.kind}`}>{LABEL[item.kind]}</span>
        <span className="yard__text">{item.caption}</span>
        <span className="yard__idx mono" aria-hidden>
          {String(i + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
        </span>
      </figcaption>
    </figure>
  )
}

function Head() {
  return (
    <div className="container yard__head">
      <div>
        <Reveal>
          <p className="eyebrow">The yard</p>
        </Reveal>
        <Reveal i={1}>
          <h2 className="h-lg">
            Two yards, <em>one phone number.</em>
          </h2>
        </Reveal>
      </div>
      <Reveal i={2} className="yard__legend">
        <span>
          <i className="yard__dot yard__dot--photo" aria-hidden /> Yard photo: taken at our Carp and Lancaster Road
          yards.
        </span>
        <span>
          <i className="yard__dot yard__dot--render" aria-hidden /> Concept render: AI-generated illustration, not a
          photo of our site.
        </span>
      </Reveal>
    </div>
  )
}

/**
 * "The yard" gallery. On wide, motion-OK devices the strip is pinned and
 * scrubs horizontally with the page scroll (section height = viewport + strip
 * overflow, so 1px of vertical scroll = 1px of horizontal travel). Narrow
 * screens get a native swipe strip (scroll-snap, no pinning), and
 * prefers-reduced-motion gets a plain grid: no hijack in either case.
 */
export function Yard() {
  const reduce = useReducedMotion()
  const narrow = useNarrow()
  const pinned = !reduce && !narrow
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [range, setRange] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track || !pinned) return
    const viewport = track.parentElement
    if (!viewport) return
    const measure = () => {
      // How far the strip must travel for its last frame to end at the right gutter.
      const overflow = track.offsetWidth - viewport.clientWidth
      setRange(Math.max(0, Math.round(overflow)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    ro.observe(viewport)
    return () => ro.disconnect()
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -range])

  if (!pinned) {
    return (
      <section className={`section yard ${reduce ? 'yard--static' : 'yard--swipe'}`} id="yard" ref={ref}>
        <Head />
        {reduce ? (
          <div className="container">
            <div className="yard__grid">
              {gallery.map((item, i) => (
                <Frame key={item.src} item={item} i={i} />
              ))}
            </div>
          </div>
        ) : (
          <div className="yard__scroller" tabIndex={0} aria-label="Yard photos, swipe sideways">
            <div className="yard__track">
              {gallery.map((item, i) => (
                <Frame key={item.src} item={item} i={i} />
              ))}
            </div>
          </div>
        )}
      </section>
    )
  }

  return (
    <section
      className="yard yard--pinned"
      id="yard"
      ref={ref}
      style={{ height: range ? `calc(100svh + ${range}px)` : undefined }}
    >
      <div className="yard__sticky">
        <Head />
        <div className="yard__viewport">
          <motion.div className="yard__track" ref={trackRef} style={{ x }}>
            {gallery.map((item, i) => (
              <Frame key={item.src} item={item} i={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

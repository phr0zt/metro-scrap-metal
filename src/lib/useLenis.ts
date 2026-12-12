import Lenis from 'lenis'
import { useEffect } from 'react'
import { scrollState } from './scrollState'

export function useLenis() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({
      duration: reduce ? 0 : 1.15,
      smoothWheel: !reduce,
      lerp: 0.09,
    })

    const update = () => {
      const vh = window.innerHeight
      scrollState.y = lenis.scroll
      scrollState.velocity = lenis.velocity
      scrollState.heroProgress = Math.min(1, Math.max(0, lenis.scroll / (vh * 0.9)))
    }
    lenis.on('scroll', update)
    update()

    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const navOffset = () => -(document.querySelector('.nav')?.getBoundingClientRect().height ?? 72)

    // anchor links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!.slice(1)
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      history.pushState(null, '', `#${id}`)
      lenis.scrollTo(el, {
        offset: navOffset(),
        onComplete: () => {
          if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
          el.focus({ preventScroll: true })
        },
      })
    }
    document.addEventListener('click', onClick)

    // Deep links (/#prices): the target only exists after React mounts,
    // so the browser's own fragment scroll misses it. Do it ourselves.
    if (window.location.hash.length > 1) {
      const el = document.getElementById(window.location.hash.slice(1))
      if (el) {
        requestAnimationFrame(() => lenis.scrollTo(el, { offset: navOffset(), immediate: true }))
      }
    }

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])
}

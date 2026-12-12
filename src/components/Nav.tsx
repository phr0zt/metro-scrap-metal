import { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import { Logo } from './Logo'
import { Phone } from './Icons'

const links = [
  ['Services', '#services'],
  ['Materials', '#materials'],
  ['The yard', '#yard'],
  ['Prices', '#prices'],
  ['How it works', '#how'],
  ['Locations', '#locations'],
  ['FAQ', '#faq'],
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const phone = content.brand.phone
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" aria-label="Metro Scrap Metal home">
          <Logo height={34} />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          {phone && (
            <a className="btn btn--primary btn--sm" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
              <Phone /> {phone}
            </a>
          )}
          <button ref={burgerRef} type="button" className="nav__burger" aria-label="Menu" aria-expanded={open} aria-controls="nav-sheet" onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="nav__sheet" id="nav-sheet" aria-hidden={!open}>
        {links.map(([label, href], i) => (
          <a key={href} href={href} tabIndex={open ? 0 : -1} style={{ transitionDelay: `${i * 40}ms` }} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="nav__sheet-phone" tabIndex={open ? 0 : -1}>
            {phone}
          </a>
        )}
      </div>
    </header>
  )
}

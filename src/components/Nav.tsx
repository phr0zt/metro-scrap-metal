import { useEffect, useState } from 'react'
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
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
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
          <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="nav__sheet" aria-hidden={!open}>
        {links.map(([label, href], i) => (
          <a key={href} href={href} style={{ transitionDelay: `${i * 40}ms` }} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="nav__sheet-phone">
            {phone}
          </a>
        )}
      </div>
    </header>
  )
}

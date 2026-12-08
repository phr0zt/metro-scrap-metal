import { content } from '../data/content'
import { Arrow, Phone } from './Icons'
import { Logo } from './Logo'
import { Reveal } from './Reveal'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { brand, locations } = content
  const tel = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, '')}` : '#locations'
  return (
    <>
      <section className="section cta">
        <div className="container cta__inner">
          <Reveal>
            <h2 className="h-xl cta__title">
              Got metal?
              <br />
              <em>Get paid.</em>
            </h2>
          </Reveal>
          <Reveal i={1} className="cta__actions">
            <a className="btn btn--primary btn--lg" href={tel}>
              <Phone /> {brand.phone ?? 'Call us'}
            </a>
            <a className="btn btn--ghost btn--lg" href="#locations">
              Hours &amp; directions <Arrow />
            </a>
          </Reveal>
        </div>
        <div className="cta__glow" aria-hidden />
      </section>
      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Logo height={40} />
            <p className="footer__tag">{brand.tagline}</p>
          </div>
          <div>
            <p className="footer__h">Yards</p>
            {locations.map((l) => (
              <p key={l.id} className="footer__line">
                <b>{l.name}</b>
                <br />
                {l.address}, {l.city}
              </p>
            ))}
          </div>
          <div>
            <p className="footer__h">Contact</p>
            {brand.phone && (
              <p className="footer__line">
                <a href={tel}>{brand.phone}</a>
              </p>
            )}
            {brand.email && (
              <p className="footer__line">
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </p>
            )}
            <p className="footer__line">
              <a href={brand.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </p>
          </div>
          <div>
            <p className="footer__h">Site</p>
            {[
              ['Services', '#services'],
              ['Materials', '#materials'],
              ['Prices', '#prices'],
              ['Locations', '#locations'],
              ['FAQ', '#faq'],
            ].map(([l, h]) => (
              <p key={h} className="footer__line">
                <a href={h}>{l}</a>
              </p>
            ))}
          </div>
        </div>
        <div className="container footer__legal">
          <span>
            © {YEAR} {brand.name}. All rights reserved.
          </span>
          <span className="mono">Prices shown are indicative and change daily with the market.</span>
          <span className="mono footer__note">
            Illustrative renders: the material close-ups, service scenes and yard render are AI-generated concept
            imagery; the yard and vehicle photos are real.
          </span>
        </div>
      </footer>
    </>
  )
}

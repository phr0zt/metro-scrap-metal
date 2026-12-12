import { useState } from 'react'
import { content } from '../data/content'
import { Arrow, Phone } from './Icons'
import { Reveal } from './Reveal'

export function Locations() {
  const [active, setActive] = useState(content.locations[0].id)
  const loc = content.locations.find((l) => l.id === active) ?? content.locations[0]
  const q = encodeURIComponent(loc.mapQuery)
  return (
    <section className="section locations" id="locations">
      <div className="container">
        <div className="section__head">
          <Reveal>
            <p className="eyebrow">Locations &amp; hours</p>
          </Reveal>
          <Reveal i={1}>
            <h2 className="h-lg">
              {content.locations.length > 1 ? 'Two yards.' : 'One yard.'} <em>Both sides of town.</em>
            </h2>
          </Reveal>
        </div>
        <div className="locations__layout">
          <div className="locations__list">
            {content.locations.map((l, i) => (
              <Reveal key={l.id} i={i}>
                <div
                  className={`card location ${l.id === active ? 'location--active' : ''}`}
                  onClick={() => setActive(l.id)}
                >
                  <button
                    type="button"
                    className="location__select location__name h-md"
                    onClick={() => setActive(l.id)}
                    aria-pressed={l.id === active}
                    aria-label={`Show ${l.name} on the map`}
                  >
                    {l.name}
                  </button>
                  <span className="location__addr">
                    {l.address}
                    <br />
                    {l.city}
                  </span>
                  <dl className="location__hours">
                    {l.hours.map((h) => (
                      <div key={h.days}>
                        <dt>{h.days}</dt>
                        <dd>{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                  {l.note && <span className="location__note mono">{l.note}</span>}
                  <span className="location__actions">
                    {l.phone && (
                      <a className="btn btn--primary btn--sm" href={`tel:${l.phone.replace(/[^\d+]/g, '')}`}>
                        <Phone /> {l.phone}
                      </a>
                    )}
                    <a
                      className="btn btn--ghost btn--sm"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.mapQuery)}`}
                     
                    >
                      Directions <Arrow />
                    </a>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal i={2} className="locations__map">
            <iframe
              key={loc.id}
              title={`Map: ${loc.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${q}&output=embed&z=14`}
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

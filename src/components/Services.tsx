import type { MouseEvent } from 'react'
import { content } from '../data/content'
import { ServiceIcon } from './Icons'
import { Reveal } from './Reveal'

function track(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
  e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
}

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section__head">
          <Reveal>
            <p className="eyebrow">What we do</p>
          </Reveal>
          <Reveal i={1}>
            <h2 className="h-lg">
              Bring it in, or we’ll <em>come get it.</em>
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="lede">
              From a trunk full of copper to a whole plant floor. Weighed on site, paid on the spot, recycled
              responsibly.
            </p>
          </Reveal>
        </div>
        <div className="grid services__grid">
          {content.services.map((s, i) => (
            <Reveal key={s.id} i={i} className="card service" as="div">
              <div onMouseMove={track} className="service__inner">
                <div className="service__icon">
                  <ServiceIcon kind={s.icon} />
                </div>
                <h3 className="h-md">{s.title}</h3>
                <p className="service__summary">{s.summary}</p>
                <p className="service__detail">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

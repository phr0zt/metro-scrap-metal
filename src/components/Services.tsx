import type { MouseEvent } from 'react'
import { content } from '../data/content'
import { ServiceIcon } from './Icons'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

function track(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
  e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
}

/** Editorial rhythm on wide screens: rows of 4+2, 2+4, 3+3 columns (of 6). */
const SPAN: Record<number, 'wide' | 'half' | undefined> = { 0: 'wide', 3: 'wide', 4: 'half', 5: 'half' }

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
          {content.services.map((s, i) => {
            const span = SPAN[i]
            return (
              <Reveal key={s.id} i={i % 3} className={`card service${span ? ` service--${span}` : ''}`} as="div">
                <div onMouseMove={track} className="service__inner">
                  <figure className="service__media">
                    <Photo
                      src={s.image ?? `/gen/services/${s.id}.jpg`}
                      alt={`Illustrative scene: ${s.title.toLowerCase()}`}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      fallback={
                        <div className="service__media-fallback" aria-hidden>
                          <ServiceIcon kind={s.icon} />
                        </div>
                      }
                    />
                    <span className="service__n mono" aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </figure>
                  <div className="service__body">
                    <div className="service__icon" aria-hidden>
                      <ServiceIcon kind={s.icon} />
                    </div>
                    <h3 className="h-md">{s.title}</h3>
                    <p className="service__summary">{s.summary}</p>
                    <p className="service__detail">{s.detail}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

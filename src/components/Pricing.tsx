import { content } from '../data/content'
import { Arrow, Phone } from './Icons'
import { Reveal } from './Reveal'

export function Pricing() {
  const { pricing, brand } = content
  const tel = brand.phone ? `tel:${brand.phone.replace(/[^\d+]/g, '')}` : '#locations'
  return (
    <section className="section pricing" id="prices">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <Reveal>
              <p className="eyebrow">Prices</p>
            </Reveal>
            <Reveal i={1}>
              <h2 className="h-lg">
                Weighed in front of you. <em>Paid today.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal i={2}>
            <p className="lede">{pricing.intro}</p>
          </Reveal>
        </div>

        <Reveal i={1} className="pricing__table-wrap">
          <table className="pricing__table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Grade</th>
                <th>Unit</th>
                <th>Indicative range</th>
              </tr>
            </thead>
            <tbody>
              {pricing.rows.map((r) => (
                <tr key={r.material + (r.grade ?? '')}>
                  <td data-label="Material">{r.material}</td>
                  <td data-label="Grade">{r.grade ?? '—'}</td>
                  <td data-label="Unit">{r.unit}</td>
                  <td data-label="Indicative" className="pricing__value">
                    {r.indicative}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal i={2} className="pricing__foot">
          <p className="pricing__disclaimer">{pricing.disclaimer}</p>
          <p className="mono">{pricing.sourceNote}</p>
          <div className="pricing__cta">
            <a className="btn btn--primary" href={tel}>
              <Phone /> Call for today’s rate
            </a>
            <a className="btn btn--ghost" href="#locations">
              Find a yard <Arrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

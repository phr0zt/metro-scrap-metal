import { content } from '../data/content'
import { Reveal } from './Reveal'

export function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="container">
        <div className="section__head">
          <Reveal>
            <p className="eyebrow">How it works</p>
          </Reveal>
          <Reveal i={1}>
            <h2 className="h-lg">
              In and out in <em>minutes.</em>
            </h2>
          </Reveal>
        </div>
        <ol className="how__steps">
          {content.steps.map((s, i) => (
            <Reveal key={s.n} i={i} as="li" className="how__step">
              <span className="how__n">{s.n}</span>
              <h3 className="h-md">{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { ownerQuote, reviews } from '../data/content'
import { Reveal } from './Reveal'

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews__layout">
          <Reveal className="reviews__owner">
            <p className="eyebrow">Family run · Ottawa</p>
            <blockquote className="reviews__ownerq">
              <p className="h-md">“{ownerQuote.quote}”</p>
              <footer>
                <b>{ownerQuote.name}</b> · {ownerQuote.role}
                <span className="mono"> — {ownerQuote.source}</span>
              </footer>
            </blockquote>
            <div className="reviews__photos" aria-hidden>
              <img src="/photos/yard.jpg" alt="" loading="lazy" width={500} height={360} />
              <img src="/photos/car-1.jpg" alt="" loading="lazy" width={400} height={400} />
              <img src="/photos/car-2.jpg" alt="" loading="lazy" width={400} height={400} />
            </div>
          </Reveal>
          <ul className="reviews__list">
            {reviews.map((r, i) => (
              <Reveal key={r.name} i={i} as="li" className="card review">
                <span className="review__stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <p className="review__quote">“{r.quote}”</p>
                <p className="review__meta">
                  <b>{r.name}</b> <span className="mono">· {r.source}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

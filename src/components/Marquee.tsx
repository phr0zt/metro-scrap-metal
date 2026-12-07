import { content } from '../data/content'

export function Marquee() {
  const items = [...content.marquee, ...content.marquee]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <i className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  )
}

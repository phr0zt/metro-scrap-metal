import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { content } from '../data/content'
import { Reveal } from './Reveal'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section faq" id="faq">
      <div className="container faq__layout">
        <div className="faq__head">
          <Reveal>
            <p className="eyebrow">Questions</p>
          </Reveal>
          <Reveal i={1}>
            <h2 className="h-lg">
              Before you <em>load the truck.</em>
            </h2>
          </Reveal>
        </div>
        <div className="faq__list">
          {content.faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} i={i % 3}>
                <div className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                  <button type="button" className="faq__q" id={`faq-q-${i}`} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                    <span>{f.q}</span>
                    <span className="faq__plus" aria-hidden />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq__a"
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

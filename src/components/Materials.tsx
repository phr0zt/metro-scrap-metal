import { lazy, Suspense, useRef } from 'react'
import { content } from '../data/content'
import { Reveal } from './Reveal'
import { SceneBoundary, hasWebGL } from './SceneBoundary'

const MaterialView = lazy(() => import('../three/MaterialViews').then((m) => ({ default: m.MaterialView })))
const MaterialsCanvas = lazy(() => import('../three/MaterialViews').then((m) => ({ default: m.MaterialsCanvas })))

export function Materials() {
  const ref = useRef<HTMLElement>(null)
  const gl = hasWebGL()
  return (
    <section className="section materials" id="materials" ref={ref}>
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <Reveal>
              <p className="eyebrow">What we buy</p>
            </Reveal>
            <Reveal i={1}>
              <h2 className="h-lg">
                If it’s metal, <em>it has a price.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal i={2}>
            <p className="lede">
              Ferrous and non-ferrous, clean or mixed, a handful or a truckload. Not sure what you’ve got? Bring it
              in and we’ll grade it at the scale.
            </p>
          </Reveal>
        </div>
        <div className="grid materials__grid">
          {content.materials.map((m, i) => (
            <Reveal key={m.id} i={i % 4} className="card material">
              <div className={`material__view material__view--${m.id}`}>
                {gl && (
                  <SceneBoundary>
                    <Suspense fallback={null}>
                      <MaterialView kind={m.id} className="material__canvas" />
                    </Suspense>
                  </SceneBoundary>
                )}
              </div>
              <div className="material__body">
                <h3 className="h-md">{m.name}</h3>
                <ul className="material__examples">
                  {m.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                {m.note && <p className="material__note">{m.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {gl && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <MaterialsCanvas eventSource={ref} />
          </Suspense>
        </SceneBoundary>
      )}
    </section>
  )
}

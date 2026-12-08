import { motion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { content } from '../data/content'
import { Arrow, Phone } from './Icons'
import { SplitWords } from './Reveal'
import { SceneBoundary } from './SceneBoundary'
import { hasWebGL } from './webgl'

const HeroScene = lazy(() => import('../three/HeroScene').then((m) => ({ default: m.HeroScene })))

export function Hero() {
  const { hero, brand } = content
  return (
    <section className="hero" id="top">
      <div className="hero__scene" aria-hidden>
        {hasWebGL() ? (
          <SceneBoundary fallback={<div className="hero__fallback" />}>
            <Suspense fallback={<div className="hero__fallback" />}>
              <HeroScene />
            </Suspense>
          </SceneBoundary>
        ) : (
          <div className="hero__fallback" />
        )}
      </div>
      <div className="hero__grain" aria-hidden />
      <div className="container hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {hero.eyebrow}
        </motion.p>
        <h1 className="h-xl hero__title">
          {hero.title.map((line, i) => (
            <span className="hero__line" key={i}>
              <SplitWords text={line} delay={0.35 + i * 0.18} />
            </span>
          ))}
        </h1>
        <motion.p
          className="lede hero__lede"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {hero.lede}
        </motion.p>
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          <a className="btn btn--primary" href={hero.primaryCta.href}>
            {hero.primaryCta.href.startsWith('tel:') ? <Phone /> : null}
            {hero.primaryCta.label}
          </a>
          <a className="btn btn--ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label} <Arrow />
          </a>
        </motion.div>
      </div>
      <motion.div
        className="container hero__stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        {hero.stats.map((s) => (
          <div className="hero__stat" key={s.label}>
            <span className="hero__stat-value">{s.value}</span>
            <span className="hero__stat-label">{s.label}</span>
          </div>
        ))}
        <div className="hero__scroll" aria-hidden>
          <span />
          scroll
        </div>
      </motion.div>
      <span className="sr-only">{brand.name}</span>
    </section>
  )
}

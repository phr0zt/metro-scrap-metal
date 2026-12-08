import './styles/components.css'
import { MotionConfig } from 'motion/react'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Locations } from './components/Locations'
import { Marquee } from './components/Marquee'
import { Materials } from './components/Materials'
import { Nav } from './components/Nav'
import { Pricing } from './components/Pricing'
import { Reviews } from './components/Reviews'
import { Services } from './components/Services'
import { Yard } from './components/Yard'
import { useLenis } from './lib/useLenis'

export default function App() {
  useLenis()
  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Services />
          <Materials />
          <Yard />
          <Pricing />
          <HowItWorks />
          <Reviews />
          <Locations />
          <FAQ />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

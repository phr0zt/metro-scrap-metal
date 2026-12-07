export type MetalKind = 'copper' | 'brass' | 'aluminum' | 'steel' | 'wire' | 'lead' | 'stainless' | 'auto'

export type Location = {
  id: string
  name: string
  address: string
  city: string
  phone?: string
  hours: { days: string; time: string }[]
  mapQuery: string
  note?: string
}

export type Service = {
  id: string
  title: string
  summary: string
  detail: string
  icon: 'dropoff' | 'pickup' | 'bin' | 'car' | 'demo' | 'scale'
}

export type Material = {
  id: MetalKind
  name: string
  examples: string[]
  note?: string
}

export type PriceRow = {
  material: string
  grade?: string
  unit: string
  indicative: string
}

export type Faq = { q: string; a: string }

export type Step = { n: string; title: string; body: string }

export type Content = {
  brand: {
    name: string
    short: string
    tagline: string
    phone?: string
    email?: string
    website: string
    facebook: string
    founded?: string
  }
  hero: {
    eyebrow: string
    title: string[]
    lede: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string }
    stats: { value: string; label: string }[]
  }
  marquee: string[]
  services: Service[]
  materials: Material[]
  pricing: {
    intro: string
    disclaimer: string
    sourceNote: string
    rows: PriceRow[]
  }
  steps: Step[]
  locations: Location[]
  faqs: Faq[]
  verifiedNotes: string[]
}

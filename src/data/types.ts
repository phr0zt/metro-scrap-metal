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
  /** 16:9 concept render. Defaults to `/gen/services/${id}.jpg`. */
  image?: string
}

export type Material = {
  id: MetalKind
  name: string
  examples: string[]
  note?: string
  /** 4:3 close-up concept render. Defaults to `/gen/materials/${id}.jpg`. */
  image?: string
}

/** A frame in the "The yard" gallery. `kind` drives the on-screen label so
 *  AI concept renders are never presented as photos of the real yard. */
export type GalleryItem = {
  src: string
  alt: string
  caption: string
  kind: 'photo' | 'render'
  width: number
  height: number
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

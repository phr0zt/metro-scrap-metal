import type { Content, GalleryItem } from './types'

/**
 * Every fact here traces to a source captured on 2026-12-07:
 *  - metroscrapmetal.com (verbatim service copy, grades, scales, address, phone, email)
 *  - Google Business Profile (West): hours, 4.8★ / 62 reviews, two named reviews
 *  - scrapla / iScrapApp / TikTok captions: East yard address, minimums, container service
 *  - CBC Ottawa 2025-04-17: owner quote
 *  - bestinottawa.com: two named reviews
 * Pricing rows are market references (CFT Recycling Ottawa list 2026-12-02,
 * ontarioscrapmetalprices.com 2026-12-04, gffca.com 2026-10-28) — NOT Metro's posted rates.
 */
export const content: Content = {
  brand: {
    name: 'Metro Scrap Metal Inc.',
    short: 'MSM',
    tagline: 'Ottawa’s choice for scrap metal. Two yards, one phone number, cash on the spot.',
    phone: '613-683-1375',
    email: 'buyer@metroscrapmetal.com',
    website: 'https://www.metroscrapmetal.com/',
    facebook: 'https://www.facebook.com/MetroScrapMetal/',
  },

  hero: {
    eyebrow: 'Ottawa’s choice for scrap metal',
    title: ['Turn your scrap', 'into cash today.'],
    lede:
      'Copper, brass, aluminum, steel, wire, batteries, catalytic converters and any vehicle in any condition. Weighed on a certified scale in front of you, paid on the spot. Two yards: Carp in the west, Lancaster Road in the east.',
    primaryCta: { label: '613-683-1375', href: 'tel:+16136831375' },
    secondaryCta: { label: 'What we buy', href: '#materials' },
    stats: [
      { value: '4.8★', label: 'Google rating, 62 reviews' },
      { value: '2', label: 'Yards: East & West' },
      { value: '100 t', label: '80-foot truck scale' },
      { value: 'Cash', label: 'Paid on the spot' },
    ],
  },

  marquee: [
    'Copper',
    'Brass',
    'Aluminum',
    'Steel',
    'Insulated wire',
    'Catalytic converters',
    'Batteries',
    'Lead',
    'Stainless',
    'Nickel',
    'Titanium',
    'Cans',
    'Scrap cars & trucks',
    'Aluminum wheels',
    'Cast iron',
    'Appliances',
  ],

  services: [
    {
      id: 'dropoff',
      image: '/gen/services/dropoff.jpg',
      icon: 'dropoff',
      title: 'Walk-in drop-off',
      summary: 'A trunk full or a truckload. Residential one-timers and corporate accounts both welcome.',
      detail:
        'Drive onto the scale, unload, get graded and paid. No appointment needed during yard hours. Weekend and night-time drop-offs can be arranged in advance.',
    },
    {
      id: 'cars',
      image: '/gen/services/cars.jpg',
      icon: 'car',
      title: 'Scrap cars & trucks',
      summary: 'Broken, abandoned, derelict, damaged or just unwanted. Any car, truck, trailer or vehicle in any condition.',
      detail:
        'We pay better than scrap value for classics, 2010-and-newer vehicles, and anything whose parts are worth more than its weight. Get an estimate by phone in minutes.',
    },
    {
      id: 'pickup',
      image: '/gen/services/pickup.jpg',
      icon: 'pickup',
      title: 'Free tow-away',
      summary: 'Undrivable, unplated or uninsured? Our own fleet of tow trucks hauls your scrap vehicle away at no charge.',
      detail:
        'Call 613-683-1375, tell us what you have and where it is. We quote you a price, pick it up, and pay cash on the spot when we load it.',
    },
    {
      id: 'bins',
      image: '/gen/services/bins.jpg',
      icon: 'bin',
      title: 'Pick-up & containers',
      summary: 'Large quantities of steel, demolition metal or an ongoing stream from your shop.',
      detail:
        'We send a truck for big loads and can place a roll-off container on site for contractors, automotive businesses and industrial customers across Eastern Ontario.',
    },
    {
      id: 'scale',
      image: '/gen/services/scale.jpg',
      icon: 'scale',
      title: 'Weighed in front of you',
      summary: 'An 80-foot, 100-ton truck scale for steel and a 2,500-lb scale for non-ferrous metals.',
      detail:
        'Everything is itemized by grade and priced per weight while you watch. The scale value determines the payout, so you always know what you are getting and why.',
    },
    {
      id: 'parts',
      image: '/gen/services/parts.jpg',
      icon: 'demo',
      title: 'Used car & truck parts',
      summary: 'Hundreds of cars and trucks on site available to be parted out.',
      detail:
        'Pull the part yourself or ask an attendant to help. Prices depend on the vehicle and the part. Scrap cars for a living? Call us and let’s strike a dealer deal.',
    },
  ],

  materials: [
    {
      id: 'copper',
      image: '/gen/materials/copper.jpg',
      name: 'Copper',
      examples: ['#1 bare bright', '#2 tubing', 'Castings', 'Radiators'],
      note: '#1 is clean solids free of paint, solder and insulation; #2 is oxidized, painted or soldered tubing and fine wire.',
    },
    {
      id: 'wire',
      image: '/gen/materials/wire.jpg',
      name: 'Insulated wire',
      examples: ['#1 & #2 insulated', 'Romex / house wire', 'Communications', 'BX, Tek, Coreflex'],
      note: '#1 is 16 gauge or heavier with no tin, lacquer or shellac on the copper.',
    },
    {
      id: 'brass',
      image: '/gen/materials/brass.jpg',
      name: 'Brass',
      examples: ['Yellow brass', 'Red brass', 'Plumbing fittings', 'Keys & hardware'],
    },
    {
      id: 'aluminum',
      image: '/gen/materials/aluminum.jpg',
      name: 'Aluminum',
      examples: ['Extrusion', 'Painted siding', 'Cast', 'Clean wheels', 'Cans'],
      note: 'Wheels should be clean and un-plated. Mixed low copper should be free of plastic.',
    },
    {
      id: 'steel',
      image: '/gen/materials/steel.jpg',
      name: 'Steel & iron',
      examples: ['#1 & #2 heavy melt', 'Plate & structural', 'Cast iron', 'Shred / light iron'],
      note: 'Heavy melt pieces up to 60" × 18". Cast iron up to 24" × 30". Appliances welcome.',
    },
    {
      id: 'stainless',
      image: '/gen/materials/stainless.jpg',
      name: 'Stainless, nickel & titanium',
      examples: ['304 / 316 stainless', 'Nickel', 'Titanium'],
    },
    {
      id: 'lead',
      image: '/gen/materials/lead.jpg',
      name: 'Lead & batteries',
      examples: ['Lead', 'Automotive batteries', 'Batteries of all sizes'],
    },
    {
      id: 'auto',
      image: '/gen/materials/auto.jpg',
      name: 'Vehicles & parts',
      examples: ['Cars & trucks', 'Catalytic converters', 'Aluminum & steel wheels', 'Trailers'],
      note: 'Any condition. Free tow-away for scrap vehicles.',
    },
  ],

  pricing: {
    intro:
      'Scrap is a commodity. Prices move with the market, sometimes daily, so the only number that counts is the one on the scale ticket. The ranges below show where the Ottawa market sits right now so you know what to expect before you load up.',
    disclaimer:
      'These are indicative Ottawa / Ontario market ranges, not Metro Scrap Metal’s posted rates. Your payout is set by the grade and weight on our scale on the day you come in. Call 613-683-1375 for today’s rate on any material.',
    sourceNote:
      'Market references: Ottawa yard buy list 2026-12-02, Ontario index 2026-12-04, Canadian yard survey 2026-10-28. CAD.',
    rows: [
      { material: 'Copper', grade: '#1 bare bright / clean', unit: 'per lb', indicative: '$4.50 – $6.65' },
      { material: 'Copper', grade: '#2 tubing', unit: 'per lb', indicative: '$4.40 – $6.33' },
      { material: 'Insulated copper wire', grade: '#2', unit: 'per lb', indicative: '$1.40 +' },
      { material: 'Brass', grade: 'Yellow', unit: 'per lb', indicative: '$3.05 – $4.44' },
      { material: 'Brass', grade: 'Red', unit: 'per lb', indicative: '$3.20 +' },
      { material: 'Aluminum', grade: 'Extrusion', unit: 'per lb', indicative: '$0.75 – $1.59' },
      { material: 'Aluminum', grade: 'Clean wheels', unit: 'per lb', indicative: '$0.90 – $1.41' },
      { material: 'Aluminum', grade: 'Cast', unit: 'per lb', indicative: '$0.50 – $0.81' },
      { material: 'Aluminum', grade: 'Cans', unit: 'per lb', indicative: '$0.35 – $0.84' },
      { material: 'Stainless steel', grade: '304', unit: 'per lb', indicative: '$0.33 – $0.46' },
      { material: 'Lead', unit: 'per lb', indicative: '$0.41 – $0.52' },
      { material: 'Automotive batteries', unit: 'per lb', indicative: '$0.25 +' },
      { material: 'Steel', grade: '#1 heavy melt', unit: 'per tonne', indicative: '$265 +' },
      { material: 'Steel', grade: 'Shred / light iron / appliances', unit: 'per tonne', indicative: '$255 – $286' },
      { material: 'Cast iron', unit: 'per tonne', indicative: '$190 +' },
      { material: 'Complete vehicles', grade: 'Any condition', unit: 'per tonne curb weight', indicative: '$255 – $297' },
    ],
  },

  steps: [
    {
      n: '01',
      title: 'Load up',
      body: 'Sort by metal if you can — clean, separated loads grade higher. Not sure what you have? Bring it anyway and we’ll sort it at the yard.',
    },
    {
      n: '02',
      title: 'Drive onto the scale',
      body: 'Trucks and trailers roll onto the 80-foot, 100-ton scale. Smaller loads of copper, brass and aluminum go on the 2,500-lb non-ferrous scale.',
    },
    {
      n: '03',
      title: 'Graded in front of you',
      body: 'Each material is identified, itemized by grade and priced per weight while you watch. Ask questions — our staff will show you how it was valued.',
    },
    {
      n: '04',
      title: 'Get paid cash',
      body: 'Walk out with cash the same day. For vehicle pick-ups, the driver pays you on the spot when the car is loaded.',
    },
  ],

  locations: [
    {
      id: 'west',
      name: 'Metro Scrap Metal West',
      address: '6776 Rothbourne Road, Unit B',
      city: 'Carp (Ottawa), ON K0A 1L0',
      phone: '613-683-1375',
      hours: [
        { days: 'Monday – Friday', time: '8:00 am – 5:00 pm' },
        { days: 'Saturday – Sunday', time: '9:00 am – 5:00 pm' },
      ],
      mapQuery: 'Metro Scrap Metal West, 6776 Rothbourne Rd, Carp, ON K0A 1L0',
      note: 'One minute from the Hwy 7 off-ramp off the 417. Easy from Kanata, Stittsville, Carleton Place, Arnprior and the whole Ottawa Valley. After-hours drop-off by arrangement.',
    },
    {
      id: 'east',
      name: 'Metro Scrap Metal East',
      address: '2759 Lancaster Road',
      city: 'Ottawa, ON K1B 4V8',
      phone: '613-683-1375',
      hours: [
        { days: 'Monday – Friday', time: '8:00 am – 5:00 pm' },
        { days: 'Saturday – Sunday', time: '9:00 am – 5:00 pm' },
      ],
      mapQuery: 'Metro Scrap Metal East, 2759 Lancaster Rd, Ottawa, ON K1B 4V8',
      note: 'Off Walkley / St-Laurent, minutes from the 417 and Hwy 174. Serving Ottawa East, Orléans, Vanier and Gatineau.',
    },
  ],

  faqs: [
    {
      q: 'Do I need to sort my metal first?',
      a: 'No, but it pays to. Separated, clean material (copper free of solder and insulation, aluminum free of steel bolts, wire stripped or bundled by type) grades higher than mixed loads. If you can’t sort it, bring it anyway — we grade everything at the scale.',
    },
    {
      q: 'Is there a minimum amount?',
      a: 'Non-ferrous metals (copper, brass, aluminum, wire, lead, stainless) from 1 lb. Ferrous steel and iron from about 100 lb. A trunk full of appliances or a single car is plenty.',
    },
    {
      q: 'How much will you pay for my scrap car?',
      a: 'It depends on the vehicle’s weight and the market that day. Complete vehicles in any condition are bought by weight; classics, 2010-and-newer vehicles and anything with valuable parts are paid above scrap value. Call 613-683-1375 with the year, make and model for a quote.',
    },
    {
      q: 'Is pick-up really free?',
      a: 'For scrap vehicles, yes. Our own tow trucks haul your car, truck, trailer, chassis, bus or RV away at no charge and the driver pays you cash on the spot. For large loads of steel or an ongoing stream from your business, call us about truck pick-up and roll-off containers.',
    },
    {
      q: 'Do you take batteries and catalytic converters?',
      a: 'Yes. We buy automotive batteries and batteries of all sizes, and catalytic converters. Bring them in with the rest of your load or on their own.',
    },
    {
      q: 'How do you pay?',
      a: 'Cash, the same day, based on the weight and grade on our scale. Bring government-issued photo ID to keep things quick at the counter.',
    },
    {
      q: 'Are you open on weekends?',
      a: 'Both yards are listed open Saturday and Sunday from 9:00 am to 5:00 pm, with weekday hours 8:00 am to 5:00 pm. Weekend and night-time drop-offs outside those hours can be arranged in advance — call ahead to confirm.',
    },
    {
      q: 'Do you sell used parts?',
      a: 'Yes. Hundreds of cars and trucks are on site to be parted out. Pull the part yourself or ask an attendant for a hand. Prices depend on the vehicle and the part.',
    },
  ],

  verifiedNotes: [
    'Weekend hours are from Google / YellowPages listings; some older directories show Mon–Fri only. Confirm with the client.',
    'Pricing table is market reference data, not Metro’s posted rates. Replace with the yard’s own list when available.',
  ],
}

export const reviews = [
  {
    quote:
      'I’ve been going there for a few months now. Great people, great prices. Super friendly. I trust their scales more than other companies not too far from them.',
    name: 'Adrien Fortin',
    source: 'Google review, West yard',
  },
  {
    quote: 'Great spot! Great people! Great service! First time there dropping off some old scrap. Highly recommend.',
    name: 'Cory Carroll',
    source: 'Google review, West yard',
  },
  {
    quote: 'Called around and got the best price for my scrap car from these guys.',
    name: 'Jason Rivard',
    source: 'via Best in Ottawa',
  },
  {
    quote: 'Got the best price here for my old junker and they picked it up.',
    name: 'Shane Coleman',
    source: 'via Best in Ottawa',
  },
]

/**
 * "The yard" gallery. `kind: 'photo'` are real photos of Metro's yards and
 * vehicles (public/photos). `kind: 'render'` is AI concept imagery and is
 * labelled as such on screen — never present it as a photo of the yard.
 */
export const gallery: GalleryItem[] = [
  {
    src: '/photos/yard.jpg',
    alt: 'Stacked scrap vehicles and loose metal in the Metro Scrap Metal yard',
    caption: 'Rows of scrap vehicles waiting to be weighed and processed.',
    kind: 'photo',
    width: 1000,
    height: 720,
  },
  {
    src: '/photos/car-1.jpg',
    alt: 'A scrap car being handled in the yard',
    caption: 'Any car, any condition. Free tow-away, cash when it is loaded.',
    kind: 'photo',
    width: 600,
    height: 600,
  },
  {
    src: '/gen/hero-yard.jpg',
    alt: 'Illustrative render of a scrap metal yard with piles of mixed metal and a truck scale',
    caption: 'What a day at the scale looks like: trucks in, graded, paid.',
    kind: 'render',
    width: 1920,
    height: 1080,
  },
  {
    src: '/photos/car-2.jpg',
    alt: 'A damaged vehicle brought in for scrap',
    caption: 'Collision write-offs, derelicts and unplated vehicles all welcome.',
    kind: 'photo',
    width: 600,
    height: 600,
  },
  {
    src: '/photos/car-3.jpg',
    alt: 'A scrap truck in the yard',
    caption: 'Trucks, trailers and chassis are bought by weight on the 100-ton scale.',
    kind: 'photo',
    width: 600,
    height: 600,
  },
]

export const ownerQuote = {
  quote: 'She’s saving the landfill and at the same time she’s bringing it here, and we recycle it. Really, we’re mining above ground.',
  name: 'Wehbe Wehbe',
  role: 'Owner, Metro Scrap Metal',
  source: 'CBC Ottawa, April 2025',
}

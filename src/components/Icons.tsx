import type { Service } from '../data/types'

const common = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function ServiceIcon({ kind }: { kind: Service['icon'] }) {
  switch (kind) {
    case 'dropoff':
      return (
        <svg {...common}>
          <path d="M3 20h18" />
          <path d="M5 20V9l7-5 7 5v11" />
          <path d="M9 20v-6h6v6" />
          <path d="M12 4v3" />
        </svg>
      )
    case 'pickup':
      return (
        <svg {...common}>
          <path d="M3 7h11v9H3z" />
          <path d="M14 10h4l3 3v3h-7z" />
          <circle cx="7" cy="18" r="1.8" />
          <circle cx="17" cy="18" r="1.8" />
        </svg>
      )
    case 'bin':
      return (
        <svg {...common}>
          <path d="M3 9h18l-2 11H5z" />
          <path d="M2 9l3-4h14l3 4" />
          <path d="M9 13v4M15 13v4" />
        </svg>
      )
    case 'car':
      return (
        <svg {...common}>
          <path d="M3 13l2-5h14l2 5v5H3z" />
          <path d="M5 8l1.5-3h11L19 8" />
          <circle cx="7" cy="17" r="1.6" />
          <circle cx="17" cy="17" r="1.6" />
        </svg>
      )
    case 'demo':
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <path d="M6 20V8l4-3v15" />
          <path d="M14 20v-9l4-2v11" />
          <path d="M2 4l5 3" />
        </svg>
      )
    case 'scale':
      return (
        <svg {...common}>
          <path d="M12 3v18" />
          <path d="M5 7h14" />
          <path d="M3 14l3-7 3 7a3 3 0 0 1-6 0z" />
          <path d="M15 14l3-7 3 7a3 3 0 0 1-6 0z" />
          <path d="M8 21h8" />
        </svg>
      )
  }
}

export function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

export function Phone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  )
}

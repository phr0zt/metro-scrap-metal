/** Recreation of the MSM mark: italic heavy wordmark with two green recycling arrows. */
export function Logo({ height = 36, withWordmark = true }: { height?: number; withWordmark?: boolean }) {
  return (
    <span className="logo" style={{ height }}>
      <svg viewBox="0 0 186 120" height={height} role="img" aria-label="Metro Scrap Metal">
        <rect x="0" y="0" width="186" height="120" rx="14" fill="#050505" />
        {/* top arrow */}
        <path
          d="M28 36c18-18 52-22 80-10l-4-12 30 16-30 16 4-12c-24-10-52-6-66 8z"
          fill="#009344"
        />
        {/* bottom arrow */}
        <path
          d="M158 84c-18 18-52 22-80 10l4 12-30-16 30-16-4 12c24 10 52 6 66-8z"
          fill="#009344"
        />
        <text
          x="93"
          y="78"
          textAnchor="middle"
          fontFamily="Archivo, Arial Black, sans-serif"
          fontWeight="900"
          fontStyle="italic"
          fontSize="54"
          fill="#ffffff"
          letterSpacing="-2"
        >
          MSM
        </text>
      </svg>
      {withWordmark && (
        <span className="logo__word">
          Metro Scrap <b>Metal</b>
        </span>
      )}
    </span>
  )
}

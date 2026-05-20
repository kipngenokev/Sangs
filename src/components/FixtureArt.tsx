import type { CategoryId } from '../data/products'

interface FixtureArtProps {
  category: CategoryId
  palette: [string, string]
  /** unique id seed so multiple gradients can coexist on a page */
  seed: string
  className?: string
}

/**
 * Bespoke line-art for each fixture family, drawn over a tonal gradient.
 * No stock photography — every plate is generated, crisp at any size, and
 * gives the catalogue a single, deliberate hand.
 */
export default function FixtureArt({
  category,
  palette,
  seed,
  className = '',
}: FixtureArtProps) {
  const gid = `g-${seed}`
  const glow = `glow-${seed}`
  const [from, to] = palette
  const stroke = '#f2e4c4'

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`${category} illustration`}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#${gid})`} />
      <rect width="400" height="500" fill={`url(#${glow})`} />

      <g
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      >
        {category === 'showers' && <Shower />}
        {category === 'basins' && <Basin />}
        {category === 'seats' && <Seat />}
        {category === 'chandeliers' && <Chandelier />}
        {category === 'taps' && <Tap />}
      </g>
    </svg>
  )
}

function Shower() {
  const drops = [120, 160, 200, 240, 280]
  return (
    <>
      <line x1="200" y1="60" x2="200" y2="150" />
      <ellipse cx="200" cy="168" rx="92" ry="22" />
      <ellipse cx="200" cy="168" rx="60" ry="14" opacity="0.6" />
      <circle cx="200" cy="168" r="3.2" fill="#f2e4c4" stroke="none" />
      {drops.map((x, i) => (
        <g key={x} opacity={0.85 - i * 0.06}>
          <line x1={x} y1={200 + (i % 2) * 18} x2={x} y2={300 + (i % 2) * 18} />
          <line x1={x} y1={330 + (i % 2) * 18} x2={x} y2={392 + (i % 2) * 18} />
        </g>
      ))}
    </>
  )
}

function Basin() {
  return (
    <>
      <path d="M104 232 Q200 196 296 232 L286 300 Q200 348 114 300 Z" />
      <path d="M120 246 Q200 274 280 246" opacity="0.7" />
      <line x1="200" y1="120" x2="200" y2="186" />
      <path d="M176 120 Q200 104 224 120" />
      <ellipse cx="200" cy="362" rx="86" ry="10" opacity="0.4" />
    </>
  )
}

function Seat() {
  return (
    <>
      <ellipse cx="200" cy="250" rx="120" ry="86" />
      <ellipse cx="200" cy="250" rx="92" ry="60" opacity="0.65" />
      <path d="M86 196 Q200 150 314 196" />
      <line x1="150" y1="160" x2="250" y2="160" opacity="0.5" />
      <ellipse cx="200" cy="372" rx="70" ry="10" opacity="0.4" />
    </>
  )
}

function Chandelier() {
  const drops = [
    { x: 130, y: 250 },
    { x: 170, y: 300 },
    { x: 200, y: 340 },
    { x: 230, y: 300 },
    { x: 270, y: 250 },
    { x: 150, y: 210 },
    { x: 250, y: 210 },
  ]
  return (
    <>
      <line x1="200" y1="50" x2="200" y2="120" />
      <ellipse cx="200" cy="132" rx="110" ry="16" />
      {drops.map((d) => (
        <g key={`${d.x}-${d.y}`}>
          <line x1={d.x} y1="140" x2={d.x} y2={d.y - 14} opacity="0.6" />
          <path
            d={`M${d.x - 9} ${d.y - 14} Q${d.x} ${d.y + 16} ${d.x + 9} ${
              d.y - 14
            } Q${d.x} ${d.y - 30} ${d.x - 9} ${d.y - 14} Z`}
          />
        </g>
      ))}
    </>
  )
}

function Tap() {
  return (
    <>
      <path d="M150 360 L150 230 Q150 150 230 150 L286 150" />
      <line x1="286" y1="150" x2="286" y2="176" />
      <rect x="120" y="358" width="60" height="14" rx="4" />
      <path d="M180 250 Q230 250 252 232" opacity="0.8" />
      <circle cx="222" cy="250" r="4" fill="#f2e4c4" stroke="none" />
      <path d="M286 196 Q286 250 286 300" opacity="0.45" strokeDasharray="2 7" />
    </>
  )
}

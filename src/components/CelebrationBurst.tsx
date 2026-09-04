import { createPortal } from 'react-dom'

type CelebrationBurstProps = {
  active: boolean
  /** Keeps the balloons and fireworks cycling instead of playing once. */
  loop?: boolean
}

const BALLOONS = [
  { x: 11, delay: 0.15, duration: 6.4, size: 46, sway: 36, start: -8, color: '#e56b7d' },
  { x: 78, delay: 0.35, duration: 7.1, size: 34, sway: -28, start: -18, color: '#e8c56b' },
  { x: 42, delay: 1.15, duration: 6.8, size: 52, sway: 22, start: -4, color: '#7ec8e3' },
  { x: 91, delay: 1.85, duration: 7.4, size: 30, sway: -40, start: -22, color: '#c23b3b' },
  { x: 6, delay: 2.05, duration: 6.2, size: 40, sway: 18, start: -12, color: '#f4a3b3' },
  { x: 63, delay: 2.9, duration: 7.6, size: 48, sway: -14, start: -6, color: '#c9a0ff' },
  { x: 24, delay: 3.7, duration: 6.6, size: 36, sway: 44, start: -16, color: '#ff9a4a' },
  { x: 84, delay: 4.55, duration: 7.2, size: 44, sway: -24, start: -10, color: '#e56b7d' },
  { x: 51, delay: 5.05, duration: 6.9, size: 32, sway: 12, start: -20, color: '#fffaf4' },
  { x: 17, delay: 5.85, duration: 7.0, size: 50, sway: -32, start: -7, color: '#e8c56b' },
] as const

const FIREWORKS = [
  { x: 22, y: 28, delay: 0.12, color: '#e8c56b' },
  { x: 71, y: 16, delay: 0.85, color: '#e56b7d' },
  { x: 48, y: 34, delay: 1.7, color: '#fff4c8' },
  { x: 14, y: 52, delay: 2.55, color: '#7ec8e3' },
  { x: 82, y: 40, delay: 2.75, color: '#c9a0ff' },
  { x: 37, y: 18, delay: 3.8, color: '#ff9a4a' },
  { x: 91, y: 58, delay: 4.6, color: '#c23b3b' },
  { x: 58, y: 24, delay: 5.4, color: '#e8c56b' },
  { x: 8, y: 36, delay: 6.1, color: '#e56b7d' },
] as const

const SPARK_COUNT = 12

export function CelebrationBurst({ active, loop = false }: CelebrationBurstProps) {
  if (!active) return null

  // Portalled to the body so the scene wrapper's blur filter, which creates a
  // containing block, can't trap this fixed-position overlay inside the scene.
  return createPortal(
    <div className={`celebration${loop ? ' celebration--loop' : ''}`} aria-hidden="true">
      {FIREWORKS.map((burst, index) => (
        <Firework key={`fw-${index}`} {...burst} />
      ))}
      {BALLOONS.map((balloon, index) => (
        <span
          key={`balloon-${index}`}
          className="party-balloon"
          style={
            {
              left: `${balloon.x}%`,
              bottom: `${balloon.start}%`,
              animationDelay: `${balloon.delay}s`,
              animationDuration: `${balloon.duration}s`,
              width: `${balloon.size}px`,
              '--sway': `${balloon.sway}px`,
            } as React.CSSProperties
          }
        >
          <BalloonSvg color={balloon.color} />
        </span>
      ))}
    </div>,
    document.body,
  )
}

type FireworkProps = {
  x: number
  y: number
  delay: number
  color: string
}

function Firework({ x, y, delay, color }: FireworkProps) {
  return (
    <div
      className="firework"
      style={
        {
          left: `${x}%`,
          top: `${y}%`,
          animationDelay: `${delay}s`,
          '--burst-color': color,
        } as React.CSSProperties
      }
    >
      <span className="firework-flash" />
      <span className="firework-ring" />
      {Array.from({ length: SPARK_COUNT }, (_, index) => (
        <span
          key={index}
          className="firework-spark"
          style={
            {
              '--angle': `${(360 / SPARK_COUNT) * index}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

function BalloonSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 78" className="balloon-svg">
      <ellipse cx="20" cy="22" rx="16" ry="20" fill={color} />
      <ellipse cx="14" cy="14" rx="5" ry="7" fill="#fff" opacity="0.35" />
      <path d="M20 42 L16.5 47.5 H23.5 Z" fill={color} />
      <path
        d="M20 47.5 C18 56 23 62 19 70 C17 74 22 76 20 78"
        fill="none"
        stroke="#7a555c"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

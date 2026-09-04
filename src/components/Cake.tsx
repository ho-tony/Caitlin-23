import type { CSSProperties } from 'react'
import { motion } from 'motion/react'

type CakeProps = {
  blown: boolean
}

const CANDLES = [
  { x: 100, flicker: '0s' },
  { x: 140, flicker: '0.12s' },
  { x: 180, flicker: '0.06s' },
]

/** Left to right, so the blow reads as one breath crossing the cake. */
const SNUFF_STAGGER = 0.12

export function Cake({ blown }: CakeProps) {
  return (
    <svg
      className={`cake-svg${blown ? ' is-blown' : ''}`}
      viewBox="0 0 280 270"
      role="img"
      aria-label="Birthday cake with candles"
    >
      <defs>
        <linearGradient id="frosting" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="100%" stopColor="#f3c2d0" />
        </linearGradient>
        <linearGradient id="layer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4a8bc" />
          <stop offset="100%" stopColor="#e56b8a" />
        </linearGradient>
        <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff9a4a" />
          <stop offset="55%" stopColor="#ffd36b" />
          <stop offset="100%" stopColor="#fff4c8" />
        </linearGradient>
        <radialGradient id="candleGlow">
          <stop offset="0%" stopColor="#ffdf9a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffdf9a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="cake-plate" cx="140" cy="242" rx="110" ry="16" fill="#d7b39a" />
      <ellipse cx="140" cy="236" rx="98" ry="11" fill="#f0d7c4" />

      <rect x="46" y="168" width="188" height="68" rx="18" fill="url(#layer)" />
      <rect x="52" y="174" width="176" height="10" rx="5" fill="#ffd6e2" opacity="0.55" />
      <path
        fill="#fff6ee"
        d="M46 184c18 18 36 8 52-2 18 14 32 18 50 2 16 16 34 12 50-2 12 10 22 14 36 4v-18H46z"
      />

      <rect x="64" y="112" width="152" height="64" rx="16" fill="url(#frosting)" />
      <path
        fill="#e56b7d"
        d="M76 128c12 10 22 4 32-6 12 12 24 14 38 0 12 12 22 10 34-4 10 10 18 12 28 2v-8H76z"
      />
      <circle cx="140" cy="126" r="8" fill="#c23b3b" />
      <circle cx="140" cy="122" r="4" fill="#e56b7d" />

      <motion.g
        className="puff"
        initial={false}
        animate={blown ? { opacity: [0, 1, 0], x: [-12, 30, 70] } : { opacity: 0, x: -12 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <path d="M20 70c28-8 48 4 70 8" />
        <path d="M28 88c24-6 44 2 64 6" />
        <path d="M18 104c30-4 50 6 74 4" />
      </motion.g>

      {CANDLES.map((candle, index) => (
        <Candle
          key={candle.x}
          x={candle.x}
          flicker={candle.flicker}
          blown={blown}
          delay={index * SNUFF_STAGGER}
        />
      ))}
    </svg>
  )
}

type CandleProps = {
  x: number
  flicker: string
  blown: boolean
  delay: number
}

function Candle({ x, flicker, blown, delay }: CandleProps) {
  return (
    <g className="candle" style={{ ['--flicker-delay']: flicker } as CSSProperties}>
      <motion.ellipse
        cx={x}
        cy="48"
        rx="26"
        ry="30"
        fill="url(#candleGlow)"
        initial={false}
        animate={blown ? { opacity: 0 } : { opacity: [0.75, 1, 0.75] }}
        transition={
          blown
            ? { duration: 0.3, delay }
            : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      <rect x={x - 4} y="62" width="8" height="54" rx="3" fill="#f2d36b" />
      <rect x={x - 1} y="62" width="2" height="54" fill="#fff4c2" opacity="0.7" />
      <rect x={x - 0.7} y="54" width="1.4" height="10" rx="0.7" fill="#6b4a3a" />

      <motion.g
        className="flame-wrap"
        initial={false}
        animate={
          blown
            ? { opacity: 0, scaleX: 0.3, scaleY: 0.1, y: 8 }
            : { opacity: 1, scaleX: 1, scaleY: 1, y: 0 }
        }
        transition={{ duration: 0.32, delay, ease: 'easeIn' }}
      >
        <ellipse className="flame" cx={x} cy="46" rx="7" ry="14" fill="url(#flame)" />
        <ellipse cx={x} cy="50" rx="3" ry="6" fill="#fff7d6" opacity="0.85" />
      </motion.g>

      <motion.g
        className="smoke"
        initial={false}
        animate={
          blown
            ? { opacity: [0, 0.7, 0], y: [0, -42], scale: [0.7, 1.2] }
            : { opacity: 0, y: 0, scale: 0.7 }
        }
        transition={{ duration: 1.15, delay: delay + 0.2, ease: 'easeOut' }}
      >
        <ellipse cx={x - 4} cy="44" rx="5" ry="7" />
        <ellipse cx={x + 5} cy="34" rx="6" ry="8" />
        <ellipse cx={x} cy="22" rx="7" ry="9" />
      </motion.g>
    </g>
  )
}

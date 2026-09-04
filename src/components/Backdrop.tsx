import { motion, useReducedMotion } from 'motion/react'

const BLOBS = [
  { className: 'blob blob--rose', x: [0, 40, -20, 0], y: [0, -30, 20, 0], duration: 26 },
  { className: 'blob blob--peach', x: [0, -50, 25, 0], y: [0, 25, -35, 0], duration: 31 },
  { className: 'blob blob--gold', x: [0, 30, -35, 0], y: [0, -20, 30, 0], duration: 37 },
]

const MOTES = [
  { left: 6, size: 7, delay: 0, duration: 19, drift: 30, glyph: '♥' },
  { left: 17, size: 5, delay: 4.5, duration: 24, drift: -22, glyph: '✦' },
  { left: 29, size: 9, delay: 1.8, duration: 21, drift: 18, glyph: '♥' },
  { left: 41, size: 6, delay: 8.2, duration: 27, drift: -30, glyph: '✦' },
  { left: 53, size: 8, delay: 3.1, duration: 23, drift: 26, glyph: '♥' },
  { left: 64, size: 5, delay: 10.4, duration: 20, drift: -16, glyph: '✦' },
  { left: 76, size: 10, delay: 6.6, duration: 29, drift: 22, glyph: '♥' },
  { left: 88, size: 6, delay: 2.4, duration: 25, drift: -28, glyph: '✦' },
  { left: 95, size: 7, delay: 12.1, duration: 22, drift: 14, glyph: '♥' },
] as const

/**
 * Lives outside AnimatePresence so it keeps drifting while scenes swap,
 * which is what makes the flow read as one continuous space.
 */
export function Backdrop() {
  const reduced = useReducedMotion()

  return (
    <div className="backdrop" aria-hidden="true">
      {BLOBS.map((blob) => (
        <motion.span
          key={blob.className}
          className={blob.className}
          animate={reduced ? undefined : { x: blob.x, y: blob.y, scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {!reduced &&
        MOTES.map((mote, index) => (
          <motion.span
            key={index}
            className="mote"
            style={{ left: `${mote.left}%`, fontSize: `${mote.size}px` }}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{
              y: '-10vh',
              x: [0, mote.drift, 0],
              opacity: [0, 0.65, 0.65, 0],
              rotate: [0, mote.drift > 0 ? 25 : -25, 0],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'linear',
              x: { duration: mote.duration / 2, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: mote.duration, repeat: Infinity, times: [0, 0.15, 0.8, 1] },
            }}
          >
            {mote.glyph}
          </motion.span>
        ))}
    </div>
  )
}

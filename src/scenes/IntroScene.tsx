import { useEffect } from 'react'
import { motion } from 'motion/react'
import { spring } from '../lib/motion'

type IntroSceneProps = {
  onDone: () => void
}

const LINES = ['Someone made', 'something for you...']

export function IntroScene({ onDone }: IntroSceneProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 3400)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <section className="scene scene-intro">
      <button type="button" className="intro-skip-hit" onClick={onDone} aria-label="Begin">
        <div className="intro-lines">
          {LINES.map((line, index) => (
            <motion.p
              key={line}
              className="intro-line"
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ ...spring.soft, delay: 0.35 + index * 0.75 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.span
          className="intro-spark"
          initial={{ opacity: 0, scale: 0.2, rotate: -30 }}
          animate={{ opacity: [0, 1, 0.7], scale: [0.2, 1.3, 1], rotate: 0 }}
          transition={{ duration: 1.4, delay: 1.9, ease: 'easeOut' }}
        >
          ✦
        </motion.span>

        <motion.p
          className="intro-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 2.4, duration: 0.6 }}
        >
          tap to skip
        </motion.p>
      </button>
    </section>
  )
}

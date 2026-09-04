import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CelebrationBurst } from '../components/CelebrationBurst'
import { LetterReveal } from '../components/LetterReveal'
import { NOTES } from '../content/notes'
import { haptic } from '../lib/haptics'
import { spring } from '../lib/motion'

type FinaleSceneProps = {
  onReplay: () => void
}

const NOTE_INTERVAL = 4200

export function FinaleScene({ onReplay }: FinaleSceneProps) {
  const [noteIndex, setNoteIndex] = useState(0)

  useEffect(() => {
    haptic('celebrate')
  }, [])

  useEffect(() => {
    const timer = window.setInterval(
      () => setNoteIndex((index) => (index + 1) % NOTES.length),
      NOTE_INTERVAL,
    )
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="scene scene-finale">
      <CelebrationBurst active loop />

      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring.soft, delay: 0.2 }}
      >
        One more time, louder
      </motion.p>

      <motion.h1
        className="title finale-title"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...spring.bouncy, delay: 0.15 }}
      >
        <LetterReveal text="Happy Birthday," delay={0.4} />
        <span className="title-name">
          <LetterReveal text="Caitlin" delay={0.95} />
        </span>
      </motion.h1>

      <div className="finale-notes">
        <AnimatePresence mode="wait">
          <motion.p
            key={noteIndex}
            className="finale-note"
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
            transition={spring.soft}
          >
            {NOTES[noteIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="finale-note-dots" aria-hidden="true">
        {NOTES.map((note, index) => (
          <motion.span
            key={note}
            className="finale-note-dot"
            animate={{
              scale: index === noteIndex ? 1 : 0.6,
              opacity: index === noteIndex ? 1 : 0.3,
            }}
            transition={spring.snappy}
          />
        ))}
      </div>

      <motion.button
        type="button"
        className="btn btn--ghost"
        onClick={() => {
          haptic('tap')
          onReplay()
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring.soft, delay: 2.2 }}
        whileTap={{ scale: 0.96 }}
      >
        Play it again
      </motion.button>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Cake } from '../components/Cake'
import { CelebrationBurst } from '../components/CelebrationBurst'
import { LetterReveal } from '../components/LetterReveal'
import { haptic } from '../lib/haptics'
import { spring } from '../lib/motion'

type CakeSceneProps = {
  onDone: () => void
}

type Phase = 'idle' | 'blowing' | 'wished'

export function CakeScene({ onDone }: CakeSceneProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const reduced = useReducedMotion()

  useEffect(() => {
    if (phase !== 'blowing') return
    const timer = window.setTimeout(() => setPhase('wished'), 2300)
    return () => window.clearTimeout(timer)
  }, [phase])

  function handleBlow() {
    if (phase !== 'idle') return
    haptic('burst')
    setPhase('blowing')
  }

  const blown = phase !== 'idle'

  return (
    <section className="scene scene-cake">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring.soft, delay: 0.1 }}
      >
        Make a wish...
      </motion.p>

      <h1 className="title">
        <LetterReveal text="Happy Birthday," />
        <span className="title-name">
          <LetterReveal text="Caitlin" className="title-name-inner" delay={0.55} />
          <motion.span
            className="title-shimmer"
            aria-hidden="true"
            initial={{ x: '-120%' }}
            animate={{ x: '120%' }}
            transition={{ duration: 1.5, delay: 1.5, repeat: Infinity, repeatDelay: 3.5 }}
          />
        </span>
      </h1>

      <AnimatePresence mode="wait">
        <motion.p
          key={blown ? 'wish' : 'prompt'}
          className="prompt"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={spring.soft}
        >
          {blown ? 'Your wish is on its way.' : 'Tap the cake to blow.'}
        </motion.p>
      </AnimatePresence>

      <CelebrationBurst active={blown} />

      <div className="cake-stage">
        {!blown && !reduced ? (
          <motion.span
            className="cake-halo"
            aria-hidden="true"
            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          />
        ) : null}

        <motion.button
          type="button"
          className="cake-hit"
          onClick={handleBlow}
          disabled={blown}
          aria-label="Blow out the candles"
          whileTap={blown ? undefined : { scale: 0.95 }}
          animate={
            reduced || blown
              ? { y: 0, rotate: 0 }
              : { y: [0, -7, 0], rotate: [-0.6, 0.6, -0.6] }
          }
          transition={
            reduced || blown
              ? spring.snappy
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <Cake blown={blown} />
        </motion.button>
      </div>

      <div className="cake-cta">
        <AnimatePresence>
          {phase === 'wished' ? (
            <motion.button
              type="button"
              className="btn"
              onClick={() => {
                haptic('tap')
                onDone()
              }}
              initial={{ opacity: 0, y: 24, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={spring.bouncy}
              whileTap={{ scale: 0.96 }}
            >
              Read your card
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}

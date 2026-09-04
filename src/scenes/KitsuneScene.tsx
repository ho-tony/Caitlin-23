import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { HeartsBurst } from '../components/HeartsBurst'
import { Kitsune, type KitsuneMood } from '../components/Kitsune'
import { haptic } from '../lib/haptics'
import { spring } from '../lib/motion'

type KitsuneSceneProps = {
  onDone: () => void
}

type Stage = {
  at: number
  mood: KitsuneMood
  prompt: string
  intensity: number
}

/** Reactions escalate so repeated squishing keeps paying off. */
const STAGES: Stage[] = [
  { at: 0, mood: 'happy', prompt: 'Give Aki a squish.', intensity: 1 },
  { at: 5, mood: 'love', prompt: 'She likes you.', intensity: 1.4 },
  { at: 12, mood: 'starry', prompt: 'Okay now she really likes you.', intensity: 1.9 },
  { at: 25, mood: 'blissful', prompt: 'Maximum squish achieved.', intensity: 2.6 },
]

const UNLOCK_AT = 12

function stageFor(count: number): Stage {
  let current = STAGES[0]
  for (const stage of STAGES) {
    if (count >= stage.at) current = stage
  }
  return current
}

export function KitsuneScene({ onDone }: KitsuneSceneProps) {
  const [count, setCount] = useState(0)
  const [squishing, setSquishing] = useState(false)
  const dragBounds = useRef<HTMLDivElement>(null)
  const lastDragEnd = useRef(0)

  useEffect(() => {
    if (!squishing) return
    const timer = window.setTimeout(() => setSquishing(false), 620)
    return () => window.clearTimeout(timer)
  }, [squishing, count])

  function handleSquish() {
    // Releasing a drag also fires a click; ignore the one that follows.
    if (Date.now() - lastDragEnd.current < 150) return
    haptic('pop')
    setCount((value) => value + 1)
    setSquishing(true)
  }

  const stage = stageFor(count)
  const unlocked = count >= UNLOCK_AT

  return (
    <section className="scene scene-kitsune" ref={dragBounds}>
      <AnimatePresence mode="wait">
        <motion.p
          key={stage.prompt}
          className="prompt"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.9 }}
          transition={spring.bouncy}
        >
          {stage.prompt}
        </motion.p>
      </AnimatePresence>

      <div className="squish-stage">
        <HeartsBurst key={count} active={count > 0} intensity={stage.intensity} />

        <motion.button
          type="button"
          className="kitsune-hit"
          onClick={handleSquish}
          aria-label="Squish the kitsune"
          drag
          dragConstraints={dragBounds}
          dragElastic={0.35}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 380, bounceDamping: 18 }}
          onDragStart={() => haptic('tap')}
          onDragEnd={() => {
            lastDragEnd.current = Date.now()
          }}
          whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
          whileTap={{ scale: 0.94 }}
          transition={spring.bouncy}
        >
          <Kitsune size="lg" squishing={squishing} mood={stage.mood} />
        </motion.button>
      </div>

      <div className="kitsune-footer">
        <AnimatePresence mode="wait">
          {count > 0 ? (
            <motion.p
              key="counter"
              className="squish-counter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {count} {count === 1 ? 'squish' : 'squishes'}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {unlocked ? (
            <motion.button
              key="unlock"
              type="button"
              className="btn"
              onClick={() => {
                haptic('celebrate')
                onDone()
              }}
              initial={{ opacity: 0, y: 24, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={spring.bouncy}
              whileTap={{ scale: 0.96 }}
            >
              One more thing...
            </motion.button>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}

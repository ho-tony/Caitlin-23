import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Backdrop } from './components/Backdrop'
import { ProgressDots } from './components/ProgressDots'
import { CakeScene } from './scenes/CakeScene'
import { CardScene } from './scenes/CardScene'
import { EnvelopeScene } from './scenes/EnvelopeScene'
import { FinaleScene } from './scenes/FinaleScene'
import { IntroScene } from './scenes/IntroScene'
import { KitsuneScene } from './scenes/KitsuneScene'
import { sceneVariants } from './lib/motion'
import './App.css'

const SCENES = ['intro', 'cake', 'envelope', 'card', 'kitsune', 'finale'] as const
type Scene = (typeof SCENES)[number]

/** The intro is a lead-in, not a step, so it is left out of the dots. */
const TRACKED_SCENES = SCENES.filter((scene) => scene !== 'intro')

const STORAGE_KEY = 'cait:scene'

function isScene(value: string | null): value is Scene {
  return value !== null && (SCENES as readonly string[]).includes(value)
}

function getInitialScene(): Scene {
  const fromQuery = new URLSearchParams(window.location.search).get('scene')
  if (isScene(fromQuery)) return fromQuery

  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (isScene(saved)) return saved
  } catch {
    // Private browsing modes can throw on sessionStorage access.
  }

  return 'intro'
}

function App() {
  const [scene, setScene] = useState<Scene>(getInitialScene)

  // Survive an accidental refresh instead of dropping her back at the start.
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, scene)
    } catch {
      // Ignore: persistence is a nicety, not a requirement.
    }
  }, [scene])

  const goCake = useCallback(() => setScene('cake'), [])
  const goEnvelope = useCallback(() => setScene('envelope'), [])
  const goCard = useCallback(() => setScene('card'), [])
  const goKitsune = useCallback(() => setScene('kitsune'), [])
  const goFinale = useCallback(() => setScene('finale'), [])

  const dotIndex = TRACKED_SCENES.indexOf(scene as (typeof TRACKED_SCENES)[number])

  return (
    <MotionConfig reducedMotion="user">
      <main className={`stage stage--${scene}`}>
        <Backdrop />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scene}
            className="scene-shell"
            variants={sceneVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {scene === 'intro' ? <IntroScene onDone={goCake} /> : null}
            {scene === 'cake' ? <CakeScene onDone={goEnvelope} /> : null}
            {scene === 'envelope' ? <EnvelopeScene onDone={goCard} /> : null}
            {scene === 'card' ? <CardScene onDone={goKitsune} /> : null}
            {scene === 'kitsune' ? <KitsuneScene onDone={goFinale} /> : null}
            {scene === 'finale' ? <FinaleScene onReplay={goCake} /> : null}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {dotIndex >= 0 ? (
            <motion.div
              className="progress-dots-slot"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <ProgressDots total={TRACKED_SCENES.length} current={dotIndex} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}

export default App

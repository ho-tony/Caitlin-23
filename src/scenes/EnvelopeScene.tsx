import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Envelope } from '../components/Envelope'
import { Kitsune } from '../components/Kitsune'
import { haptic } from '../lib/haptics'
import { spring } from '../lib/motion'

type EnvelopeSceneProps = {
  onDone: () => void
}

export function EnvelopeScene({ onDone }: EnvelopeSceneProps) {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(onDone, 2100)
    return () => window.clearTimeout(timer)
  }, [open, onDone])

  function handleOpen() {
    if (open) return
    haptic('pop')
    setOpen(true)
  }

  return (
    <section className="scene scene-envelope">
      <AnimatePresence mode="wait">
        <motion.p
          key={open ? 'opening' : 'closed'}
          className="prompt"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={spring.soft}
        >
          {open ? 'Here it comes...' : 'Tap to open your letter.'}
        </motion.p>
      </AnimatePresence>

      <motion.button
        type="button"
        className="envelope-hit"
        onClick={handleOpen}
        disabled={open}
        aria-label="Open the envelope"
        initial={{ y: 120, opacity: 0, rotate: -6 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={spring.drift}
        whileTap={open ? undefined : { scale: 0.97 }}
      >
        <motion.div
          className="envelope-float"
          animate={reduced || open ? { y: 0 } : { y: [0, -8, 0] }}
          transition={
            reduced || open
              ? spring.soft
              : { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
          }
        >
          <Envelope open={open}>
            <Kitsune size="sm" />
          </Envelope>
        </motion.div>
      </motion.button>
    </section>
  )
}

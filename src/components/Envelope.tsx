import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { spring } from '../lib/motion'

type EnvelopeProps = {
  open: boolean
  children?: ReactNode
}

export function Envelope({ open, children }: EnvelopeProps) {
  return (
    <div className={`envelope${open ? ' is-open' : ''}`}>
      <div className="envelope-back" />

      <motion.div
        className="envelope-letter"
        aria-hidden="true"
        initial={false}
        animate={{ y: open ? '-46%' : '22%' }}
        transition={open ? { ...spring.bouncy, delay: 0.45 } : spring.sof
      }
      >
        <span />
        <span />
        <span />
      </motion.div>

      <div className="envelope-body">
        <p className="envelope-to">For Caitlin</p>
      </div>

      <motion.div
        className="envelope-flap"
        initial={false}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={{ ...spring.soft, damping: 16 }}
        style={{ zIndex: open ? 0 : 4 }}
      />

      <AnimatePresence>
        {!open ? (
          <motion.div
            className="envelope-seal"
            aria-hidden="true"
            exit={{ opacity: 0, scale: 0.3, rotate: -140, y: 26 }}
            transition={{ duration: 0.45, ease: 'backIn' }}
          >
            ♥
          </motion.div>
        ) : null}
      </AnimatePresence>

      {children ? (
        <motion.div
          className="envelope-friend"
          initial={false}
          animate={
            open
              ? { y: -22, rotate: -8, scale: 1.06 }
              : { y: 0, rotate: 0, scale: 1 }
          }
          transition={open ? { ...spring.bouncy, delay: 0.6 } : spring.soft}
        >
          {children}
        </motion.div>
      ) : null}
    </div>
  )
}

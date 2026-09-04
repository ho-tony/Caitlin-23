import type { Transition, Variants } from 'motion/react'

/**
 * Shared spring presets. Every interactive element pulls from these so the
 * whole site shares one physical vocabulary instead of ad-hoc durations.
 */
export const spring = {
  /** Settles quickly with almost no overshoot. Layout and text. */
  soft: { type: 'spring', stiffness: 170, damping: 22 } as Transition,
  /** Visible overshoot. Anything that should feel playful when it lands. */
  bouncy: { type: 'spring', stiffness: 320, damping: 14 } as Transition,
  /** Fast and tight. Press feedback and toggles. */
  snappy: { type: 'spring', stiffness: 500, damping: 30 } as Transition,
  /** Slow and heavy. Big objects entering the frame. */
  drift: { type: 'spring', stiffness: 90, damping: 18, mass: 1.2 } as Transition,
} as const

export const sceneVariants: Variants = {
  enter: { opacity: 0, scale: 0.94, y: 24, filter: 'blur(6px)' },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { ...spring.soft, filter: { duration: 0.35 } },
  },
  exit: {
    opacity: 0,
    scale: 1.06,
    y: -20,
    filter: 'blur(6px)',
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: spring.soft },
}

/** Per-character reveal, used for the birthday headline. */
export const letterContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } },
}

export const letterItem: Variants = {
  hidden: { opacity: 0, y: 22, rotate: -8 },
  show: { opacity: 1, y: 0, rotate: 0, transition: spring.bouncy },
}

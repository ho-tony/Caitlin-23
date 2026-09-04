import { motion } from 'motion/react'
import { spring } from '../lib/motion'

type ProgressDotsProps = {
  total: number
  current: number
}

export function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div
      className="progress-dots"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      aria-label="Progress"
    >
      {Array.from({ length: total }, (_, index) => (
        <motion.span
          key={index}
          className={`progress-dot${index === current ? ' is-active' : ''}`}
          animate={{
            scale: index === current ? 1 : 0.65,
            opacity: index <= current ? 1 : 0.32,
          }}
          transition={spring.snappy}
        />
      ))}
    </div>
  )
}

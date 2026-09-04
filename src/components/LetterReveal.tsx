import { motion } from 'motion/react'
import { letterContainer, letterItem } from '../lib/motion'

type LetterRevealProps = {
  text: string
  className?: string
  delay?: number
}

/**
 * Splits text into per-character spans so the headline springs in one letter
 * at a time. The whole string stays readable to screen readers via aria-label.
 */
export function LetterReveal({ text, className = '', delay = 0 }: LetterRevealProps) {
  return (
    <motion.span
      className={`letter-reveal ${className}`.trim()}
      variants={letterContainer}
      initial="hidden"
      animate="show"
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <motion.span
          key={index}
          className="letter-reveal-char"
          variants={letterItem}
          aria-hidden="true"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}

import { motion } from 'motion/react'
import cardMarkdown from '../content/card.md?raw'
import { haptic } from '../lib/haptics'
import { spring } from '../lib/motion'
import { parseCard } from '../lib/parseCard'
import { photoUrl } from '../lib/photo'

type CardSceneProps = {
  onDone: () => void
}

const blocks = parseCard(cardMarkdown)

export function CardScene({ onDone }: CardSceneProps) {
  return (
    <section className="scene scene-card">
      <article className="letter">
        {blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <motion.h1
                key={index}
                className="letter-title"
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
              >
                {block.text}
              </motion.h1>
            )
          }

          if (block.type === 'photo') return <Polaroid key={index} />

          return (
            <motion.p
              key={index}
              className="letter-body"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              // Capped so paragraphs revealed later in the scroll don't sit
              // waiting on a delay that grew with their index.
              transition={{ ...spring.soft, delay: Math.min(index, 4) * 0.07 }}
            >
              {block.text}
            </motion.p>
          )
        })}
      </article>

      <motion.button
        type="button"
        className="btn"
        onClick={() => {
          haptic('tap')
          onDone()
        }}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...spring.bouncy, delay: 0.9 }}
        whileTap={{ scale: 0.96 }}
      >
        Continue
      </motion.button>
    </section>
  )
}

function Polaroid() {
  return (
    <motion.figure
      className="polaroid"
      // Horizontal-only drag keeps touch-action as pan-y, so she can still
      // scroll the letter with a thumb resting on the photo.
      drag="x"
      dragSnapToOrigin
      dragElastic={0.3}
      dragTransition={{ bounceStiffness: 420, bounceDamping: 20 }}
      whileDrag={{ scale: 1.06, rotate: 0, cursor: 'grabbing', zIndex: 4 }}
      onDragStart={() => haptic('tap')}
      initial={{ opacity: 0, y: 30, rotate: 8, scale: 0.9, filter: 'blur(10px) saturate(0.2)' }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: -2.2,
        scale: 1,
        filter: 'blur(0px) saturate(1)',
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ ...spring.soft, filter: { duration: 1.4, ease: 'easeOut' } }}
    >
      {photoUrl ? (
        <img src={photoUrl} alt="A photo for Caitlin" draggable={false} />
      ) : (
        <div className="polaroid-placeholder" role="img" aria-label="Photo placeholder">
          <span>♥</span>
          <small>drop a photo at src/content/photo.jpg</small>
        </div>
      )}
      <figcaption className="polaroid-caption">us</figcaption>
    </motion.figure>
  )
}

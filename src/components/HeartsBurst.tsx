type HeartsBurstProps = {
  active: boolean
  /** Scales particle size and travel so repeat squishes escalate. */
  intensity?: number
}

const PARTICLES = [
  { x: 8, delay: 0, duration: 1.5, size: 16, drift: -36, kind: 'heart' },
  { x: 18, delay: 0.08, duration: 1.7, size: 12, drift: 22, kind: 'spark' },
  { x: 28, delay: 0.04, duration: 1.35, size: 18, drift: -12, kind: 'heart' },
  { x: 38, delay: 0.16, duration: 1.8, size: 11, drift: 40, kind: 'spark' },
  { x: 46, delay: 0, duration: 1.45, size: 20, drift: -8, kind: 'heart' },
  { x: 54, delay: 0.12, duration: 1.6, size: 13, drift: 18, kind: 'spark' },
  { x: 62, delay: 0.05, duration: 1.4, size: 17, drift: -28, kind: 'heart' },
  { x: 72, delay: 0.18, duration: 1.75, size: 12, drift: 32, kind: 'spark' },
  { x: 80, delay: 0.02, duration: 1.55, size: 15, drift: -18, kind: 'heart' },
  { x: 90, delay: 0.1, duration: 1.65, size: 14, drift: 10, kind: 'spark' },
  { x: 14, delay: 0.22, duration: 1.3, size: 10, drift: 8, kind: 'heart' },
  { x: 50, delay: 0.2, duration: 1.9, size: 22, drift: 0, kind: 'heart' },
  { x: 86, delay: 0.14, duration: 1.42, size: 11, drift: -22, kind: 'spark' },
  { x: 33, delay: 0.26, duration: 1.58, size: 13, drift: 16, kind: 'heart' },
  { x: 67, delay: 0.24, duration: 1.48, size: 12, drift: -14, kind: 'spark' },
] as const

export function HeartsBurst({ active, intensity = 1 }: HeartsBurstProps) {
  if (!active) return null

  return (
    <div className="hearts-burst" aria-hidden="true">
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className={`heart-particle heart-particle--${particle.kind}`}
          style={
            {
              left: `${particle.x}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              fontSize: `${particle.size * intensity}px`,
              '--drift': `${particle.drift * intensity}px`,
              '--rise': `${-68 * Math.min(intensity, 1.6)}vh`,
            } as React.CSSProperties
          }
        >
          {particle.kind === 'heart' ? '♥' : '✦'}
        </span>
      ))}
    </div>
  )
}

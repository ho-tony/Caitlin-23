type Pattern = 'tap' | 'pop' | 'burst' | 'celebrate'

const PATTERNS: Record<Pattern, number | number[]> = {
  tap: 12,
  pop: 26,
  burst: [0, 18, 40, 28],
  celebrate: [0, 30, 60, 30, 60, 70],
}

/**
 * Fires a short vibration where supported. Silently does nothing on desktop
 * and on iOS Safari, which has never shipped the Vibration API.
 */
export function haptic(pattern: Pattern = 'tap') {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  try {
    navigator.vibrate(PATTERNS[pattern])
  } catch {
    // Some browsers throw when the document has never been interacted with.
  }
}

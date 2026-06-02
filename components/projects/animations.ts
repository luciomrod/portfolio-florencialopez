import type { Variants } from 'framer-motion'

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

export const DURATIONS = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
} as const

export const containerStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: DURATIONS.slow, ease: SMOOTH_EASE },
  },
}

export const fadeUpSubtle: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: DURATIONS.base, ease: SMOOTH_EASE },
  },
}

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.96, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: SMOOTH_EASE },
  },
}

// Per-line title reveal. The text sits inside an `overflow-hidden` wrapper
// and slides up from below the mask. Inherits whatever stagger/delay the
// parent tree applies, so it can be reused for the section heading and the
// individual card titles.
export const lineMask: Variants = {
  hidden: { y: '120%' },
  visible: {
    y: 0,
    transition: { duration: DURATIONS.slow, ease: SMOOTH_EASE },
  },
}

export const cardStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

// Used on each project card wrapper inside <AnimatePresence>. Drives the
// industry-filter transition: cards being removed exit with a soft fade +
// scale + blur, kept cards reflow via `layout`, and new cards enter the
// same way in reverse. Decoupled from `cardReveal` (initial reveal cascade)
// so filter transitions stay snappy (~0.55s) instead of cinematic (1.2s).
export const cardEnterExit: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: SMOOTH_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    filter: 'blur(6px)',
    transition: { duration: 0.45, ease: SMOOTH_EASE },
  },
}

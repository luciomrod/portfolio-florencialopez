import type { Variants } from 'framer-motion'

/**
 * Home-page motion system.
 *
 * ⚠️ IMPORTANT — DO NOT USE VARIANT INHERITANCE FOR REVEALS IN THIS STACK.
 *
 * The "staggerContainer parent + child `variants={X}` with no own initial/animate"
 * pattern (canonical in older Framer Motion examples) did NOT reliably propagate
 * the variant state to children on first mount in React 19 + Next 16 +
 * framer-motion 12. Children stayed at their SSR `hidden` styles permanently.
 * The Navigation component, which uses **direct objects** on each `motion`
 * element (`initial={{...}} animate={{...}}`), worked fine throughout.
 *
 * The fix: every `motion.*` reveal on the home uses **direct objects** —
 * `initial`/`animate`/`whileInView` are explicit per element, with the stagger
 * effect achieved through staggered `transition.delay` values, NOT through a
 * parent orchestrator's `staggerChildren`.
 *
 * Use the `fadeUp*` / `child*` presets below as the source of truth for
 * before/after states so every reveal feels consistent.
 */

export const EASE = [0.22, 1, 0.36, 1] as const

export const DURATION = {
  fast: 0.5,
  base: 0.8,
  slow: 1.1,
  cinematic: 1.4,
} as const

export const viewportOnce = { once: true, amount: 0.2 } as const

// ── Direct-object reveal presets ───────────────────────────────
// Section-level reveal (heading, eyebrow, paragraph, etc).
export const fadeUpInitial = { opacity: 0, y: 32, filter: 'blur(12px)' }
export const fadeUpFinal = { opacity: 1, y: 0, filter: 'blur(0px)' }

// Lighter per-item reveal (cards, list rows, copy children).
export const childInitial = { opacity: 0, y: 28, filter: 'blur(10px)' }
export const childFinal = { opacity: 1, y: 0, filter: 'blur(0px)' }

// ── Legacy `Variants` exports ─────────────────────────────────
// Kept only so older code doesn't break; do NOT use these for new reveals
// (they rely on the inheritance path that fails on mount — see note above).
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

export const fadeUpBlur: Variants = {
  hidden: fadeUpInitial,
  visible: {
    ...fadeUpFinal,
    transition: { duration: DURATION.slow, ease: EASE },
  },
}

export const revealChild: Variants = {
  hidden: childInitial,
  visible: {
    ...childFinal,
    transition: { duration: DURATION.base, ease: EASE },
  },
}

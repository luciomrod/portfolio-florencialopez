'use client'

import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { SMOOTH_EASE } from '@/components/projects/animations'

/**
 * Cinematic page transition wrapper. Mounted inside the root layout so it
 * wraps every route's page content. Uses pathname as the AnimatePresence
 * key so each navigation triggers an exit/enter pair.
 *
 * Tuning:
 *   - mode="wait" — outgoing page finishes exit before incoming page starts.
 *     Prevents overlap that would otherwise stack two pages briefly.
 *   - NO `initial={false}` — that prop propagates via PresenceContext to
 *     every `motion` descendant, telling them to skip their mount animation.
 *     With it on, the hero + section reveals (which DO depend on
 *     initial→animate on mount) were rendered statically at their final
 *     state. We let the wrapper's own initial animation play; it doubles as
 *     a soft page fade-up.
 *   - blur + y + opacity stack — gives the page a sense of depth and
 *     atmosphere instead of a flat crossfade.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, filter: 'blur(10px)', y: 18 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        exit={{
          opacity: 0,
          filter: 'blur(10px)',
          y: -18,
          transition: { duration: 0.42, ease: SMOOTH_EASE },
        }}
        transition={{ duration: 0.6, ease: SMOOTH_EASE }}
        className="relative"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

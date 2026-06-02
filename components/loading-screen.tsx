'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { signalAppReady } from '@/components/use-app-ready'

const EASE = [0.22, 1, 0.36, 1] as const

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  // Deterministic dismissal — a fixed duration, immune to main-thread drift.
  // (The old setInterval fake-progress timer drifted to 3–4s on heavy loads,
  // which made the hero entrance play behind this curtain.)
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1700)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        // The curtain's exit animation has fully finished and it has left the
        // DOM — only NOW release the hero entrance, so it plays into a clear
        // viewport instead of hidden behind this screen.
        console.log('[motion] loading curtain gone')
        signalAppReady()
      }}
    >
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="w-4 h-4 bg-[#A78BFA] rounded-full" />
            <span className="text-sm font-medium tracking-[0.3em] text-white">
              FLORENCIA LÓPEZ
            </span>
          </motion.div>

          {/* Progress bar — deterministic width tween, no JS timer to drift */}
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#A78BFA]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: EASE }}
            />
          </div>

          {/* Label */}
          <motion.p
            className="mt-4 text-[10px] tracking-[0.3em] text-[#9A9A9A]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          >
            LOADING EXPERIENCE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

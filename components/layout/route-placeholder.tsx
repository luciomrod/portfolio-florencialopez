'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SMOOTH_EASE } from '@/components/projects/animations'

type Props = {
  eyebrow: string
  title: string
  phase: string
  description?: string
}

/**
 * Temporary placeholder for routes not yet implemented during the multipage
 * refactor. Cinematic enough to ship as-is — fades in on route enter, sits
 * over the dark canvas, ambient blob in background.
 */
export function RoutePlaceholder({ eyebrow, title, phase, description }: Props) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Ambient blob */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-[#A78BFA]/[0.06] blur-[140px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: SMOOTH_EASE, delay: 0.15 }}
        className="relative z-10 max-w-3xl text-center space-y-6"
      >
        <p className="text-[10px] tracking-[0.5em] text-white/55 uppercase">{eyebrow}</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] text-white">
          {title}
        </h1>
        {description && (
          <p className="text-sm md:text-base text-white/55 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
        <div className="pt-4 flex items-center justify-center gap-3 text-[10px] tracking-[0.35em] text-white/55 uppercase">
          <span className="w-6 h-px bg-white/20" />
          <span>{phase}</span>
          <span className="w-6 h-px bg-white/20" />
        </div>
        <div className="pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] text-white/55 hover:text-white transition-colors duration-300"
            data-cursor-hover
          >
            <ArrowLeft className="w-3 h-3" />
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ScrambledText } from '@/components/ui/scrambled-text'
import { EASE, childInitial, childFinal } from './motion'

// The aurora is a WebGL (ogl) effect that compiles a Perlin shader on mount.
// Load it lazily (never in the SSR/initial bundle) so it can't block the hero's
// first paint, and only mount it on capable, opted-in devices (see gating below).
const SoftAurora = dynamic(() => import('@/components/ui/soft-aurora'), {
  ssr: false,
})

// Static, paint-cheap stand-in shown on mobile / reduced-motion / data-saver,
// and during the brief moment before the WebGL aurora finishes loading.
function AuroraFallback() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_58%,rgba(167,139,250,0.16),transparent_72%)]" />
  )
}

// Decide whether the live WebGL aurora is worth mounting. Decorative only — we
// degrade to the static fallback for touch/low-power/reduced-motion contexts.
function useAuroraEnabled() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const small = window.matchMedia('(max-width: 768px)').matches
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection
    const saveData = conn?.saveData === true
    if (!reduce && !coarse && !small && !saveData) setEnabled(true)
  }, [])
  return enabled
}

// ─── Stagger config — direct-object pattern (no variant inheritance) ──────
const HERO_BASE_DELAY = 0.25
const HERO_STAGGER = 0.14
const heroT = (i: number) => ({
  duration: 1.1,
  ease: EASE,
  delay: HERO_BASE_DELAY + i * HERO_STAGGER,
})

export function Hero() {
  const auroraEnabled = useAuroraEnabled()

  return (
    <section id="home" className="relative bg-[#0A0A0A]">
      <Card className="relative w-full min-h-screen gap-0 rounded-none border-0 bg-[#0A0A0A] py-0 overflow-hidden">
        {/* Full-bleed animated aurora — background layer (replaces the 3D scene) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
        >
          {/* Cheap static base — always present, no layout shift */}
          <AuroraFallback />
          {/* Live WebGL aurora layered on top only when the device opts in */}
          {auroraEnabled && (
            <SoftAurora
              speed={0.6}
              scale={1.5}
              brightness={1.0}
              color1="#f7f7f7"
              color2="#A78BFA"
              bandHeight={0.55}
              bandSpread={1.0}
              colorSpeed={1.0}
              enableMouseInteraction
              mouseInfluence={0.25}
            />
          )}
        </motion.div>

        {/* Legibility veils + soft fade into the next section */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent" />

        <div className="relative z-10 flex flex-1 flex-col justify-center py-28">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            {/* Eyebrow */}
            <motion.div
              initial={childInitial}
              animate={childFinal}
              transition={heroT(0)}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#A78BFA]/60" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#9A9A9A] md:text-xs">
                Creative UX/UI Designer • Digital Experiences
              </span>
            </motion.div>

            {/* Headline — scramble-on-hover (GSAP) wrapped in the Framer entrance */}
            <motion.div
              initial={childInitial}
              animate={childFinal}
              transition={heroT(1)}
              className="max-w-xl"
            >
              <ScrambledText
                as="h1"
                radius={120}
                duration={1.1}
                speed={0.5}
                scrambleChars=".:"
                className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-3xl font-semibold leading-[1.08] tracking-tight text-transparent md:text-4xl lg:text-[3.4rem]"
              >
                Designing immersive digital systems through motion, clarity and
                emotion.
              </ScrambledText>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={childInitial}
              animate={childFinal}
              transition={heroT(2)}
              className="mt-7 max-w-lg text-sm leading-relaxed text-[#9A9A9A] md:text-base"
            >
              Transforming complex platforms into refined, accessible and visually
              sophisticated experiences through strategic UX and cinematic
              interface design.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={childInitial}
              animate={childFinal}
              transition={heroT(3)}
              className="mt-11 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/projects"
                data-cursor-hover
                className="group inline-flex items-center gap-2.5 bg-[#A78BFA] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors duration-300 hover:bg-[#bca4fb]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                data-cursor-hover
                className="group inline-flex items-center gap-2.5 border border-white/15 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white/70 transition-colors duration-300 hover:border-[#A78BFA]/50 hover:text-white"
              >
                Explore Experience
                <ArrowUpRight className="h-4 w-4 text-[#A78BFA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </Card>
    </section>
  )
}

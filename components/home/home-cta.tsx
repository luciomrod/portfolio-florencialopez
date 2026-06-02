'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AmbientGlow } from './ambient-glow'
import { EASE, fadeUpInitial, fadeUpFinal, viewportOnce } from './motion'

export function HomeCTA() {
  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden bg-[#0A0A0A] py-32 md:py-44 lg:py-52"
    >
      {/* Ambient pulsing glow — the closing breath of the page */}
      <AmbientGlow
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        size="70vw"
        intensity={0.06}
        pulse
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
        {/* Eyebrow */}
        <motion.p
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.0, ease: EASE, delay: 0 }}
          className="mb-10 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.45em] text-white/55"
        >
          <span className="h-px w-7 bg-[#A78BFA]/60" />
          Let&apos;s collaborate
          <span className="h-px w-7 bg-[#A78BFA]/60" />
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: EASE, delay: 0.12 }}
          className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-4xl font-semibold leading-[1.08] tracking-tight text-transparent md:text-6xl lg:text-7xl"
        >
          Have a complex idea worth{' '}
          <span className="text-[#A78BFA]">designing well</span>?
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.0, ease: EASE, delay: 0.24 }}
          className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-[#9A9A9A] md:text-base"
        >
          Open to select collaborations — product design, design systems and
          cinematic interface work for teams building ambitious things.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.0, ease: EASE, delay: 0.36 }}
          className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          {/* Primary — magnetic glow button */}
          <Link
            href="/contact"
            data-cursor-hover
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/25 px-9 py-4 text-[11px] uppercase tracking-[0.3em] text-white transition-colors duration-500 hover:border-[#A78BFA]"
          >
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-gradient-to-r from-[#A78BFA]/0 via-[#A78BFA]/20 to-[#A78BFA]/0"
              initial={{ opacity: 0, x: '-35%' }}
              whileHover={{ opacity: 1, x: '0%' }}
              transition={{ duration: 0.7, ease: EASE }}
            />
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full"
              whileHover={{
                boxShadow:
                  '0 0 0 1px rgba(167,139,250,0.55), 0 0 50px rgba(167,139,250,0.35)',
              }}
              transition={{ duration: 0.5, ease: EASE }}
            />
            <span className="relative z-10">Get in touch</span>
            <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>

          {/* Secondary */}
          <Link
            href="/projects"
            data-cursor-hover
            className="text-[11px] uppercase tracking-[0.3em] text-white/55 transition-colors duration-300 hover:text-white"
          >
            Or — view projects
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

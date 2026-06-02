'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AmbientGlow } from './ambient-glow'
import {
  EASE,
  fadeUpInitial,
  fadeUpFinal,
  childInitial,
  childFinal,
  viewportOnce,
} from './motion'

const PRINCIPLES = [
  'Strategy before surface',
  'Systems over screens',
  'Accessibility as a default',
  'Calm, deliberate motion',
]

export function ExperiencePhilosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden bg-[#0A0A0A] py-28 md:py-40 lg:py-48"
    >
      <AmbientGlow
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        size="60vw"
        intensity={0.05}
        pulse
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Eyebrow */}
        <motion.p
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: EASE, delay: 0 }}
          className="mb-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-white/55"
        >
          <span className="h-px w-7 bg-[#A78BFA]/60" />
          Experience Philosophy
        </motion.p>

        {/* Editorial statement */}
        <motion.h2
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: EASE, delay: 0.12 }}
          className="max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight text-white md:text-5xl lg:text-[3.5rem]"
        >
          I design for clarity — turning complex digital systems into experiences
          that feel{' '}
          <span className="text-[#A78BFA]">calm, considered and human</span>.
        </motion.h2>

        {/* Supporting grid */}
        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
          {/* Narrative */}
          <div className="space-y-6 md:col-span-7">
            <motion.p
              initial={childInitial}
              whileInView={childFinal}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: EASE, delay: 0 }}
              className="text-base leading-relaxed text-[#9A9A9A] md:text-lg"
            >
              My work lives where complexity runs highest — dense platforms,
              regulated workflows and data-heavy products. I specialise in
              simplifying these systems through UX strategy, scalable design
              systems and a deep respect for accessibility.
            </motion.p>
            <motion.p
              initial={childInitial}
              whileInView={childFinal}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
              className="text-base leading-relaxed text-[#9A9A9A] md:text-lg"
            >
              That means designing for real cognitive and sensory diversity —
              interfaces tuned for neurodivergent users, with reduced cognitive
              load and a calm, predictable rhythm. Clarity is never decoration;
              it is the product.
            </motion.p>

            <motion.div
              initial={childInitial}
              whileInView={childFinal}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
              className="pt-4"
            >
              <Link
                href="/about"
                data-cursor-hover
                className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/70 transition-colors duration-300 hover:text-white"
              >
                More about the approach
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Principles — ruled list */}
          <ul className="md:col-span-4 md:col-start-9">
            {PRINCIPLES.map((principle, i) => (
              <motion.li
                key={principle}
                initial={childInitial}
                whileInView={childFinal}
                viewport={viewportOnce}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
                className="flex items-baseline gap-4 border-t border-white/10 py-5"
              >
                <span className="text-[10px] tracking-[0.3em] text-[#A78BFA]/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm tracking-tight text-white/80 md:text-base">
                  {principle}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

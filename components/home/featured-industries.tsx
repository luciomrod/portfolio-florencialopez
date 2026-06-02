'use client'

import { motion } from 'framer-motion'
import { AmbientGlow } from './ambient-glow'
import {
  EASE,
  fadeUpInitial,
  fadeUpFinal,
  childInitial,
  childFinal,
  viewportOnce,
} from './motion'

type Industry = { name: string; description: string }

const INDUSTRIES: Industry[] = [
  {
    name: 'Cybersecurity',
    description: 'Threat dashboards and security tooling made legible under pressure.',
  },
  {
    name: 'Compliance Systems',
    description: 'Audit and regulatory workflows turned into guided, low-friction flows.',
  },
  {
    name: 'Government Platforms',
    description: 'Public-sector services designed for accessibility and trust.',
  },
  {
    name: 'Agriculture',
    description: 'Operational tools for field data, traceability and planning.',
  },
  {
    name: 'Aquaculture',
    description: 'Monitoring interfaces for production cycles and environmental data.',
  },
  {
    name: 'E-commerce',
    description: 'Conversion-focused storefronts and refined checkout experiences.',
  },
  {
    name: 'AI-driven Products',
    description: 'Human-centered interfaces that make intelligent systems understandable.',
  },
]

export function FeaturedIndustries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[#0A0A0A] py-28 md:py-40 lg:py-48"
    >
      <AmbientGlow className="bottom-0 right-[-15%]" size="48vw" intensity={0.045} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 max-w-3xl md:mb-20">
          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: EASE, delay: 0 }}
            className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-white/55"
          >
            <span className="h-px w-7 bg-[#A78BFA]/60" />
            Industries
          </motion.p>
          <motion.h2
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: EASE, delay: 0.12 }}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Experience across complex domains.
          </motion.h2>
        </div>

        {/* Editorial interactive list */}
        <ul className="border-b border-white/10">
          {INDUSTRIES.map((industry, i) => (
            <IndustryRow key={industry.name} industry={industry} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function IndustryRow({
  industry,
  index,
}: {
  industry: Industry
  index: number
}) {
  return (
    <motion.li
      initial={childInitial}
      whileInView={childFinal}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.06 }}
    >
      <div
        data-cursor-hover
        className="group flex flex-col gap-3 border-t border-white/10 py-7 md:flex-row md:items-center md:gap-10 md:py-9"
      >
        {/* Index + name */}
        <div className="flex items-center gap-5 md:w-1/2 md:gap-8">
          <span className="text-[11px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-[#A78BFA]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="text-2xl font-medium tracking-tight text-white/55 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white md:text-4xl lg:text-[2.75rem]">
            {industry.name}
          </h3>
        </div>

        {/* Hover-reveal descriptor */}
        <div className="flex items-center gap-4 md:w-1/2 md:justify-end">
          <p className="max-w-sm text-sm leading-relaxed text-[#9A9A9A] transition-opacity duration-500 md:text-right md:opacity-40 md:group-hover:opacity-100">
            {industry.description}
          </p>
          <span className="hidden h-2 w-2 shrink-0 rounded-full bg-[#A78BFA] opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block" />
        </div>
      </div>
    </motion.li>
  )
}

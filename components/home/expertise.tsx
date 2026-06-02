'use client'

import { motion } from 'framer-motion'
import {
  Compass,
  Layers,
  Accessibility,
  Network,
  Lightbulb,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { AmbientGlow } from './ambient-glow'
import {
  EASE,
  fadeUpInitial,
  fadeUpFinal,
  childInitial,
  childFinal,
  viewportOnce,
} from './motion'

type Capability = {
  icon: LucideIcon
  title: string
  description: string
}

const CAPABILITIES: Capability[] = [
  {
    icon: Compass,
    title: 'UX Strategy',
    description:
      'Turning complex requirements into clear, intentional product decisions grounded in research.',
  },
  {
    icon: Layers,
    title: 'Design Systems',
    description:
      'Scalable component libraries and visual languages that stay coherent as products grow.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    description:
      'Inclusive interfaces designed for real cognitive and sensory diversity, with reduced cognitive load.',
  },
  {
    icon: Network,
    title: 'Complex Platforms',
    description:
      'Dense, high-stakes systems made calm, legible and effortless to navigate.',
  },
  {
    icon: Lightbulb,
    title: 'Product Thinking',
    description:
      'Design grounded in real user needs, business context and measurable outcomes.',
  },
  {
    icon: Sparkles,
    title: 'Motion & Interface Design',
    description:
      'Purposeful, cinematic motion that guides attention and gives interfaces emotion.',
  },
]

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-[#0A0A0A] py-28 md:py-40 lg:py-48"
    >
      <AmbientGlow className="left-[-12%] top-1/3" size="42vw" intensity={0.045} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 max-w-3xl md:mb-24">
          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: EASE, delay: 0 }}
            className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-white/55"
          >
            <span className="h-px w-7 bg-[#A78BFA]/60" />
            Capabilities
          </motion.p>
          <motion.h2
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: EASE, delay: 0.12 }}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            A practice built on clarity, systems and craft.
          </motion.h2>
        </div>

        {/* Capability grid — hairline editorial grid */}
        <div className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <CapabilityCard key={cap.title} capability={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CapabilityCard({
  capability,
  index,
}: {
  capability: Capability
  index: number
}) {
  const { icon: Icon, title, description } = capability

  return (
    <motion.div
      initial={childInitial}
      whileInView={childFinal}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.06 }}
      data-cursor-hover
      className="group relative bg-[#0A0A0A] p-8 transition-colors duration-500 hover:bg-[#0E0C14] md:p-10"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#A78BFA]/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center border border-white/10 text-[#A78BFA] transition-colors duration-500 group-hover:border-[#A78BFA]/40">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <span className="text-[11px] tracking-[0.3em] text-white/20">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-7 text-xl font-semibold tracking-tight text-white md:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#9A9A9A]">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

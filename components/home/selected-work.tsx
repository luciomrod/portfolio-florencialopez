'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/lib/projects-data'
import { AmbientGlow } from './ambient-glow'
import { EASE, fadeUpInitial, fadeUpFinal, viewportOnce } from './motion'

// Curated, not a dump — the home teases only the first three projects.
const SELECTED: Project[] = projects.slice(0, 3)

// Stagger via per-element transition.delay (no parent orchestrator — see
// motion.ts note: variant inheritance does NOT propagate reliably on mount).
const headerT = (i: number) => ({ duration: 1.1, ease: EASE, delay: i * 0.12 })

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#0A0A0A] py-28 md:py-40 lg:py-48"
    >
      <AmbientGlow className="-top-32 right-[-12%]" size="46vw" intensity={0.05} />

      {/* Section header */}
      <div className="relative z-10 mx-auto mb-20 flex max-w-7xl flex-wrap items-end justify-between gap-8 px-6 md:mb-28 md:px-12">
        <div>
          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={headerT(0)}
            className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-white/55"
          >
            <span className="h-px w-7 bg-[#A78BFA]/60" />
            Selected Work
          </motion.p>
          <motion.h2
            initial={fadeUpInitial}
            whileInView={fadeUpFinal}
            viewport={viewportOnce}
            transition={headerT(1)}
            className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            A curated set of{' '}
            <span className="text-[#A78BFA]">digital products</span>.
          </motion.h2>
        </div>

        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpFinal}
          viewport={viewportOnce}
          transition={headerT(2)}
        >
          <Link
            href="/projects"
            data-cursor-hover
            className="group inline-flex items-center gap-3 pb-2 text-[11px] uppercase tracking-[0.3em] text-white/55 transition-colors duration-300 hover:text-white"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Editorial alternating rows */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-24 px-6 md:gap-32 md:px-12 lg:gap-40">
        {SELECTED.map((project, i) => (
          <WorkRow key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}

function WorkRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1
  const summary = `${project.description.split('. ')[0]}.`

  return (
    <motion.article
      initial={fadeUpInitial}
      whileInView={fadeUpFinal}
      viewport={viewportOnce}
      transition={{ duration: 1.1, ease: EASE }}
      className={`flex flex-col items-center gap-10 lg:gap-16 ${
        reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      }`}
    >
      {/* Media — immersive hover */}
      <Link
        href={`/projects/${project.slug}`}
        data-cursor-hover
        className="group relative block w-full lg:w-3/5"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#111111] md:aspect-[16/10]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="scale-[1.02] object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[#A78BFA]/0 mix-blend-overlay transition-colors duration-700 group-hover:bg-[#A78BFA]/[0.14]" />
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/90 to-transparent p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white">
              View case study
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="w-full lg:w-2/5">
        <span
          aria-hidden
          className="block text-[3.5rem] font-bold leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] lg:text-[5.5rem]"
        >
          {project.number}
        </span>

        <h3 className="mt-5 text-3xl font-semibold leading-[1.05] tracking-tight text-white md:text-4xl lg:text-5xl">
          {project.title}
        </h3>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-white/10 px-2.5 py-1 text-[9px] tracking-[0.22em] text-white/55"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#9A9A9A]">
          {summary}
        </p>

        <div className="mt-7">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor-hover
            className="group inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.3em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            View project
            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-7 flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/55">
          <span>{project.industry}</span>
          <span className="h-3 w-px bg-white/15" />
          <span>{project.year}</span>
        </div>
      </div>
    </motion.article>
  )
}

'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects-data'
import { ProjectPreviewMedia } from './project-preview-media'
import { SMOOTH_EASE, lineMask } from './animations'

type Props = {
  project: Project
  index: number
  layout: 'slide' | 'stacked'
  onOpen: (project: Project) => void
}

const PARALLAX = 8

export function ProjectCard({ project, index, layout, onOpen }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const reduceMotion = useReducedMotion()

  const slideSize = 'w-[368.31px] h-[613.86px] flex-shrink-0'
  const stackedSize = 'w-full max-w-[420px] min-h-[614px]'

  // Pointer-driven parallax for the full-bleed image (slide layout only).
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const parallaxX = useSpring(px, { stiffness: 150, damping: 20, mass: 0.4 })
  const parallaxY = useSpring(py, { stiffness: 150, damping: 20, mass: 0.4 })
  const parallaxEnabled = layout === 'slide' && !reduceMotion

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!parallaxEnabled) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    px.set(nx * PARALLAX * 2)
    py.set(ny * PARALLAX * 2)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    px.set(0)
    py.set(0)
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={() => onOpen(project)}
      whileHover={reduceMotion ? undefined : layout === 'slide' ? { y: -10 } : { y: -4 }}
      transition={{ duration: 0.6, ease: SMOOTH_EASE }}
      className={`relative group cursor-pointer overflow-hidden border-r border-white/[0.06] ${
        layout === 'slide' ? slideSize : stackedSize
      }`}
      data-cursor-hover
    >
      {/* Premium ambient glow on hover */}
      <motion.div
        className="absolute -inset-px z-30 pointer-events-none"
        animate={{
          boxShadow: hovered
            ? '0 30px 60px -20px rgba(167,139,250,0.35), 0 0 0 1px rgba(167,139,250,0.18)'
            : '0 0 0 0 rgba(167,139,250,0)',
        }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      />

      {/* Full-bleed project media */}
      <div className="absolute inset-0">
        <ProjectPreviewMedia
          hovered={hovered}
          src={project.image}
          videoSrc={project.videoUrl}
          alt={project.title}
          number={project.number}
          eager={index === 0}
          parallaxX={parallaxEnabled ? parallaxX : undefined}
          parallaxY={parallaxEnabled ? parallaxY : undefined}
        />
      </div>

      {/* Scrims for legibility over the image */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-1/3 z-10 pointer-events-none bg-gradient-to-b from-black/60 to-transparent" />

      {/* Thin top divider — editorial signature, now over the image */}
      <div className="absolute top-0 left-6 right-6 z-20 h-px bg-white/15" />

      {/* Content overlay */}
      <div className="relative z-20 h-full flex flex-col justify-between p-6">
        {/* Top: number + tags */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] text-white/70 tracking-[0.25em]">N°</span>
            <motion.span
              animate={{
                scale: hovered ? 1.1 : 1,
                borderColor: hovered ? 'rgba(167,139,250,0.85)' : 'rgba(255,255,255,0.45)',
                color: hovered ? '#A78BFA' : '#FFFFFF',
              }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="inline-flex items-center justify-center w-5 h-5 rounded-full border text-[9px] leading-none"
            >
              {project.number}
            </motion.span>
          </div>
          <div className="text-right space-y-0.5">
            {project.tags.map((tag) => (
              <p
                key={tag}
                className="text-[9px] tracking-[0.2em] text-white/80 font-medium leading-tight"
              >
                {tag}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom: title + meta + hover CTA */}
        <div>
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.h3
              variants={lineMask}
              className="text-[1.7rem] leading-[1.05] font-medium tracking-tight text-white text-balance line-clamp-2 [text-shadow:0_2px_24px_rgba(0,0,0,0.5)]"
            >
              {project.title}
            </motion.h3>
          </span>
          <p className="mt-2.5 text-[9px] tracking-[0.4em] uppercase text-white/55">
            {project.country} · {project.year}
          </p>

          {/* Quick-view affordance, revealed on hover */}
          <motion.div
            className="mt-4 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#A78BFA]"
            initial={false}
            animate={{
              opacity: hovered && !reduceMotion ? 1 : 0,
              y: hovered && !reduceMotion ? 0 : 8,
            }}
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            aria-hidden
          >
            VISTA RÁPIDA
            <ArrowUpRight size={12} />
          </motion.div>
        </div>
      </div>

      {/* Accent inner border on hover — scales in for a soft frame */}
      <motion.div
        className="absolute inset-3 z-20 border pointer-events-none"
        animate={{
          borderColor: hovered ? 'rgba(167,139,250,0.32)' : 'rgba(167,139,250,0)',
          scale: hovered ? 1 : 0.96,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      />
    </motion.article>
  )
}

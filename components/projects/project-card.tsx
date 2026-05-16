'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '@/lib/projects-data'
import { ProjectPreviewMedia } from './project-preview-media'
import { HoverCursor } from './hover-cursor'

type Props = {
  project: Project
  index: number
  layout: 'slide' | 'stacked'
  onOpen: (project: Project) => void
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const

export function ProjectCard({ project, index, layout, onOpen }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const slideSize = 'w-[368.31px] h-[613.86px] flex-shrink-0'
  const stackedSize = 'w-full min-h-[614px]'

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(project)}
      whileHover={layout === 'slide' ? { y: -6 } : undefined}
      transition={{ duration: 0.5, ease: SMOOTH_EASE }}
      className={`relative group cursor-pointer overflow-hidden border-r border-white/[0.06] ${
        layout === 'slide' ? slideSize : stackedSize
      }`}
      data-cursor-hover
    >
      {/* Thin top divider matching the reference */}
      <div className="absolute top-0 left-6 right-6 h-px bg-white/15" />

      <div className="relative w-full h-full flex flex-col">
        {/* Top header: number + tags */}
        <div className="px-6 pt-6 flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] text-white/55 tracking-[0.25em]">N°</span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/35 text-[9px] text-white leading-none">
              {project.number}
            </span>
          </div>
          <div className="text-right space-y-0.5">
            {project.tags.map((tag) => (
              <p
                key={tag}
                className="text-[9px] tracking-[0.2em] text-white/65 font-medium leading-tight"
              >
                {tag}
              </p>
            ))}
          </div>
        </div>

        {/* Breathing dark space — the moody empty area from the reference */}
        <div className="flex-1" />

        {/* Title + country, anchored just above the image */}
        <div className="px-6 mb-6">
          <motion.h3
            className="text-[2rem] font-medium tracking-tight leading-[1] text-white"
            animate={{
              color: hovered ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,1)',
            }}
            transition={{ duration: 0.5, ease: SMOOTH_EASE }}
            style={{
              WebkitTextStroke: hovered ? '1px #FFFFFF' : '0px rgba(255,255,255,0)',
            }}
          >
            {project.title}
          </motion.h3>
          <p className="mt-2.5 text-[9px] tracking-[0.5em] uppercase text-white/45">
            {project.country}
          </p>
        </div>

        {/* Image flush to left, right and bottom edges of the card */}
        <div className="w-full">
          <ProjectPreviewMedia
            hovered={hovered}
            src={project.image}
            videoSrc={project.videoUrl}
            alt={project.title}
            eager={index === 0}
          />
        </div>
      </div>

      {/* Accent border on hover */}
      <motion.div
        className="absolute inset-3 border border-[#A78BFA]/0 pointer-events-none"
        animate={{
          borderColor: hovered ? 'rgba(167,139,250,0.28)' : 'rgba(167,139,250,0)',
        }}
        transition={{ duration: 0.5, ease: SMOOTH_EASE }}
      />

      {layout === 'slide' && <HoverCursor active={hovered} containerRef={cardRef} />}
    </motion.article>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { olderWork } from '@/lib/projects-data'
import { SMOOTH_EASE } from './animations'

type Props = {
  layout: 'slide' | 'stacked'
}

export function OlderWorkCard({ layout }: Props) {
  const [hovered, setHovered] = useState(false)
  const slideSize = 'w-[368.31px] h-[613.86px] flex-shrink-0'
  const stackedSize = 'w-full max-w-[420px] min-h-[614px]'

  return (
    <motion.aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={layout === 'slide' ? { y: -10 } : { y: -4 }}
      transition={{ duration: 0.6, ease: SMOOTH_EASE }}
      className={`relative overflow-hidden border-r border-white/[0.06] ${
        layout === 'slide' ? slideSize : stackedSize
      }`}
    >
      <motion.div
        className="absolute -inset-px pointer-events-none"
        animate={{
          boxShadow: hovered
            ? '0 30px 60px -20px rgba(167,139,250,0.3), 0 0 0 1px rgba(167,139,250,0.15)'
            : '0 0 0 0 rgba(167,139,250,0)',
        }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      />

      <div className="absolute top-0 left-6 right-6 h-px bg-white/15" />

      <div className="relative w-full h-full p-6 flex flex-col">
        <div className="flex items-start justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] text-white/55 tracking-[0.25em]">N°</span>
            <motion.span
              animate={{
                scale: hovered ? 1.1 : 1,
                borderColor: hovered ? 'rgba(167,139,250,0.85)' : 'rgba(255,255,255,0.35)',
                color: hovered ? '#A78BFA' : '#FFFFFF',
              }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className="inline-flex items-center justify-center w-5 h-5 rounded-full border text-[9px] leading-none"
            >
              ∞
            </motion.span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <p className="text-[10px] tracking-[0.3em] text-white/70">OLDER WORK</p>
            <sup className="text-[9px] text-white/55">({olderWork.length})</sup>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <motion.div
            className="h-px bg-[#A78BFA]/50"
            animate={{ width: hovered ? 56 : 32 }}
            transition={{ duration: 0.5, ease: SMOOTH_EASE }}
          />

          <p className="text-lg text-white/55 italic leading-snug max-w-[240px]">
            A legacy not
            <br />
            forgotten.
          </p>

          <motion.div
            className="h-px bg-[#A78BFA]/50"
            animate={{ width: hovered ? 56 : 32 }}
            transition={{ duration: 0.5, ease: SMOOTH_EASE }}
          />

          <ul className="space-y-2 mt-2">
            {olderWork.map((item) => (
              <li key={item.title} className="flex items-center gap-3 justify-center">
                <span className="text-[9px] text-white/55 tracking-wider">{item.year}</span>
                <span className="w-3 h-px bg-white/20" />
                <span className="text-[10px] text-white/55 tracking-wider uppercase">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-[9px] text-white/55 tracking-[0.3em] text-right">
          ARCHIVE / 2021—2022
        </div>
      </div>

      <motion.div
        className="absolute inset-3 border pointer-events-none"
        animate={{
          borderColor: hovered ? 'rgba(167,139,250,0.32)' : 'rgba(167,139,250,0)',
          scale: hovered ? 1 : 0.96,
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
      />
    </motion.aside>
  )
}

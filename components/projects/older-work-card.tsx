'use client'

import { olderWork } from '@/lib/projects-data'

type Props = {
  layout: 'slide' | 'stacked'
}

export function OlderWorkCard({ layout }: Props) {
  const slideSize = 'w-[368.31px] h-[613.86px] flex-shrink-0'
  const stackedSize = 'w-full min-h-[614px]'

  return (
    <aside
      className={`relative overflow-hidden border-r border-white/[0.06] ${
        layout === 'slide' ? slideSize : stackedSize
      }`}
    >
      <div className="absolute top-0 left-6 right-6 h-px bg-white/15" />

      <div className="relative w-full h-full p-6 flex flex-col">
        <div className="flex items-start justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] text-white/55 tracking-[0.25em]">N°</span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/35 text-[9px] text-white leading-none">
              ∞
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <p className="text-[10px] tracking-[0.3em] text-white/70">OLDER WORK</p>
            <sup className="text-[9px] text-white/40">({olderWork.length})</sup>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <div className="w-8 h-px bg-[#A78BFA]/50" />

          <p className="text-lg text-white/55 italic leading-snug max-w-[240px]">
            A legacy not
            <br />
            forgotten.
          </p>

          <div className="w-8 h-px bg-[#A78BFA]/50" />

          <ul className="space-y-2 mt-2">
            {olderWork.map((item) => (
              <li key={item.title} className="flex items-center gap-3 justify-center">
                <span className="text-[9px] text-white/30 tracking-wider">{item.year}</span>
                <span className="w-3 h-px bg-white/20" />
                <span className="text-[10px] text-white/55 tracking-wider uppercase">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-[9px] text-white/30 tracking-[0.3em] text-right">
          ARCHIVE / 2021—2022
        </div>
      </div>
    </aside>
  )
}

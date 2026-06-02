'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { industries } from '@/lib/projects-data'

type Props = {
  selected: string
  onChange: (value: string) => void
}

export function IndustryFilter({ selected, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative inline-block">
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2 text-[11px] tracking-[0.3em] text-white/60 hover:text-white transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>INDUSTRY:</span>
        <span className="underline underline-offset-[6px] decoration-white/30 text-white">
          {selected.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 mt-3 flex flex-col gap-1 bg-[#0F0F0F]/95 backdrop-blur-md border border-white/10 p-3 min-w-[200px] z-30"
          >
            {industries.map((i) => {
              const isActive = selected === i
              return (
                <li key={i} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="filter-active"
                      className="absolute inset-0 rounded-sm bg-[#A78BFA]/10 border-l-2 border-[#A78BFA]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onChange(i)
                      setOpen(false)
                    }}
                    className={`relative w-full text-left text-[11px] tracking-[0.2em] py-1.5 px-2 transition-colors ${
                      isActive ? 'text-[#A78BFA]' : 'text-white/55 hover:text-white'
                    }`}
                    aria-selected={isActive}
                  >
                    {i.toUpperCase()}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

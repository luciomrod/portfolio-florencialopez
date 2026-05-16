'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, type RefObject } from 'react'

type Props = {
  active: boolean
  containerRef: RefObject<HTMLElement | null>
}

export function HoverCursor({ active, containerRef }: Props) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 320, damping: 30, mass: 0.4 })
  const springY = useSpring(mouseY, { stiffness: 320, damping: 30, mass: 0.4 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }

    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [containerRef, mouseX, mouseY])

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      className="pointer-events-none absolute top-0 left-0 z-30 -translate-x-1/2 -translate-y-1/2"
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="px-5 py-2.5 rounded-full backdrop-blur-md bg-white/10 border border-[#A78BFA]/40 shadow-[0_0_32px_-6px_rgba(167,139,250,0.6)] text-[10px] tracking-[0.3em] text-white font-medium whitespace-nowrap">
        VISTA RÁPIDA
      </div>
    </motion.div>
  )
}

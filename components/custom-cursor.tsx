'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Pointer position lives in motion values, not React state, so moving the
  // mouse never triggers a re-render — only the GPU-composited transform updates.
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const dotX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 })
  const dotY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 })
  const ringX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 })

  useEffect(() => {
    let rafId = 0
    let cx = 0
    let cy = 0
    const flush = () => {
      rafId = 0
      x.set(cx)
      y.set(cy)
    }

    const handleMouseMove = (e: MouseEvent) => {
      cx = e.clientX
      cy = e.clientY
      setIsVisible(true)
      if (!rafId) rafId = requestAnimationFrame(flush)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)
    const handleHoverStart = () => setIsHovering(true)
    const handleHoverEnd = () => setIsHovering(false)

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover]')
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverStart)
      el.addEventListener('mouseleave', handleHoverEnd)
    })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart)
        el.removeEventListener('mouseleave', handleHoverEnd)
      })
    }
  }, [x, y])

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main cursor — negative margin centres it on the pointer */}
          <motion.div
            className="fixed top-0 left-0 -ml-2 -mt-2 h-4 w-4 rounded-full bg-[#A78BFA] pointer-events-none z-[9998] mix-blend-difference hidden md:block"
            style={{ x: dotX, y: dotY }}
            animate={{ scale: isHovering ? 2.5 : 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          />
          {/* Cursor trail ring */}
          <motion.div
            className="fixed top-0 left-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-white/30 pointer-events-none z-[9997] hidden md:block"
            style={{ x: ringX, y: ringY }}
            animate={{ scale: isHovering ? 1.5 : 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          />
        </>
      )}
    </AnimatePresence>
  )
}

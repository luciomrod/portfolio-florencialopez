'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const LenisCtx = createContext<Lenis | null>(null)

export const useLenis = () => useContext(LenisCtx)

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    // Respect reduced-motion: skip smooth scroll entirely and let the browser
    // scroll natively. ScrollTrigger still works against native scroll.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })

    // Drive ScrollTrigger from Lenis' scroll event so pin/scrub stay in sync.
    instance.on('scroll', ScrollTrigger.update)

    // Single ticker for both Lenis and GSAP — avoids two RAF loops fighting.
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200)

    setLenis(instance)

    return () => {
      window.clearTimeout(refreshTimer)
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  // `reducedMotion="user"` makes every Framer Motion element honour the OS
  // "reduce motion" setting automatically (transforms/layout animations are
  // skipped, opacity still fades) — one global switch for the whole app.
  return (
    <MotionConfig reducedMotion="user">
      <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>
    </MotionConfig>
  )
}

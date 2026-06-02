'use client'

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

type Refs = {
  pinRef: React.RefObject<HTMLDivElement | null>
  trackRef: React.RefObject<HTMLDivElement | null>
  viewportRef: React.RefObject<HTMLDivElement | null>
  progressRef: React.RefObject<HTMLDivElement | null>
  blob1Ref: React.RefObject<HTMLDivElement | null>
  blob2Ref: React.RefObject<HTMLDivElement | null>
}

export function useProjectsReveal(refs: Refs) {
  const scrubSTRef = useRef<ScrollTrigger | null>(null)

  // NOTE: we intentionally do NOT refresh ScrollTrigger when the industry
  // filter changes. A refresh recomputes pin distance from track.scrollWidth,
  // and with `invalidateOnRefresh: true` GSAP re-anchors the user's PROGRESS
  // through the pin — which moves scrollY when the pin shrinks. Keeping the
  // pin distance frozen at mount-time guarantees zero scroll movement on
  // filter changes. The filter transition is animated by Framer Motion.

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const pin = refs.pinRef.current
    const track = refs.trackRef.current
    const viewport = refs.viewportRef.current
    if (!pin || !track || !viewport) return

    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === pin || st.pin === pin) st.kill(true)
    })

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1280px)', () => {
      const progress = refs.progressRef.current
      const blob1 = refs.blob1Ref.current
      const blob2 = refs.blob2Ref.current

      const getDistance = () => Math.max(0, track.scrollWidth - viewport.offsetWidth)
      const SLOW_FACTOR = 1.6

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          // Use transform-based pinning instead of position:fixed. The root
          // layout wraps every route's children in a Framer Motion motion.div
          // (PageTransition), which keeps a transform identity on the element
          // for hardware acceleration. ANY transformed ancestor invalidates
          // position:fixed inside (the fixed element gets positioned relative
          // to the transformed ancestor instead of the viewport), breaking
          // the pin. pinType: 'transform' avoids this by translating the
          // element instead of fixing it.
          end: () => `+=${getDistance() * SLOW_FACTOR}`,
          pin: true,
          pinSpacing: true,
          pinType: 'transform',
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) progress.style.transform = `scaleX(${self.progress})`
          },
        },
      })

      tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0)
      if (blob1) tl.to(blob1, { x: () => getDistance() * 0.2, ease: 'none' }, 0)
      if (blob2) tl.to(blob2, { x: () => -getDistance() * 0.35, ease: 'none' }, 0)

      scrubSTRef.current = tl.scrollTrigger ?? null

      // Only observe the viewport — NOT the track. Track scrollWidth changes
      // when the user filters by industry; a refresh on that change would move
      // the user's scroll (see top-of-file note). The viewport observer still
      // handles window/layout resizes that legitimately need a refresh.
      const ro = new ResizeObserver(() => ScrollTrigger.refresh())
      ro.observe(viewport)

      const imgs = Array.from(track.querySelectorAll('img'))
      const onMediaSettled = () => ScrollTrigger.refresh()
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener('load', onMediaSettled, { once: true })
          img.addEventListener('error', onMediaSettled, { once: true })
        }
      })

      return () => {
        ro.disconnect()
        scrubSTRef.current = null
      }
    })

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    const r1 = window.setTimeout(() => ScrollTrigger.refresh(), 100)
    const r2 = window.setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      window.clearTimeout(r1)
      window.clearTimeout(r2)
      window.removeEventListener('load', onLoad)
      mm.revert()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === pin || st.pin === pin) st.kill(true)
      })
    }
  }, [])

  /**
   * Smoothly rewind the horizontal scrub to its start (progress 0). Used when
   * the cards set changes (industry filter) — without this, the scrub keeps
   * the user at the old progress, but the pin distance and timeline x are
   * frozen at the original (full) track width, so cards run out before the
   * pin releases and the user sees empty viewport.
   *
   * Mechanism:
   *   1. If progress > 0, smooth-scroll vertical to pin_start via Lenis. This
   *      naturally rewinds pin progress to 0, which makes the scrub set
   *      track.x = 0 (cards aligned at the viewport's left).
   *   2. Once scroll settles, run ScrollTrigger.refresh() to recompute pin
   *      distance from the NEW track.scrollWidth (post-filter). Safe at this
   *      point because progress is 0 — GSAP's progress-preserving re-anchor
   *      has nothing to shift.
   *
   * If user is already at progress 0, skip the scroll and refresh directly.
   */
  const resetHorizontalScroll = useCallback((lenis: Lenis | null) => {
    const st = scrubSTRef.current
    if (!st) return

    const needsRewind = st.progress > 0.005

    if (needsRewind && lenis) {
      lenis.scrollTo(st.start, {
        duration: 0.65,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        onComplete: () => ScrollTrigger.refresh(),
      })
    } else {
      ScrollTrigger.refresh()
    }
  }, [])

  return { resetHorizontalScroll }
}

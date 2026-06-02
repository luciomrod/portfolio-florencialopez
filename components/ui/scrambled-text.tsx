'use client'

// Adapted from React Bits "ScrambledText" (JavaScript + CSS variant), itself
// inspired by Tom Miller's GSAP community pen:
// https://codepen.io/creativeocean/pen/NPWLwJM
//
// Differences from the upstream source:
//   • TSX + typed props, matching this project's conventions.
//   • `as` prop so the text element can keep its semantic tag (e.g. <h1>).
//   • Honours `prefers-reduced-motion` (no scramble for those users).
//   • No external .css import — the only essential rule (display:inline-block)
//     is applied via gsap.set, so there is nothing to bundle separately.

import {
  createElement,
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(SplitText, ScrambleTextPlugin)

type ScrambledTextProps = {
  /** Radius (px) around the pointer within which characters scramble. */
  radius?: number
  /** Duration of the scramble settle for a fully-affected character. */
  duration?: number
  /** Speed of the scramble animation. */
  speed?: number
  /** Characters used while scrambling. */
  scrambleChars?: string
  /** Element rendered for the text (keeps semantics, e.g. 'h1'). */
  as?: ElementType
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export function ScrambledText({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  as = 'p',
  className = '',
  style,
  children,
}: ScrambledTextProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    // Leave the copy perfectly static for reduced-motion users.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const textEl = root.querySelector<HTMLElement>('[data-scramble-text]')
    if (!textEl) return

    const split = SplitText.create(textEl, { type: 'chars', charsClass: 'scramble-char' })
    const chars = split.chars as HTMLElement[]

    // SplitText wraps each char in an inline-block span, which can break a
    // `background-clip: text` gradient on the ancestor. If the text uses a
    // gradient, re-propagate the clip to every char so it stays visible.
    const hasGradient = getComputedStyle(textEl).backgroundImage !== 'none'

    chars.forEach((c) => {
      if (hasGradient) {
        c.style.backgroundImage = 'inherit'
        c.style.backgroundClip = 'text'
        c.style.setProperty('-webkit-background-clip', 'text')
      }
      gsap.set(c, {
        display: 'inline-block',
        willChange: 'transform',
        attr: { 'data-content': c.innerHTML },
      })
    })

    // Coalesce pointer moves to one pass per animation frame. Without this the
    // O(n-chars) distance loop runs on every pointermove (200–300/s) → INP cost.
    let rafId = 0
    let px = 0
    let py = 0
    const applyScramble = () => {
      rafId = 0
      chars.forEach((c) => {
        const { left, top, width, height } = c.getBoundingClientRect()
        const dist = Math.hypot(px - (left + width / 2), py - (top + height / 2))
        if (dist < radius) {
          gsap.to(c, {
            overwrite: true,
            duration: duration * (1 - dist / radius),
            scrambleText: {
              text: c.dataset.content || '',
              chars: scrambleChars,
              speed,
            },
            ease: 'none',
          })
        }
      })
    }

    const handleMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!rafId) rafId = requestAnimationFrame(applyScramble)
    }

    root.addEventListener('pointermove', handleMove)
    return () => {
      root.removeEventListener('pointermove', handleMove)
      if (rafId) cancelAnimationFrame(rafId)
      split.revert()
    }
  }, [radius, duration, speed, scrambleChars])

  // `className`/`style` go on the TEXT element (not the wrapper) so a
  // `background-clip: text` gradient sits directly on the split text — the
  // most reliable place for it — and per-char `inherit` can pick it up.
  return (
    <div ref={rootRef}>
      {createElement(as, { 'data-scramble-text': '', className, style }, children)}
    </div>
  )
}

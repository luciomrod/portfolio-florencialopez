'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AmbientGlowProps {
  /** Position / extra utility classes (e.g. `left-1/2 top-0 -translate-x-1/2`). */
  className?: string
  /** Diameter of the glow — number (px) or any CSS length. */
  size?: number | string
  /** Base opacity of the purple glow (0–1). Kept low — atmosphere, not paint. */
  intensity?: number
  /** Slow breathing pulse on opacity. */
  pulse?: boolean
}

/**
 * Reusable radial `#A78BFA` glow — the layered background atmosphere shared by
 * every home section. Purely decorative and non-interactive.
 *
 * The `animate` / `transition` props are the SAME shape for the lifetime of
 * the component (`opacity` is always an array; `pulse` only changes whether
 * the middle keyframe differs from the ends). No mid-flight prop swap — the
 * animation never restarts.
 */
export function AmbientGlow({
  className,
  size = '60vw',
  intensity = 0.07,
  pulse = false,
}: AmbientGlowProps) {
  const dimension = typeof size === 'number' ? `${size}px` : size

  return (
    <motion.div
      aria-hidden
      className={cn(
        'pointer-events-none absolute rounded-full bg-[#A78BFA] blur-[150px]',
        className,
      )}
      style={{ width: dimension, height: dimension }}
      animate={{
        opacity: pulse ? [intensity, intensity * 1.6, intensity] : intensity,
      }}
      transition={
        pulse
          ? { duration: 6, ease: 'easeInOut', repeat: Infinity }
          : { duration: 1.2, ease: 'easeOut' }
      }
    />
  )
}

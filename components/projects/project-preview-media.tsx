'use client'

import { motion, useReducedMotion, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SMOOTH_EASE } from './animations'

type Props = {
  hovered: boolean
  src: string
  videoSrc?: string
  alt: string
  number?: string
  eager?: boolean
  /** Subtle pointer-driven parallax offsets (slide layout only). */
  parallaxX?: MotionValue<number>
  parallaxY?: MotionValue<number>
}

export function ProjectPreviewMedia({
  hovered,
  src,
  videoSrc,
  alt,
  number,
  eager,
  parallaxX,
  parallaxY,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!videoSrc || videoFailed) return
    const v = videoRef.current
    if (!v) return
    if (hovered) {
      v.play().catch(() => setVideoFailed(true))
    } else {
      v.pause()
      v.currentTime = 0
    }
  }, [hovered, videoSrc, videoFailed])

  const showVideo = !!videoSrc && !videoFailed && !imgFailed
  // Parallax overshoots the frame slightly, so scale a touch more to avoid
  // exposing the card edges as the image drifts.
  const hoverScale = reduceMotion ? 1 : parallaxX ? 1.1 : 1.06

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#111]">
      {imgFailed ? (
        // Graceful fallback when the asset is missing — keeps the card premium
        // instead of rendering a broken-image icon.
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1a1530] via-[#111] to-[#0A0A0A]"
          style={parallaxX && parallaxY ? { x: parallaxX, y: parallaxY } : undefined}
          animate={{ scale: hovered ? hoverScale : 1 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
        >
          <span className="absolute text-[7rem] font-bold leading-none text-white/[0.05] select-none">
            {number}
          </span>
          <span className="relative text-[10px] tracking-[0.4em] uppercase text-white/55">
            {alt}
          </span>
        </motion.div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={parallaxX && parallaxY ? { x: parallaxX, y: parallaxY } : undefined}
          animate={{
            opacity: hovered && showVideo ? 0 : 1,
            scale: hovered ? hoverScale : 1,
            filter: hovered ? 'grayscale(0%)' : 'grayscale(20%)',
          }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
        />
      )}

      {showVideo && (
        <motion.video
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </div>
  )
}

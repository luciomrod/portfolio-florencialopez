'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type Props = {
  hovered: boolean
  src: string
  videoSrc?: string
  alt: string
  eager?: boolean
}

export function ProjectPreviewMedia({ hovered, src, videoSrc, alt, eager }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)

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

  const showVideo = !!videoSrc && !videoFailed

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#111]">
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{
          opacity: hovered && showVideo ? 0 : 1,
          scale: hovered ? 1.06 : 1,
          filter: hovered ? 'grayscale(0%)' : 'grayscale(20%)',
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />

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

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'

export function NoiseOverlay() {
  return (
    <motion.div
      className="noise-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.03 }}
      transition={{ duration: 1 }}
    />
  )
}

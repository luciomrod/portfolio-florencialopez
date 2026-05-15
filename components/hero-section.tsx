'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen bg-[#0A0A0A] overflow-hidden"
    >
      <motion.div
        className="absolute top-20 right-[10%] w-[200px] h-[200px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] bg-[#A78BFA] rounded-full"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        style={{ y }}
      />

      {/* Hero Image */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[15%] pt-16 md:pt-0"
        style={{ scale, opacity }}
      >
        <motion.div
          className="relative w-[280px] h-[400px] md:w-[400px] md:h-[550px] lg:w-[500px] lg:h-[680px]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]/80 z-10" />
          {/* TODO: replace with Florencia's portrait */}
          <img
            src="/hero-section.png"
            alt="Florencia López - UX/UI Designer"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Main Typography */}
      <div className="relative z-20 min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24">
        {/* Left side intro text */}
        <motion.div
          className="absolute top-32 left-6 md:left-16 lg:left-24 max-w-[200px]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-[10px] md:text-xs text-[#9A9A9A] leading-relaxed tracking-wide">
            A DIGITAL ENTHUSIAST<br />
            OBSESSED WITH DELIVERING<br />
            IMMACULATE PRODUCTS THAT<br />
            BRING TRANSFORMATIVE EXPERIENCES
          </p>
        </motion.div>

        {/* Signature */}
        <motion.div
          className="absolute top-32 right-6 md:right-[35%] lg:right-[40%] hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <p className="text-sm italic text-white/60">Florencia</p>
          <p className="text-[10px] text-[#9A9A9A] mt-1 tracking-wider">FLORENCIA LÓPEZ</p>
          <p className="text-[8px] text-[#9A9A9A]/60">UX/UI DESIGNER</p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute top-32 right-6 md:right-16 lg:right-24 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <p className="text-[10px] text-[#9A9A9A] tracking-wider rotate-90 origin-center translate-x-4">SCROLL</p>
          <motion.div
            className="w-[1px] h-12 bg-white/20 mt-8"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Main Title */}
        <div className="mt-auto mb-16 md:mb-24">
          <motion.h1
            className="text-[15vw] md:text-[12vw] lg:text-[10vw] font-bold leading-[0.85] tracking-tighter text-white"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <motion.span
              className="block"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              HELLO, I&apos;M
            </motion.span>
            <motion.span
              className="block text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              FLORENCIA
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-[10px] md:text-xs text-[#9A9A9A] tracking-[0.3em] mt-6 md:mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            UX/UI DESIGNER
          </motion.p>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
    </section>
  )
}

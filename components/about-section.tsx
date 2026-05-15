'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="career"
      ref={containerRef}
      className="relative bg-[#F3F3F3] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column */}
          <div className="relative">
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] leading-tight tracking-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              CAREER
            </motion.h2>

            <motion.p
              className="text-sm md:text-base text-[#9A9A9A] mt-8 max-w-md leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              I AM A DIGITAL ENTHUSIAST, OBSESSED WITH DELIVERING IMMACULATE PRODUCTS THAT BRING TRANSFORMATIVE USER EXPERIENCES.
            </motion.p>

            {/* Image Card 1 */}
            <motion.div
              className="relative mt-12 w-full max-w-[300px]"
              initial={{ opacity: 0, y: 50, rotate: -3 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: -3 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="aspect-[4/5] bg-[#111111] overflow-hidden">
                {/* TODO: replace with portfolio mockups */}
                <img
                  src="/placeholder.jpg"
                  alt="Florencia López"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#A78BFA] w-24 h-24 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-medium tracking-wider">EST.2023</span>
              </div>
            </motion.div>

            <motion.p
              className="text-xs text-[#9A9A9A] mt-12 tracking-wider"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              UNTIL... NOW
            </motion.p>

            <motion.div
              className="mt-4 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="w-6 h-[1px] bg-[#111111]" />
              <span className="text-xs text-[#111111]">↓</span>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="relative lg:pt-24">
            {/* Image Card 2 - Overlapping */}
            <motion.div
              className="relative w-full max-w-[350px] ml-auto"
              initial={{ opacity: 0, y: 50, rotate: 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 2 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="aspect-[3/4] bg-[#111111] overflow-hidden shadow-2xl">
                {/* TODO: replace with portfolio mockups */}
                <img
                  src="/placeholder.jpg"
                  alt="Design Process"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              className="mt-12 max-w-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p className="text-sm text-[#111111] leading-relaxed">
                I hold a certification as a UI/UX Designer from Coderhouse, Coursera and LinkedIn Learning.
              </p>
              <p className="text-sm text-[#9A9A9A] mt-4 leading-relaxed">
                With over two years of professional experience, I apply my skills at Packapp and ROD, focusing on creating intuitive and aesthetically pleasing digital solutions.
              </p>
              {/* TODO: subir CV real a /public/cv-florencia-lopez.pdf */}
              <a
                href="/cv-florencia-lopez.pdf"
                download
                data-cursor-hover
                className="inline-flex items-center gap-3 mt-8 px-6 py-3 border border-[#111111] text-[#111111] text-xs font-medium tracking-[0.2em] hover:bg-[#A78BFA] hover:text-white hover:border-[#A78BFA] transition-all duration-300"
              >
                DOWNLOAD CV
                <span>↓</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

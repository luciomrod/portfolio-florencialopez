'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

// TODO: reemplazar /placeholder.jpg con mockups reales por proyecto
const works = [
  { id: 1, title: 'PACKAPP', category: 'WEB DESIGN — DESKTOP & MOBILE', image: '/placeholder.jpg' },
  { id: 2, title: 'Gitano Tattoo Studio', category: 'WEB DESIGN', image: '/placeholder.jpg' },
  { id: 3, title: 'Andrea Finten — Landing Page', category: 'WEB DESIGN', image: '/placeholder.jpg' },
  { id: 4, title: 'Portfolio FL', category: 'WEB DESIGN', image: '/placeholder.jpg' },
  { id: 5, title: 'IPHONESHOP', category: 'WEB DESIGN', image: '/placeholder.jpg' },
  { id: 6, title: '4CHAN', category: 'WEB RE-DESIGN', image: '/placeholder.jpg' },
  { id: 7, title: 'Sannabis', category: 'APP MOBILE DESIGN', image: '/placeholder.jpg' },
  { id: 8, title: 'riskOfDev', category: 'WEB DESIGN', image: '/placeholder.jpg' },
  { id: 9, title: 'Ta-Da', category: 'APP MOBILE DESIGN', image: '/placeholder.jpg' },
  { id: 10, title: 'Domus', category: 'GRAPHIC DESIGN — BRAND IDENTITY', image: '/placeholder.jpg' },
]

export function WorksSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-[#F3F3F3] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm text-[#9A9A9A] tracking-wider mb-2">SELECTED WORK</p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-[#111111]">←</span>
              <div className="w-12 h-[1px] bg-[#111111]" />
            </div>
          </motion.div>

          <motion.div
            className="mt-8 md:mt-0 md:text-right"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] tracking-tight">MY PROJECTS</h2>
            <p className="text-xs md:text-sm text-[#9A9A9A] mt-4 max-w-xs ml-auto leading-relaxed">
              CHECK OUT MY WORK — A SELECTION OF UX/UI, BRAND AND PRODUCT DESIGN PROJECTS.
            </p>
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              className={`relative group cursor-pointer overflow-hidden ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              } ${index === 3 ? 'md:col-span-2' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(work.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-cursor-hover
            >
              <div className={`relative ${index === 0 ? 'aspect-square' : 'aspect-[4/5]'} bg-[#111111] overflow-hidden`}>
                <motion.img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1, filter: 'grayscale(100%)' }}
                  animate={{
                    scale: hoveredId === work.id ? 1.1 : 1,
                    filter: hoveredId === work.id ? 'grayscale(0%)' : 'grayscale(100%)',
                  }}
                  transition={{ duration: 0.6 }}
                />

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-[#A78BFA]/0 group-hover:bg-[#A78BFA]/20 transition-colors duration-500"
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={hoveredId === work.id ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-[10px] text-[#A78BFA] tracking-wider mb-1">{work.category}</p>
                    <h3 className="text-sm md:text-base font-bold text-white">{work.title}</h3>
                  </motion.div>
                </div>

                {/* Border frame on hover */}
                <motion.div
                  className="absolute inset-2 md:inset-4 border border-white/0 group-hover:border-white/30 transition-colors duration-500 pointer-events-none"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

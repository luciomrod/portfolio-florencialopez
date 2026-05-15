'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

// TODO: confirmar URL exacta de LinkedIn y Behance
const socialLinks = [
  { name: 'LINKEDIN', href: 'https://linkedin.com/in/florencialopez-uxui' },
  { name: 'BEHANCE', href: 'https://behance.net/florencialopez' },
]

const footerNav = [
  { name: 'HOME', href: '#home' },
  { name: 'CAREER', href: '#career' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CONTACT', href: '#contact' },
]

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative bg-[#0A0A0A] py-24 md:py-32 overflow-hidden"
    >
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-[#A78BFA] rounded-full opacity-20 blur-3xl"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      />

      {/* Eyebrow marquee: LET'S GET IN TOUCH x5 */}
      <div className="relative overflow-hidden border-y border-white/10 py-4 mb-16 md:mb-24">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-xs md:text-sm text-[#9A9A9A] tracking-[0.3em] px-8"
            >
              LET&apos;S GET IN TOUCH
              <span className="text-[#A78BFA] mx-6">●</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 relative z-10">
        {/* Main Title - two lines */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[14vw] md:text-[10vw] lg:text-[8vw] font-bold text-white leading-[0.9] tracking-tighter">
            <span className="block">WANNA SEND</span>
            <span className="block text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]">
              ME A MESSAGE?
            </span>
          </h2>
        </motion.div>

        {/* CTA line */}
        <motion.p
          className="mt-10 text-xs md:text-sm text-[#9A9A9A] tracking-[0.25em]"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          SEND ME YOUR IDEAS <span className="text-[#A78BFA]">{'>>>>'}</span>{' '}
          <Link
            href="mailto:florencialopez.uxui@gmail.com"
            className="text-white hover:text-[#A78BFA] transition-colors duration-300"
            data-cursor-hover
          >
            CONTACT
          </Link>
        </motion.p>

        {/* Contact Info */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-[10px] text-[#9A9A9A] tracking-wider mb-3">EMAIL</p>
            <Link
              href="mailto:florencialopez.uxui@gmail.com"
              className="text-sm md:text-base text-white hover:text-[#A78BFA] transition-colors duration-300"
              data-cursor-hover
            >
              florencialopez.uxui@gmail.com
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-[10px] text-[#9A9A9A] tracking-wider mb-3">FOLLOW</p>
            <div className="flex flex-wrap gap-6">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm md:text-base text-white hover:text-[#A78BFA] transition-colors duration-300"
                  data-cursor-hover
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          className="mt-24 md:mt-32 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#A78BFA] rounded-full" />
              <span className="text-sm font-medium tracking-widest text-white">FLORENCIA LÓPEZ</span>
            </div>

            <div className="flex flex-wrap gap-8">
              {footerNav.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[10px] text-[#9A9A9A] tracking-wider hover:text-white transition-colors duration-300"
                  data-cursor-hover
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="text-[10px] text-[#9A9A9A] md:text-right leading-relaxed">
              <p>© 2026 developed by riskOfDev &amp; FL</p>
              <p>with Next.js, Tailwind CSS and love</p>
            </div>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}

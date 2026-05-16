'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects-data'

type Props = {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QuickViewModal({ project, open, onOpenChange }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount>
              <motion.div
                data-lenis-prevent
                className="fixed z-[100] inset-0 md:inset-6 lg:inset-10 bg-[#0A0A0A] border border-[#A78BFA]/20 overflow-y-auto outline-none"
                initial={{ opacity: 0, scale: 0.96, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Dialog.Title className="sr-only">{project.title}</Dialog.Title>
                <Dialog.Description className="sr-only">{project.description}</Dialog.Description>

                <Dialog.Close
                  className="fixed md:absolute top-4 right-4 md:top-8 md:right-8 z-10 w-10 h-10 rounded-full border border-white/20 bg-black/60 backdrop-blur flex items-center justify-center text-white hover:bg-[#A78BFA] hover:border-[#A78BFA] transition-colors duration-300"
                  aria-label="Close"
                >
                  <X size={18} />
                </Dialog.Close>

                <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 p-6 md:p-12 lg:p-16 pt-16 md:pt-12">
                  <div className="md:sticky md:top-12 md:self-start">
                    <p className="text-[10px] text-[#A78BFA] tracking-[0.3em]">N°{project.number}</p>
                    <h3 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-[0.95]">
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/50 mt-3 tracking-[0.2em] uppercase">
                      {project.country} · {project.year}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-wider px-3 py-1 border border-white/15 rounded-full text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-8 text-sm md:text-base text-white/75 leading-relaxed max-w-prose">
                      {project.description}
                    </p>

                    <dl className="mt-10 space-y-4 text-sm border-t border-white/10 pt-6">
                      <div className="flex justify-between gap-6">
                        <dt className="text-white/40 text-xs tracking-[0.2em]">ROLE</dt>
                        <dd className="text-white/85 text-right">{project.role}</dd>
                      </div>
                      <div className="flex justify-between gap-6">
                        <dt className="text-white/40 text-xs tracking-[0.2em]">TOOLS</dt>
                        <dd className="text-white/85 text-right">{project.tools.join(', ')}</dd>
                      </div>
                      <div className="flex justify-between gap-6">
                        <dt className="text-white/40 text-xs tracking-[0.2em]">YEAR</dt>
                        <dd className="text-white/85 text-right">{project.year}</dd>
                      </div>
                    </dl>

                    {(project.figmaUrl || project.behanceUrl) && (
                      <div className="mt-10 flex flex-wrap gap-3">
                        {project.figmaUrl && (
                          <a
                            href={project.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#A78BFA] text-[#0A0A0A] text-xs font-medium tracking-[0.2em] hover:bg-white transition-colors duration-300"
                          >
                            VISIT FIGMA <ArrowUpRight size={14} />
                          </a>
                        )}
                        {project.behanceUrl && (
                          <a
                            href={project.behanceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-xs font-medium tracking-[0.2em] hover:border-[#A78BFA] hover:text-[#A78BFA] transition-colors duration-300"
                          >
                            VISIT BEHANCE <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 md:space-y-6">
                    {project.gallery.map((src, i) => (
                      <div key={i} className="relative overflow-hidden bg-[#111]">
                        <img
                          src={src}
                          alt={`${project.title} — view ${i + 1}`}
                          loading="lazy"
                          className="w-full aspect-[4/3] object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}

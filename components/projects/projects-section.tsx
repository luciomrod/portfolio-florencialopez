'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { projects, type Project } from '@/lib/projects-data'
import { ProjectCard } from './project-card'
import { OlderWorkCard } from './older-work-card'
import { QuickViewModal } from './quick-view-modal'
import { IndustryFilter } from './industry-filter'
import {
  SMOOTH_EASE,
  cardEnterExit,
  cardReveal,
  cardStagger,
  containerStagger,
  fadeUp,
  fadeUpSubtle,
  lineMask,
} from './animations'
import { useProjectsReveal } from './use-projects-reveal'
import { useLenis } from '@/components/lenis-provider'

export function ProjectsSection() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackViewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)

  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [filter, setFilter] = useState<string>('ALL')

  const filteredProjects = useMemo(
    () => (filter === 'ALL' ? projects : projects.filter((p) => p.industry === filter)),
    [filter]
  )

  const openProject = (project: Project) => {
    setActiveProject(project)
    setModalOpen(true)
  }

  const { resetHorizontalScroll } = useProjectsReveal({
    pinRef,
    trackRef,
    viewportRef: trackViewportRef,
    progressRef,
    blob1Ref,
    blob2Ref,
  })

  const lenis = useLenis()

  // When the industry filter changes, rewind the horizontal scrub to its
  // start so the user never lands in the empty area past the last filtered
  // card. Skipped on first mount.
  const prevFilterRef = useRef(filter)
  useEffect(() => {
    if (prevFilterRef.current === filter) return
    prevFilterRef.current = filter
    resetHorizontalScroll(lenis)
  }, [filter, lenis, resetHorizontalScroll])

  const handleScrollClick = () => {
    window.scrollBy({ top: 480, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
    <section id="projects" className="relative bg-[#0A0A0A]">
      {/* Mobile + small desktop (<1280px): stacked layout with in-view stagger */}
      <div className="xl:hidden">
        <motion.div
          className="px-6 md:px-10 py-20 lg:py-28"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeUpSubtle} className="mb-8">
            <IndustryFilter selected={filter} onChange={setFilter} />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[0.95]"
          >
            MY PROJECTS
          </motion.h2>
          <motion.p
            variants={fadeUpSubtle}
            className="text-xs text-white/50 mt-6 leading-relaxed max-w-md"
          >
            CHECK OUT MY WORK — A SELECTION OF UX/UI, BRAND AND PRODUCT DESIGN PROJECTS.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-6 pb-20"
          variants={cardStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={cardEnterExit}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="w-full flex justify-center"
              >
                <ProjectCard project={project} index={i} layout="stacked" onOpen={openProject} />
              </motion.div>
            ))}
          </AnimatePresence>
          <motion.div variants={cardReveal} className="w-full flex justify-center">
            <OlderWorkCard layout="stacked" />
          </motion.div>
        </motion.div>
      </div>

      {/* Desktop ≥1280px: pinned horizontal slide */}
      <div
        ref={pinRef}
        className="hidden xl:flex relative h-screen w-full overflow-hidden items-center"
      >
        {/* Ambient blobs */}
        <div
          ref={blob1Ref}
          className="pointer-events-none absolute -top-32 left-[18vw] w-[40vw] h-[40vw] bg-[#A78BFA]/10 blur-[120px] rounded-full will-change-transform"
        />
        <div
          ref={blob2Ref}
          className="pointer-events-none absolute -bottom-40 left-[58vw] w-[35vw] h-[35vw] bg-[#7C3AED]/10 blur-[140px] rounded-full will-change-transform"
        />

        {/* Single Framer Motion stagger tree — drives the reveal on mount. */}
        <motion.div
          className="relative z-10 flex items-center w-full h-full"
          variants={containerStagger}
          initial="hidden"
          animate="visible"
        >
          {/* Left column: filter + title + scroll button */}
          <div className="relative z-10 flex flex-col justify-between h-[613.86px] pl-10 lg:pl-16 pr-8 shrink-0 w-[340px]">
            <motion.div variants={fadeUp}>
              <IndustryFilter selected={filter} onChange={setFilter} />
            </motion.div>

            <div className="flex flex-col gap-10">
              {/* overflow-hidden sits on an inline-block that hugs the text,
                  so it masks only the vertical slide-in — never clips the word
                  horizontally (PROJECTS is wider than the 340px column). */}
              <h2 className="text-[clamp(4.5rem,7vw,7rem)] font-bold text-white tracking-tight leading-[0.88]">
                <span className="block">
                  <span className="inline-block overflow-hidden py-[0.12em] -my-[0.12em]">
                    <motion.span variants={lineMask} className="block">
                      MY
                    </motion.span>
                  </span>
                </span>
                <span className="block">
                  <span className="inline-block overflow-hidden py-[0.12em] -my-[0.12em]">
                    <motion.span variants={lineMask} className="block">
                      PROJECTS
                    </motion.span>
                  </span>
                </span>
              </h2>
              <motion.button
                variants={fadeUpSubtle}
                type="button"
                onClick={handleScrollClick}
                whileHover={{ borderColor: '#A78BFA', color: '#FFFFFF' }}
                transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                className="self-start inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/20 rounded-full text-[10px] tracking-[0.3em] text-white/70"
                aria-label="Scroll horizontally through projects"
              >
                SCROLL
                <ArrowRight className="w-3 h-3" />
              </motion.button>
            </div>
          </div>

          {/* Right column: cards viewport */}
          <motion.div
            ref={trackViewportRef}
            variants={cardStagger}
            className="relative ml-auto mr-10 lg:mr-16 w-[1113.75px] h-[613.86px] overflow-hidden"
          >
            <div
              ref={trackRef}
              className="flex flex-nowrap h-full will-change-transform"
              style={{ width: 'max-content' }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    variants={cardEnterExit}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="h-full"
                  >
                    <ProjectCard
                      project={project}
                      index={i}
                      layout="slide"
                      onOpen={openProject}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              <motion.div variants={cardReveal} className="h-full">
                <OlderWorkCard layout="slide" />
              </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 z-10 pointer-events-none">
              <div
                ref={progressRef}
                className="h-full bg-[#A78BFA] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <QuickViewModal project={activeProject} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
    </MotionConfig>
  )
}

'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { projects, type Project } from '@/lib/projects-data'
import { ProjectCard } from './project-card'
import { OlderWorkCard } from './older-work-card'
import { QuickViewModal } from './quick-view-modal'
import { IndustryFilter } from './industry-filter'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackViewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const filterRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const scrollBtnRef = useRef<HTMLButtonElement>(null)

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

  // Recompute pin distance when the filtered set changes
  useEffect(() => {
    if (typeof window === 'undefined') return
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60)
    return () => window.clearTimeout(id)
  }, [filter])

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const pin = pinRef.current
    const track = trackRef.current
    const viewport = trackViewportRef.current
    if (!pin || !track || !viewport) return

    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === pin || st.pin === pin) st.kill(true)
    })

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1280px)', () => {
      const progress = progressRef.current
      const blob1 = blob1Ref.current
      const blob2 = blob2Ref.current

      const getDistance = () => Math.max(0, track.scrollWidth - viewport.offsetWidth)
      // The horizontal slide reads as deliberate without becoming a chore:
      // the user scrolls SLOW_FACTOR× the actual track travel. 1.6 keeps a
      // sense of inertia and "lingering" without trapping the user.
      const SLOW_FACTOR = 1.6

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance() * SLOW_FACTOR}`,
          pin: true,
          pinSpacing: true,
          pinType: 'fixed',
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress) progress.style.transform = `scaleX(${self.progress})`
          },
        },
      })

      tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0)
      if (blob1) tl.to(blob1, { x: () => getDistance() * 0.2, ease: 'none' }, 0)
      if (blob2) tl.to(blob2, { x: () => -getDistance() * 0.35, ease: 'none' }, 0)

      // Entry timeline — Awwwards-level discipline: short distances, tight
      // durations, expo.out throughout, and a single elegant gesture for the
      // hero card (clip-path mask reveal from bottom to top + subtle y rise).
      // Total entry ~1.5s — smooth without trapping the user.
      const cards = Array.from(track.children) as HTMLElement[]
      const firstCard = cards[0]
      const restCards = cards.slice(1)

      const entry = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'expo.out' },
      })

      if (filterRef.current) {
        entry.from(filterRef.current, { y: 18, opacity: 0, duration: 0.6 }, 0)
      }
      if (titleRef.current) {
        entry.from(titleRef.current, { y: 32, opacity: 0, duration: 0.85 }, 0.08)
      }
      if (firstCard) {
        // Hero moment: the card slides up subtly while its content unmasks
        // from the bottom edge upward — a single confident motion.
        entry.fromTo(
          firstCard,
          {
            y: 40,
            opacity: 0,
            clipPath: 'inset(100% 0% 0% 0%)',
          },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'expo.out',
          },
          0.22
        )
      }
      if (restCards.length) {
        entry.from(
          restCards,
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'expo.out',
          },
          0.5
        )
      }
      if (scrollBtnRef.current) {
        entry.from(scrollBtnRef.current, { y: 14, opacity: 0, duration: 0.55 }, 0.8)
      }

      const ro = new ResizeObserver(() => ScrollTrigger.refresh())
      ro.observe(track)
      ro.observe(viewport)

      const imgs = Array.from(track.querySelectorAll('img'))
      const onMediaSettled = () => ScrollTrigger.refresh()
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener('load', onMediaSettled, { once: true })
          img.addEventListener('error', onMediaSettled, { once: true })
        }
      })

      return () => {
        ro.disconnect()
      }
    })

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    const r1 = window.setTimeout(() => ScrollTrigger.refresh(), 100)
    const r2 = window.setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      window.clearTimeout(r1)
      window.clearTimeout(r2)
      window.removeEventListener('load', onLoad)
      mm.revert()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === pin || st.pin === pin) st.kill(true)
      })
    }
  }, [])

  const handleScrollClick = () => {
    // Advance ~1 card width worth of pin scroll. Lenis intercepts and smooths.
    window.scrollBy({ top: 420, behavior: 'smooth' })
  }

  return (
    <section id="projects" ref={sectionRef} className="relative bg-[#0A0A0A]">
      {/* Mobile + small desktop (<1280px): stacked layout */}
      <div className="xl:hidden">
        <div className="px-6 md:px-10 py-20 lg:py-28">
          <div className="mb-8">
            <IndustryFilter selected={filter} onChange={setFilter} />
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[0.95]">
            MY PROJECTS
          </h2>
          <p className="text-xs text-white/50 mt-6 leading-relaxed max-w-md">
            CHECK OUT MY WORK — A SELECTION OF UX/UI, BRAND AND PRODUCT DESIGN PROJECTS.
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 pb-20">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              layout="stacked"
              onOpen={openProject}
            />
          ))}
          <OlderWorkCard layout="stacked" />
        </div>
      </div>

      {/* Desktop ≥1280px: pinned horizontal slide */}
      <div
        ref={pinRef}
        className="hidden xl:flex relative h-screen w-full overflow-hidden items-center"
      >
        <div
          ref={blob1Ref}
          className="pointer-events-none absolute -top-32 left-[18vw] w-[40vw] h-[40vw] bg-[#A78BFA]/10 blur-[120px] rounded-full will-change-transform"
        />
        <div
          ref={blob2Ref}
          className="pointer-events-none absolute -bottom-40 left-[58vw] w-[35vw] h-[35vw] bg-[#7C3AED]/10 blur-[140px] rounded-full will-change-transform"
        />

        {/* Left column: filter + title + scroll button */}
        <div className="relative z-10 flex flex-col justify-between h-[613.86px] pl-10 lg:pl-16 pr-8 shrink-0 w-[340px]">
          <div ref={filterRef}>
            <IndustryFilter selected={filter} onChange={setFilter} />
          </div>

          <div className="flex flex-col gap-10">
            <h2
              ref={titleRef}
              className="text-[clamp(4.5rem,7vw,7rem)] font-bold text-white tracking-tight leading-[0.88]"
            >
              MY
              <br />
              PROJECTS
            </h2>
            <button
              ref={scrollBtnRef}
              type="button"
              onClick={handleScrollClick}
              className="self-start inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/20 rounded-full text-[10px] tracking-[0.3em] text-white/70 hover:border-[#A78BFA] hover:text-white transition-colors duration-300"
              aria-label="Scroll horizontally through projects"
            >
              SCROLL
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right column: cards viewport 1113.75 × 613.86 */}
        <div
          ref={trackViewportRef}
          className="relative ml-auto mr-10 lg:mr-16 w-[1113.75px] h-[613.86px] overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap h-full will-change-transform"
            style={{ width: 'max-content' }}
          >
            {filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                layout="slide"
                onOpen={openProject}
              />
            ))}
            <OlderWorkCard layout="slide" />
          </div>

          {/* Progress bar inside the viewport */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 z-10 pointer-events-none">
            <div
              ref={progressRef}
              className="h-full bg-[#A78BFA] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      <QuickViewModal project={activeProject} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  )
}

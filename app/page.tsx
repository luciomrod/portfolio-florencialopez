'use client'

import { CustomCursor } from '@/components/custom-cursor'
import { NoiseOverlay } from '@/components/noise-overlay'
import { LoadingScreen } from '@/components/loading-screen'
import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ProjectsSection } from '@/components/projects/projects-section'
import { ContactSection } from '@/components/contact-section'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <NoiseOverlay />
      <Navigation />
      
      <main className="relative cursor-none md:cursor-none">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  )
}

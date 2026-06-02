import { Hero } from '@/components/home/hero'
import { SelectedWork } from '@/components/home/selected-work'
import { Expertise } from '@/components/home/expertise'
import { ExperiencePhilosophy } from '@/components/home/experience-philosophy'
import { FeaturedIndustries } from '@/components/home/featured-industries'
import { HomeCTA } from '@/components/home/home-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Expertise />
      <ExperiencePhilosophy />
      <FeaturedIndustries />
      <HomeCTA />
    </>
  )
}

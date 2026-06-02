import { notFound } from 'next/navigation'
import { projects } from '@/lib/projects-data'
import { RoutePlaceholder } from '@/components/layout/route-placeholder'

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: 'Project' }
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <RoutePlaceholder
      eyebrow={`N° ${project.number} / ${project.industry}`}
      title={project.title}
      phase="Phase 4 — Project detail editorial"
      description={project.description}
    />
  )
}

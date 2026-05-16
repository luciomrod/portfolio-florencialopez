// TODO: subir assets reales a /public/projects/<slug>.jpg y /public/projects/<slug>.mp4
// TODO: completar figmaUrl y behanceUrl reales
// TODO: subir 3 imágenes de galería por proyecto en /public/projects/<slug>/gallery-{1,2,3}.jpg

export type Project = {
  id: number
  slug: string
  number: string
  title: string
  country: string
  industry: Industry
  tags: string[]
  description: string
  role: string
  tools: string[]
  year: string
  image: string
  videoUrl?: string
  gallery: string[]
  figmaUrl?: string
  behanceUrl?: string
}

export type Industry =
  | 'Tecnología'
  | 'Wellness'
  | 'Comercial'
  | 'Arte & Cultura'
  | 'Creative'

export const industries: readonly ('ALL' | Industry)[] = [
  'ALL',
  'Tecnología',
  'Wellness',
  'Comercial',
  'Arte & Cultura',
  'Creative',
] as const

export const projects: Project[] = [
  {
    id: 1,
    slug: 'packapp',
    number: '01',
    title: 'PACKAPP',
    country: 'Argentina',
    industry: 'Tecnología',
    tags: ['#UXUI', '#WEBDESIGN', '#APPDESIGN'],
    description:
      'End-to-end UX/UI design for a packaging logistics platform. Desktop and mobile interfaces with a focus on operational clarity, intuitive flows for warehouse operators and a refined visual system that scales across the product.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'FigJam', 'Photoshop'],
    year: '2024',
    image: '/packapp.png',
    videoUrl: '/projects/packapp.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 2,
    slug: 'gitano-tattoo',
    number: '02',
    title: 'Gitano Tattoo Studio',
    country: 'Argentina',
    industry: 'Arte & Cultura',
    tags: ['#WEBDESIGN', '#BRANDING'],
    description:
      'Editorial portfolio site for a boutique tattoo studio. Bold typography, immersive gallery and frictionless booking flow with the artist roster and style filters.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'Photoshop'],
    year: '2024',
    image: '/gitano-club.png',
    videoUrl: '/projects/gitano-tattoo.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 3,
    slug: 'andrea-finten',
    number: '03',
    title: 'Andrea Finten',
    country: 'Argentina',
    industry: 'Wellness',
    tags: ['#WEBDESIGN', '#LANDING', '#BRANDING'],
    description:
      'High-conversion landing page for a personal brand in the wellness space. Built around a clear narrative funnel, premium photography and an editorial layout that frames the offer without noise.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'Photoshop'],
    year: '2024',
    image: '/andrea-finten.png',
    videoUrl: '/projects/andrea-finten.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 4,
    slug: 'portfolio-fl',
    number: '04',
    title: 'Portfolio FL',
    country: 'Argentina',
    industry: 'Creative',
    tags: ['#WEBDESIGN', '#PORTFOLIO', '#UI'],
    description:
      'The site you are currently scrolling through. A premium personal portfolio with cinematic horizontal showcase, smooth Lenis scrolling, GSAP interactions and a recruiter-friendly information architecture.',
    role: 'UX/UI Designer · Art Direction',
    tools: ['Figma', 'Next.js', 'GSAP'],
    year: '2026',
    image: '/portfolio%20FL.png',
    videoUrl: '/projects/portfolio-fl.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 5,
    slug: 'iphoneshop',
    number: '05',
    title: 'IPHONESHOP',
    country: 'Argentina',
    industry: 'Comercial',
    tags: ['#WEBDESIGN', '#ECOMMERCE'],
    description:
      'E-commerce experience for a curated Apple reseller. Product configurator, comparison flows and a checkout designed to minimise drop-off, all wrapped in a clean Apple-inspired aesthetic.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'Photoshop'],
    year: '2023',
    image: '/projects/iphoneshop.jpg',
    videoUrl: '/projects/iphoneshop.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 6,
    slug: 'riskofdev',
    number: '06',
    title: 'riskOfDev',
    country: 'Argentina',
    industry: 'Tecnología',
    tags: ['#WEBDESIGN', '#BRANDING', '#DEVSTUDIO'],
    description:
      'Brand and site for a development studio. Strong typographic system, dark minimal palette and a case-study driven layout that highlights craft over noise.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'Illustrator'],
    year: '2024',
    image: '/projects/riskofdev.jpg',
    videoUrl: '/projects/riskofdev.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
  {
    id: 7,
    slug: 'sannabis',
    number: '07',
    title: 'Sannabis',
    country: 'Argentina',
    industry: 'Wellness',
    tags: ['#APPDESIGN', '#MOBILE', '#WELLNESS'],
    description:
      'Mobile app design for a wellness marketplace. Calm visual language, frictionless onboarding and a checkout flow tuned for repeat purchases across a curated catalogue.',
    role: 'UX/UI Designer',
    tools: ['Figma', 'Photoshop'],
    year: '2023',
    image: '/projects/sannabis.jpg',
    videoUrl: '/projects/sannabis.mp4',
    gallery: ['/placeholder.jpg', '/placeholder.jpg', '/placeholder.jpg'],
  },
]

export type ArchiveItem = { title: string; year: string }

export const olderWork: ArchiveItem[] = [
  { title: '4CHAN — Web Redesign', year: '2022' },
  { title: 'Ta-Da — Mobile App', year: '2022' },
  { title: 'Domus — Brand Identity', year: '2021' },
]

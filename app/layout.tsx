import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LenisProvider } from '@/components/lenis-provider'
// LoadingScreen intentionally NOT mounted — the curtain was racing the hero
// entrance and hiding it. Re-add later as a non-blocking brand overlay if
// desired (e.g. pointer-events-none, transparent), AFTER the motion is solid.
import { CustomCursor } from '@/components/custom-cursor'
import { NoiseOverlay } from '@/components/noise-overlay'
import { Navigation } from '@/components/navigation'
import { PageTransition } from '@/components/layout/page-transition'
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SOCIAL } from '@/lib/site'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Florencia López',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'UX Designer',
    'UI Designer',
    'Product Design',
    'Design Systems',
    'Web Design',
    'Mobile App Design',
    'Accessibility',
    'Florencia López',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

// Structured data — helps search engines understand who this site represents.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: 'UX/UI Designer',
  email: `mailto:${SOCIAL.email}`,
  sameAs: [SOCIAL.linkedin, SOCIAL.behance],
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#0A0A0A]" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} font-sans antialiased bg-[#0A0A0A] text-white cursor-none md:cursor-none`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LenisProvider>
          <CustomCursor />
          <NoiseOverlay />
          <Navigation />
          <main className="relative">
            <PageTransition>{children}</PageTransition>
          </main>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LenisProvider>
      </body>
    </html>
  )
}

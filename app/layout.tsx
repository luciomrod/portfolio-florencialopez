import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LenisProvider } from '@/components/lenis-provider'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'Florencia López | UX/UI Designer',
  description: 'UX/UI Designer obsessed with delivering immaculate digital products that bring transformative user experiences.',
  keywords: ['UX Designer', 'UI Designer', 'Product Design', 'Web Design', 'Mobile App Design', 'Florencia López'],
  authors: [{ name: 'Florencia López' }],
  openGraph: {
    title: 'Florencia López | UX/UI Designer',
    description: 'UX/UI Designer obsessed with delivering immaculate digital products that bring transformative user experiences.',
    type: 'website',
  },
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
        className={`${spaceGrotesk.variable} font-sans antialiased bg-[#0A0A0A] text-white`}
      >
        <LenisProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LenisProvider>
      </body>
    </html>
  )
}

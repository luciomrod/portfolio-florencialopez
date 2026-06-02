import { ImageResponse } from 'next/og'
import { SITE_NAME } from '@/lib/site'

export const alt = 'Florencia López — UX/UI Designer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Dynamically generated social preview card — no static asset required.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0A',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{ width: 18, height: 18, borderRadius: 9999, backgroundColor: '#A78BFA' }}
          />
          <div style={{ color: '#9A9A9A', fontSize: 26, letterSpacing: 6 }}>
            {SITE_NAME.toUpperCase()}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ color: '#9A9A9A', fontSize: 28, letterSpacing: 10 }}>
            UX / UI DESIGNER
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 600,
              maxWidth: 900,
            }}
          >
            Designing calm, accessible digital systems.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 64, height: 2, backgroundColor: '#A78BFA' }} />
          <div style={{ color: '#A78BFA', fontSize: 26, letterSpacing: 4 }}>
            Portfolio
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}

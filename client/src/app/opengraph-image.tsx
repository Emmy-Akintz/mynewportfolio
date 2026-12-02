import { ImageResponse } from 'next/og'

export const alt = 'Ayomide Akintan (Emmy_Akintz) — Software Engineer, Musician, Podcast Host'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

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
          padding: 64,
          background: 'linear-gradient(145deg, #0b0b0c 0%, #151517 55%, #0f2a28 100%)',
          color: '#f3f3f3',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 28,
            color: '#2DD4BF',
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          Emmy_Akintz
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>Ayomide Akintan</div>
          <div style={{ fontSize: 32, color: '#a0a0a8', lineHeight: 1.3 }}>
            Software Engineer · Musician · Podcast Host
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24, fontSize: 22, color: '#2DD4BF' }}>
          <span>Software</span>
          <span style={{ color: '#F5B942' }}>Music</span>
          <span style={{ color: '#1FA35A' }}>Podcast</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

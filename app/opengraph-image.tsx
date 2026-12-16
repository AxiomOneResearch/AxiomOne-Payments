import { ImageResponse } from 'next/og';

// The preview image shown when an Axiomone Payments link is shared (Open Graph and the Twitter
// large card). Drawn here rather than shipped as a file so it always matches the brand colours.
export const alt = 'Axiomone Payments — secure payment pages for independent businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          padding: '72px 80px',
          background: '#060b18',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: '3px solid #9a7b56',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 700,
              color: '#c8a878',
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', fontSize: 34, letterSpacing: 7, color: '#f8fafc' }}>AXIOMONE PAYMENTS</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            Secure payment pages
          </div>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, color: '#c8a878' }}>
            for verified businesses.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 28, color: '#60a5fa' }}>
          Every checkout names who you are paying before you pay.
        </div>
      </div>
    ),
    size,
  );
}

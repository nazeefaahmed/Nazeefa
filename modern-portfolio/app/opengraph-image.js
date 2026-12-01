import { ImageResponse } from 'next/og';
import { LOCATION, NAME, TAGLINE } from '../lib/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${NAME}, multimedia journalist and producer`;

// The share card is the first thing an editor sees when the link lands in
// Slack or a DM, so it is built as the same lower third the site uses for its
// section headers: dark ground, a signal-red flag on the leading edge, the
// name in heavy caps. The old card was a generic blue gradient and the old
// strapline described a job she has moved on from.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          background: '#0C1016',
          color: '#FFFFFF',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
          <div style={{ width: 14, height: 14, background: '#D93B17' }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              marginLeft: 14,
              color: '#C3CCDB',
            }}
          >
            {LOCATION.toUpperCase()}
          </div>
        </div>

        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>
          {NAME.toUpperCase()}
        </div>

        <div style={{ fontSize: 30, marginTop: 24, color: '#9DACC2', maxWidth: 900 }}>
          {TAGLINE}
        </div>
      </div>
    ),
    { ...size }
  );
}

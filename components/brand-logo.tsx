import { useId } from 'react';

// Axiomone Payments' icon is the exact "A" mark cropped from Axiom One Research's own header
// logo (components/icons/AxiomLogo.tsx there) — same viewBox, same paths, same chrome/zinc
// gradient, just without the "AXIOM ONE / Research Peptides" wordmark that normally sits beside
// it, since this site has its own. Drawn in SVG rather than shipped as an image, so it stays
// crisp at any size and needs no asset file.
//
// `size` is the visible height of the mark; the wordmark scales off it. `onDark` only changes the
// wordmark's ink colour — the icon's own gradient (based on `variant`) already reads on any
// surface, light or dark, same as it does in the header it comes from.
export function BrandLogo({
  size = 30,
  onDark = false,
  className = '',
  variant,
}: {
  size?: number;
  onDark?: boolean;
  className?: string;
  variant?: 'dark' | 'light';
}) {
  // The icon's own gradient needs to read against the surface it sits on, same as in the header
  // it's cropped from (which passes variant="light" because its own background is navy too).
  const isLight = variant ? variant === 'light' : onDark;
  const textColor = onDark ? '#f8fafc' : '#060b18';
  const subColor = onDark ? 'rgba(200,168,120,0.9)' : '#7d6142';
  // Every instance needs its own gradient ids — several copies of this logo render on one page
  // (per-breakpoint in the header), and duplicate SVG ids make some browsers drop the url(#...)
  // fill/stroke entirely, leaving only the flat-color paths (the bug this was causing).
  const reactId = useId();
  const gradLeftId = `axiomHexLeft-${reactId}`;
  const gradRightId = `axiomHexRight-${reactId}`;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} style={{ height: size }}>
      {/* Cropped 1:1 from Axiom One Research's own header icon. */}
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden className="shrink-0">
        <defs>
          <linearGradient id={gradLeftId} x1="4" y1="6" x2="20" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#52525B'} />
            <stop offset="50%" stopColor={isLight ? '#D4D4D8' : '#18181B'} />
            <stop offset="100%" stopColor={isLight ? '#A1A1AA' : '#09090B'} />
          </linearGradient>
          <linearGradient id={gradRightId} x1="20" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#E4E4E7' : '#27272A'} />
            <stop offset="100%" stopColor={isLight ? '#A1A1AA' : '#09090B'} />
          </linearGradient>
        </defs>

        {/* Outer beveled hexagon frame */}
        <path d="M20 2L35.6 11V29L20 38L4.4 29V11L20 2Z" stroke={`url(#${gradLeftId})`} strokeWidth="2.4" strokeLinejoin="round" />
        {/* Subtle inner facet highlight */}
        <path
          d="M20 4.6L33.3 12.3V27.7L20 35.4L6.7 27.7V12.3L20 4.6Z"
          stroke={isLight ? '#E4E4E7' : '#52525B'}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Bold inner "A" chevron rising to top apex */}
        <path d="M20 7.5L8.8 28.2L12.1 30.1L20 14.8Z" fill={`url(#${gradLeftId})`} />
        <path d="M20 7.5L31.2 28.2L27.9 30.1L20 14.8Z" fill={`url(#${gradRightId})`} />
        {/* Crisp apex ridge */}
        <path d="M8.8 28.2L20 7.5L31.2 28.2" stroke={isLight ? '#FFFFFF' : '#18181B'} strokeWidth="0.75" strokeLinejoin="round" />

        {/* DNA double helix inside the "A" cavity */}
        <path
          d="M16.5 17.8C16.5 20.6 23.5 21.8 23.5 24.4C23.5 27 16.5 28.2 16.5 31.2"
          stroke={isLight ? '#FFFFFF' : '#09090B'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M23.5 17.8C23.5 20.6 16.5 21.8 16.5 24.4C16.5 27 23.5 28.2 23.5 31.2"
          stroke={isLight ? '#A1A1AA' : '#52525B'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* DNA base-pair rungs */}
        <line x1="17.2" y1="19.3" x2="22.8" y2="19.3" stroke={isLight ? '#E4E4E7' : '#18181B'} strokeWidth="1.2" strokeLinecap="round" />
        <line x1="17.6" y1="24.4" x2="22.4" y2="24.4" stroke={isLight ? '#E4E4E7' : '#18181B'} strokeWidth="1.2" strokeLinecap="round" />
        <line x1="17.2" y1="29.6" x2="22.8" y2="29.6" stroke={isLight ? '#E4E4E7' : '#18181B'} strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      <span className="flex flex-col justify-center leading-none">
        <span
          className="whitespace-nowrap uppercase"
          style={{
            fontFamily: 'var(--font-opensans), ui-sans-serif, system-ui, sans-serif',
            fontWeight: 800,
            fontSize: size * 0.4,
            color: textColor,
            letterSpacing: '-0.01em',
          }}
        >
          Axiomone
        </span>
        <span
          className="font-kicker whitespace-nowrap"
          style={{ fontSize: size * 0.17, color: subColor, letterSpacing: '0.26em', marginTop: size * 0.1 }}
        >
          PAYMENTS
        </span>
      </span>
    </span>
  );
}

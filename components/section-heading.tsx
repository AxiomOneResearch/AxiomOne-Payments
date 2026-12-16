import type { ReactNode } from 'react';

// Eyebrow pill + display heading, the pairing used across the site. The eyebrow carries the wide,
// geometric Syncopate tracking, in the same glass-pill treatment as the merchant brand's own
// badges. The heading carries Lora — the merchant brand's own display face — in sentence case,
// never uppercase, matching how the parent brand actually sets its headings.
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 font-kicker text-[10px] uppercase tracking-[0.24em] backdrop-blur-sm sm:text-[11px] ${
        dark ? 'border-azure-light/30 bg-azure/10 text-azure-light' : 'border-bronze-light/30 bg-white/5 text-bronze-light'
      }`}
    >
      {children}
    </span>
  );
}

export function DisplayHeading({
  children,
  className = '',
  as: Tag = 'h2',
}: {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}) {
  return (
    <Tag
      className={`font-heading text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.01em] sm:text-4xl lg:text-[3.2rem] ${className}`}
    >
      {children}
    </Tag>
  );
}

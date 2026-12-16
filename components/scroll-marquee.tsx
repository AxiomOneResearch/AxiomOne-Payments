'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const ROWS = [
  {
    text: 'PLACE ORDER • PAY • CONFIRMED • AXIOMONE PAYMENTS • PLACE ORDER • PAY • CONFIRMED • AXIOMONE PAYMENTS • PLACE ORDER • PAY • CONFIRMED •',
    from: -240,
    to: 240,
  },
  {
    text: 'SECURE • VERIFIED • STRIPE • NO ACCOUNT • SECURE • VERIFIED • STRIPE • NO ACCOUNT • SECURE • VERIFIED • STRIPE • NO ACCOUNT •',
    from: 240,
    to: -240,
  },
  {
    text: 'CARDS • WALLETS • 3-D SECURE • CARDS • WALLETS • 3-D SECURE • CARDS • WALLETS • 3-D SECURE • CARDS • WALLETS • 3-D SECURE •',
    from: -200,
    to: 200,
  },
];

function Row({ text, from, to, progress }: { text: string; from: number; to: number; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const reduce = useReducedMotion();
  const x = useTransform(progress, [0, 1], reduce ? [0, 0] : [from, to]);

  return (
    <motion.div style={{ x }} className="-ml-[40vw] w-max whitespace-nowrap will-change-transform">
      <span className="font-[var(--font-watermark)] block text-[3.4rem] uppercase leading-[0.9] tracking-tight text-white/[0.06] sm:text-[6rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10.5rem]">
        {text}
      </span>
    </motion.div>
  );
}

// Full-bleed rows of giant type that slide sideways as the section scrolls through the viewport,
// alternating direction row to row. Fills its (relatively positioned) parent edge to edge.
export function ScrollMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 flex select-none flex-col justify-between overflow-hidden py-2 sm:py-4"
    >
      {ROWS.map((row) => (
        <Row key={row.text} {...row} progress={scrollYProgress} />
      ))}
    </div>
  );
}

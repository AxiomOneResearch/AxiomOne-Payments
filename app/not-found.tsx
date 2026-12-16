import Link from 'next/link';
import { PayShell } from './pay/PayShell';

export default function NotFound() {
  return (
    <PayShell>
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center text-center">
        <p className="font-kicker text-[11px] uppercase tracking-[0.24em] text-bronze-light">404</p>
        <h1 className="mt-4 font-heading text-[1.8rem] font-semibold leading-[1.14] tracking-[-0.005em] text-ivory">
          That page isn&rsquo;t here.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-300/80">
          If you were trying to pay for an order, go back to the store and start checkout again.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex h-12 items-center rounded-full bg-white px-7 text-[14px] font-semibold text-ink transition-colors hover:bg-bronze-light"
        >
          Axiomone Payments home
        </Link>
      </div>
    </PayShell>
  );
}

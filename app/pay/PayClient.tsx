'use client';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { PaymentForm } from './PaymentForm';
import { RingsBackdrop } from '@/components/art';
import { BrandLogo } from '@/components/brand-logo';
import { formatMoney } from '@/lib/format';
import { SITE } from '@/lib/site';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

// Stripe's fields live in an iframe, so they are themed here instead of with page CSS.
const appearance = {
  theme: 'flat' as const,
  variables: {
    colorPrimary: '#060b18',
    colorBackground: '#ffffff',
    colorText: '#1e293b',
    colorTextSecondary: '#64748b',
    colorDanger: '#b91c1c',
    fontFamily: '"Open Sans", system-ui, sans-serif',
    fontSizeBase: '15px',
    spacingUnit: '4px',
    borderRadius: '14px',
  },
  rules: {
    '.Input': { border: '1px solid #dde2ea', boxShadow: 'none', padding: '14px 15px', backgroundColor: '#ffffff' },
    '.Input:focus': { border: '1px solid #2563eb', boxShadow: '0 0 0 3px rgba(37,99,235,0.18)' },
    '.Label': { fontWeight: '600', fontSize: '12px', letterSpacing: '0.02em', marginBottom: '7px' },
    '.Tab': { border: '1px solid #dde2ea', boxShadow: 'none', backgroundColor: '#ffffff' },
    '.Tab:hover': { border: '1px solid #9a7b56' },
    '.Tab--selected': { border: '1px solid #060b18', backgroundColor: '#060b18', color: '#f8fafc', boxShadow: 'none' },
    '.TabIcon--selected': { fill: '#f8fafc' },
    '.TabLabel--selected': { color: '#f8fafc' },
    '.Error': { fontSize: '13px' },
  },
};

const fonts = [
  { cssSrc: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600&display=swap' },
];

export function PayClient({
  clientSecret,
  paymentIntentId,
  amount,
  currency,
  orderId,
  merchant,
}: {
  clientSecret: string;
  paymentIntentId: string;
  amount: number;
  currency: string;
  orderId?: string;
  merchant: { name: string; statementDescriptor?: string; supportEmail?: string };
}) {
  const total = formatMoney(amount, currency);
  const cancelHref = `/return?pi=${encodeURIComponent(paymentIntentId)}`;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      {/* Order summary */}
      <aside className="relative isolate overflow-hidden bg-ink text-ivory lg:sticky lg:top-0 lg:h-screen">
        <div aria-hidden className="absolute -left-20 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-steel/35 blur-[120px]" />
        <div aria-hidden className="absolute -bottom-24 right-0 -z-10 h-[380px] w-[380px] rounded-full bg-bronze/25 blur-[120px]" />
        <RingsBackdrop cx={30} cy={70} className="-z-10" />

        <div className="flex h-full flex-col justify-between gap-12 px-5 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-12">
          <div className="flex items-center justify-between">
            <BrandLogo onDark size={24} />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-sans text-[12px] font-medium backdrop-blur-sm">
              <Lock className="h-3.5 w-3.5 text-bronze-light" />
              Secure payment
            </span>
          </div>

          <div>
            <p className="font-kicker text-[10px] uppercase tracking-[0.24em] text-bronze-light">You&rsquo;re paying</p>
            <p className="mt-2 font-heading text-[1.35rem] font-semibold tracking-[-0.005em]">{merchant.name}</p>

            <p className="tnum mt-6 font-heading text-[2.9rem] font-semibold leading-none tracking-[-0.01em] sm:text-[3.8rem] lg:text-[4.6rem]">
              {total}
            </p>

            <dl className="mt-8 max-w-sm divide-y divide-white/10 border-y border-white/10 text-[13.5px]">
              {orderId && (
                <div className="flex justify-between py-3.5">
                  <dt className="text-ivory/55">Order</dt>
                  <dd className="tnum font-sans font-semibold">{orderId}</dd>
                </div>
              )}
              {merchant.statementDescriptor && (
                <div className="flex justify-between py-3.5">
                  <dt className="text-ivory/55">Statement name</dt>
                  <dd className="font-sans font-semibold">{merchant.statementDescriptor}</dd>
                </div>
              )}
            </dl>

            <p className="mt-6 hidden max-w-sm text-[12px] leading-relaxed text-ivory/45 lg:block">
              {merchant.name} is the seller of this order. {SITE.name} is the secure payment page it uses.
            </p>

            <a
              href={cancelHref}
              className="mt-8 hidden items-center gap-2 font-sans text-[13px] font-medium text-ivory/70 transition-colors hover:text-ivory lg:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Cancel and return to {merchant.name}
            </a>
          </div>
        </div>
      </aside>

      {/* Payment form */}
      <main id="main-content" className="flex flex-col justify-center bg-ink px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
        <div className="mx-auto w-full max-w-[520px]">
          <h1 className="font-heading text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.005em] text-ivory sm:text-[2rem]">
            Payment details
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-slate-300/80">
            Choose how you&rsquo;d like to pay. Your total can&rsquo;t be changed from this page.
          </p>

          <div className="mt-8 rounded-[10px] border border-white/10 bg-white p-5 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.6)] sm:p-8">
            <Elements stripe={stripePromise} options={{ clientSecret, appearance, fonts }}>
              <PaymentForm paymentIntentId={paymentIntentId} total={total} />
            </Elements>
          </div>

          <div className="mt-6 flex items-start gap-3 text-[12.5px] leading-relaxed text-ivory/55">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-azure-light" />
            <p>
              Encrypted and processed by Stripe. Neither {merchant.name} nor {SITE.name} sees your full card number. Trouble paying?{' '}
              <a className="font-semibold text-ivory underline underline-offset-4" href={`mailto:${merchant.supportEmail ?? SITE.supportEmail}`}>
                {merchant.supportEmail ?? SITE.supportEmail}
              </a>
            </p>
          </div>

          <a
            href={cancelHref}
            className="mt-6 inline-flex items-center gap-2 font-sans text-[13px] font-medium text-ivory/60 hover:text-ivory lg:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            Cancel and return to {merchant.name}
          </a>
        </div>
      </main>
    </div>
  );
}

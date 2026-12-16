import { CardFan, HeroBackdrop } from './art';
import { CheckoutPanel } from './checkout-panel';
import { FitPanel } from './fit-panel';
import { HeroButton } from './hero-button';
import { Reveal } from './reveal';

const TRUST_PILLS = ['PCI DSS LEVEL 1', 'STRIPE VERIFIED', 'NO ACCOUNT NEEDED'];

const DOCK_ITEMS = [
  ['Cards', 'accepted'],
  ['Wallets', 'where supported'],
  ['3-D Secure', 'ready'],
  ['No account', 'needed'],
  ['Stripe', 'processed'],
  ['Verified', 'merchants only'],
];

function DockSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12" aria-hidden={hidden || undefined}>
      {DOCK_ITEMS.map(([strong, soft], i) => (
        <div key={strong} className="flex items-center gap-2 whitespace-nowrap font-sans text-[12.5px] tracking-[-0.01em] sm:gap-2.5 sm:text-[14.5px]">
          {i % 2 === 0 ? (
            <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-white/40" />
          ) : (
            <span className="text-[13px] font-bold leading-none text-bronze-light">&#10022;</span>
          )}
          <span className="font-bold text-ivory">{strong}</span>
          <span className="-ml-0.5 font-medium text-ivory/55">{soft}</span>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-ink pb-2 pt-[82px] sm:pb-4 sm:pt-[100px] md:h-[100dvh] md:min-h-[640px]">
      {/* Giant, barely-visible background wordmark — the same low-key brand watermark treatment
          as the merchant site's own hero, never used as a readable heading. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-2 flex select-none justify-center overflow-hidden sm:top-4"
      >
        <span className="whitespace-nowrap font-[var(--font-watermark)] text-[14vw] uppercase leading-none tracking-[0.04em] text-white/[0.05] sm:text-[12vw] lg:text-[150px]">
          AXIOMONE
        </span>
      </div>

      <div className="relative mx-auto flex max-w-4xl shrink-0 flex-col items-center px-4 text-center">
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-azure-light/30 bg-azure/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="font-kicker text-[9px] uppercase tracking-[0.24em] text-azure-light sm:text-[10.5px]">
              The hosted payment page for verified businesses
            </span>
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-4 text-balance font-heading text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.01em] text-ivory sm:text-[2.6rem] lg:text-[3.2rem] xl:text-[3.6rem]">
            Know who you&rsquo;re paying.
            <br />
            Pay in seconds.
          </h1>
        </Reveal>

        <div className="mt-4 h-px w-8 bg-azure" />

        <Reveal delay={160}>
          <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-slate-300/90 sm:text-[15px]">
            Every checkout names the business, the order and the amount before you pay. No account, no extra steps.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {TRUST_PILLS.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-white via-azure-light to-azure shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
              {badge}
            </span>
          ))}
        </Reveal>

        <Reveal delay={280} className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <HeroButton href="#how-it-works">How it works</HeroButton>
          <HeroButton href="#businesses" variant="secondary">
            Accept payments
          </HeroButton>
        </Reveal>
      </div>

      <Reveal delay={160} className="relative mt-5 flex min-h-[420px] w-full flex-1 px-3 sm:mt-6 sm:px-6 md:min-h-0 md:px-10">
        <div className="relative isolate flex-1 overflow-hidden rounded-[6px] border border-white/10 bg-panel shadow-[0_24px_64px_rgba(0,0,0,0.45)] md:rounded-[8px]">
          <HeroBackdrop />
          <div
            aria-hidden
            className="pointer-events-none absolute left-[30%] top-1/2 hidden origin-center -translate-y-[52%] scale-[0.78] lg:block xl:left-[33%] xl:scale-90"
          >
            <CardFan />
          </div>

          <div className="absolute inset-0 flex items-stretch justify-center gap-8 px-5 pb-12 pt-4 sm:px-9 md:justify-between md:px-14 md:pb-14">
            <div className="hidden max-w-sm self-center text-left text-white md:block">
              <p className="font-heading text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.01em] text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] lg:text-[2.9rem] xl:text-[3.3rem]">
                Verified.
                <br />
                Secure.
              </p>
              <p className="mt-4 max-w-[17rem] text-[13px] font-medium leading-relaxed text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                Card details go straight to Stripe in a secure frame. They never pass through the shop or this page.
              </p>
            </div>

            <FitPanel className="flex-1 justify-center md:justify-end md:pr-4 lg:pr-12">
              <CheckoutPanel />
            </FitPanel>
          </div>

            {/* Docked marquee pill with scooped ears, matching the section below (bg-panel). */}
            <div className="absolute -bottom-[3px] left-1/2 z-20 flex -translate-x-1/2 items-end">
              <svg
                className="-mr-px h-9 w-8 shrink-0 text-panel sm:h-12 sm:w-11 md:h-14 md:w-14"
                viewBox="0 0 58 58"
                preserveAspectRatio="none"
                fill="currentColor"
                aria-hidden
              >
                <path d="M 0 58 L 2 58 C 29 58, 29 0, 56 0 L 58 0 L 58 58 Z" />
              </svg>
              <div className="marquee-pause relative flex h-9 w-[250px] max-w-[calc(100vw-90px)] items-center overflow-hidden bg-panel sm:h-12 sm:w-[520px] md:h-14 md:w-[760px]">
                <div aria-hidden className="absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-panel to-transparent sm:w-10" />
                <div aria-hidden className="absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-panel to-transparent sm:w-10" />
                <div className="marquee-left flex w-max items-center" style={{ ['--marquee-speed' as string]: '26s' }}>
                  <DockSet />
                  <DockSet hidden />
                </div>
              </div>
              <svg
                className="-ml-px h-9 w-8 shrink-0 -scale-x-100 text-panel sm:h-12 sm:w-11 md:h-14 md:w-14"
                viewBox="0 0 58 58"
                preserveAspectRatio="none"
                fill="currentColor"
                aria-hidden
              >
                <path d="M 0 58 L 2 58 C 29 58, 29 0, 56 0 L 58 0 L 58 58 Z" />
              </svg>
            </div>
        </div>
      </Reveal>
    </section>
  );
}

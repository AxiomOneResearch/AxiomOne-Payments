import { ShieldCheck } from 'lucide-react';
import { ShieldArt } from './art';
import { Reveal } from './reveal';
import { DisplayHeading, Eyebrow } from './section-heading';
import { SECURITY_POINTS } from '@/lib/site';

export function Security() {
  return (
    <section id="security" className="w-full bg-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 md:px-10 lg:px-12">
        <Reveal className="mb-12 max-w-4xl sm:mb-16">
          <Eyebrow dark>Security</Eyebrow>
          <DisplayHeading className="mt-5 text-ivory">
            Your card number never touches our servers.
          </DisplayHeading>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[8px] border border-white/10 bg-panel lg:sticky lg:top-28">
              <ShieldArt />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 font-kicker text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-sm sm:left-6 sm:top-6">
                <ShieldCheck className="h-4 w-4 text-azure-light" strokeWidth={2.2} />
                Handled by Stripe
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-[6px] border border-white/20 bg-black/35 p-5 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <p className="font-heading text-[1.15rem] font-semibold leading-tight tracking-[-0.005em] sm:text-[1.4rem]">
                  A payment page should be dull in the best way.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                  It does a small number of things, in the safest place to do them.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="border-b border-white/10">
            {SECURITY_POINTS.map((point, i) => (
              <Reveal
                key={point.title}
                delay={i * 80}
                className="group border-t border-white/10 py-8 transition-colors hover:bg-white/[0.03] sm:px-4 sm:py-10 lg:px-6"
              >
                <div className="flex gap-5 sm:gap-8">
                  <span className="tnum font-heading text-[1.3rem] leading-none tracking-tight text-bronze-light sm:text-[1.7rem]">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <div className="min-w-0">
                    <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-kicker text-[9.5px] uppercase tracking-[0.16em] text-ivory/70">
                      {point.tag}
                    </span>
                    <h3 className="mt-4 font-heading text-[1.1rem] font-semibold leading-tight tracking-[-0.005em] text-ivory sm:text-[1.4rem]">
                      {point.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[14.5px] leading-[1.75] text-slate-300/80">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

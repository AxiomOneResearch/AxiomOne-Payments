import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './reveal';
import { DisplayHeading, Eyebrow } from './section-heading';
import { BUSINESS_POINTS, SITE } from '@/lib/site';

export function ForBusinesses() {
  return (
    <section id="businesses" className="w-full bg-panel py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 items-start gap-14 px-4 sm:px-6 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-12">
        <Reveal className="min-w-0">
          <Eyebrow dark>For businesses</Eyebrow>
          <DisplayHeading className="mt-5 text-ivory">Accept payments under your own name.</DisplayHeading>
          <p className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-slate-300/80">
            Axiomone Payments gives your shop a fast, verified hosted checkout without you building one. You stay
            the seller of record: customers see your name, and the money settles straight to your Stripe account.
          </p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {BUSINESS_POINTS.map((point, i) => (
              <li key={point.title} className="flex gap-5 py-6 sm:gap-8">
                <span className="tnum font-heading text-[1.2rem] leading-none tracking-tight text-bronze-light sm:text-[1.5rem]">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <div>
                  <h3 className="font-heading text-[1rem] font-semibold tracking-[-0.005em] text-ivory sm:text-[1.15rem]">{point.title}</h3>
                  <p className="mt-2 max-w-lg text-[14.5px] leading-[1.75] text-slate-300/80">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-slate-300/60">
            Every business is reviewed before going live. We only work with lawful businesses that meet
            Stripe&rsquo;s terms, and some categories can&rsquo;t be accepted.
          </p>

          <a
            href={`mailto:${SITE.businessEmail}?subject=Becoming%20a%20merchant`}
            className="group mt-8 inline-flex items-center gap-3.5 font-sans text-base font-semibold text-ivory hover:text-bronze-light sm:text-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bronze text-ink shadow-sm transition-transform duration-300 group-hover:scale-110">
              <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.4} />
            </span>
            Become a merchant
          </a>
        </Reveal>

        <Reveal delay={120} className="min-w-0 lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[8px] border border-white/10 bg-ink text-ivory shadow-[0_40px_80px_-40px_rgba(6,11,24,0.8)]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-bronze" />
                <span className="h-2.5 w-2.5 rounded-full bg-steel-light" />
                <span className="h-2.5 w-2.5 rounded-full bg-azure" />
              </div>
              <span className="font-kicker text-[9px] uppercase tracking-[0.2em] text-ivory/45">Create a payment</span>
            </div>

            <pre className="overflow-x-auto px-6 py-6 font-mono text-[12.5px] leading-[1.9] text-ivory/80 sm:text-[13px]">
              <code>
                <span className="text-azure-light">POST</span> /api/payments/create{'\n'}
                <span className="text-azure-light">Authorization:</span> Bearer &lt;merchant secret&gt;{'\n\n'}
                {'{'}{'\n'}
                {'  '}<span className="text-bronze-light">&quot;orderId&quot;</span>: <span className="text-bronze-light">&quot;20481&quot;</span>,{'\n'}
                {'  '}<span className="text-bronze-light">&quot;amount&quot;</span>: <span className="text-bronze-light">151.95</span>,{'\n'}
                {'  '}<span className="text-bronze-light">&quot;currency&quot;</span>: <span className="text-bronze-light">&quot;usd&quot;</span>,{'\n'}
                {'  '}<span className="text-bronze-light">&quot;returnUrl&quot;</span>: <span className="text-bronze-light">&quot;https://yourshop.com/orders/20481&quot;</span>{'\n'}
                {'}'}
              </code>
            </pre>

            <div className="border-t border-white/10 px-6 py-5 text-[12.5px] leading-relaxed text-ivory/60">
              <p>
                <span className="font-sans font-semibold text-ivory">1.</span> Create the payment and get back a
                reference.
              </p>
              <p className="mt-1.5">
                <span className="font-sans font-semibold text-ivory">2.</span> Send the customer to{' '}
                <span className="font-mono text-ivory/80">/pay?pi=…</span>
              </p>
              <p className="mt-1.5">
                <span className="font-sans font-semibold text-ivory">3.</span> Verify the result server to server.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

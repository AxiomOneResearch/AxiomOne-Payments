import { Reveal } from './reveal';
import { DisplayHeading, Eyebrow } from './section-heading';
import { TROUBLESHOOTING } from '@/lib/site';

export function Help() {
  return (
    <section id="help" className="w-full bg-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 md:px-10 lg:px-12">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Eyebrow dark>Help</Eyebrow>
            <DisplayHeading className="mt-5 text-ivory">When something doesn&rsquo;t go to plan.</DisplayHeading>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-slate-300/80">
            The four things people ask about most, answered straight. For anything else, the business you paid
            and our support team are both a message away.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10 sm:grid-cols-2">
          {TROUBLESHOOTING.map((item, i) => (
            <Reveal
              key={item.problem}
              delay={i * 70}
              className="group bg-panel p-7 transition-colors duration-300 hover:bg-panel-soft sm:p-10 lg:p-12"
            >
              <span className="tnum font-kicker text-[12px] tracking-[0.16em] text-bronze-light">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 font-heading text-[1.15rem] font-semibold leading-tight tracking-[-0.005em] text-ivory sm:text-[1.4rem]">
                {item.problem}
              </h3>
              <p className="mt-4 max-w-md text-[14.5px] leading-[1.75] text-slate-300/80">{item.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { site } from '@/content/site';
import { Reveal } from './Reveal';

export function PressSection() {
  return (
    <section id="prensa" aria-label="In the press" className="scroll-mt-24 bg-[#efe9df] px-6 py-20 text-[#1b1511] md:px-14 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-8">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr] md:items-end">
          <div className="grid gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a5f1c]">{site.press.eyebrow}</p>
            <h2 className="text-balance font-titular text-[clamp(2rem,4.4vw,3.4rem)] font-light italic leading-[1.05]">
              {site.press.title}
            </h2>
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.press.items.map((item, i) => (
            <li key={item.outlet}>
              <Reveal delay={i * 90} className="h-full">
                <a
                  className="group flex h-full flex-col gap-5 rounded-xl border border-[#1b1511]/10 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(40,25,10,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-26px_rgba(40,25,10,0.55)]"
                  href={item.href}
                  rel="noopener"
                  target="_blank"
                >
                  <img
                    alt={item.name}
                    className="h-[22px] w-auto self-start"
                    loading="lazy"
                    src={`/media/press/${item.outlet}-ink.png`}
                  />
                  <span className="flex-1 text-balance font-titular text-[19px] italic leading-snug text-[#1b1511] md:text-xl">
                    «{item.quote}»
                  </span>
                  <span className="text-[12px] font-bold text-[#9a5f1c]">
                    {site.press.read}{' '}
                    <span className="inline-block transition-transform group-hover:translate-x-1">↗</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

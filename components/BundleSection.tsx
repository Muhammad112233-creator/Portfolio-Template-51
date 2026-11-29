'use client';

import { useRef } from 'react';
import { site } from '@/content/site';
import { useCart, useInViewProgress } from './providers';
import { CdDisc } from './CdDisc';

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function BundleSection() {
  const ref = useRef<HTMLElement>(null);
  const p = useInViewProgress(ref);
  const { add } = useCart();

  const k = clamp((p - 0.12) / 0.5);
  const coverA = { transform: `translate(${-34 * k}%, ${6 * k}%) rotate(${-14 * k}deg)` };
  const coverB = { transform: `translate(${34 * k}%, ${-4 * k}%) rotate(${12 * k}deg)` };
  const badge = {
    opacity: k,
    transform: `scale(${0.5 + 0.5 * k}) rotate(${10 - 4 * k}deg)`,
  };

  return (
    <section
      id="pack"
      ref={ref}
      className="relative scroll-mt-20 overflow-x-clip px-6 py-24 md:px-14 md:py-32"
      style={{ background: 'linear-gradient(#1c1116, rgb(var(--sala)) 70%)' }}
    >
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-hilo/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[38rem]">
          <div className="absolute left-1/2 top-1/2 z-10 w-[58%] -translate-x-1/2 -translate-y-1/2">
            <div className="transition-transform duration-[1.4s] ease-suave" style={coverA}>
              <CdDisc
                src={`${site.albums[1].cover}-700.webp`}
                spin
                className="absolute -right-[22%] top-[4%] w-[98%] opacity-90 transition-opacity duration-700"
                style={{ opacity: k > 0.5 ? 1 : 0 }}
              />
              <picture>
                <source srcSet={`${site.albums[1].cover}-700.webp`} type="image/webp" />
                <img
                  alt={`The album “${site.albums[1].title}”`}
                  className="relative block aspect-square w-full object-cover shadow-[0_40px_80px_-25px_rgba(0,0,0,0.9)]"
                  loading="lazy"
                  src={`${site.albums[1].cover}-700.webp`}
                />
              </picture>
            </div>
          </div>

          <div className="absolute left-1/2 top-1/2 z-20 w-[58%] -translate-x-1/2 -translate-y-1/2">
            <div className="transition-transform duration-[1.4s] ease-suave" style={coverB}>
              <CdDisc
                src={`${site.albums[0].cover}-700.webp`}
                spin
                className="absolute -right-[22%] top-[4%] w-[98%] opacity-90 transition-opacity duration-700"
                style={{ opacity: k > 0.5 ? 1 : 0 }}
              />
              <picture>
                <source srcSet={`${site.albums[0].cover}-700.webp`} type="image/webp" />
                <img
                  alt={`The album “${site.albums[0].title}”`}
                  className="relative block aspect-square w-full object-cover shadow-[0_40px_80px_-25px_rgba(0,0,0,0.9)]"
                  loading="lazy"
                  src={`${site.albums[0].cover}-700.webp`}
                />
              </picture>
            </div>
          </div>

          <span
            className="absolute right-[4%] top-[2%] z-30 grid h-24 w-24 place-items-center rounded-full bg-hilo text-center text-sala shadow-xl transition-all duration-700 md:h-28 md:w-28"
            style={badge}
          >
            <span className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em]">Save</span>
              <span className="block font-titular text-3xl font-light md:text-4xl">€{site.bundle.save}</span>
            </span>
          </span>
        </div>

        <div className="grid gap-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.bundle.eyebrow}</p>
          <h2 className="font-titular text-[clamp(2.6rem,6vw,5.2rem)] font-light italic leading-[0.98] tracking-tightest">
            {site.bundle.title}
          </h2>
          <p className="max-w-[32rem] text-lg leading-relaxed text-hueso/75">{site.bundle.body}</p>

          <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <span className="font-titular text-6xl font-light md:text-7xl">€{site.bundle.price}</span>
            <span className="pb-2 text-xl text-hueso/45 line-through decoration-hilo/80">€{site.bundle.was}</span>
            <span className="mb-2 rounded-full border border-hilo/60 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-hilo">
              Save €{site.bundle.save}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              className="bg-hilo !px-8 !py-4 text-sm font-bold text-sala transition-transform hover:-translate-y-0.5"
              type="button"
              onClick={() => add('bundle')}
            >
              {site.bundle.cta}
            </button>
            <span className="text-sm text-hueso/55">{site.bundle.note}</span>
          </div>

          <p className="text-xs text-hueso/45">{site.bundle.fine}</p>
        </div>
      </div>
    </section>
  );
}

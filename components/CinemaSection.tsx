'use client';

import { site } from '@/content/site';
import { useCart } from './providers';
import { CdDisc } from './CdDisc';

export function CinemaSection() {
  const { add } = useCart();

  return (
    <section
      id="cine"
      aria-label={`In cinemas: “A derradeira marea”`}
      className="relative scroll-mt-24 overflow-clip border-t border-hueso/10 px-6 pb-14 pt-20 md:px-14 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(230,160,72,0.16),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] rounded-full bg-hilo/15 blur-[90px]" />
          <picture>
            <source srcSet="/media/poster-700.webp 700w, /media/poster-1200.webp 1200w" type="image/webp" />
            <img
              alt="Poster for “A derradeira marea”, by Xurxo Pena, with the theme “Noite de garda” by Nuria Aldán"
              className="absolute left-0 top-0 w-[64%] -rotate-[5deg] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.95)] ring-1 ring-white/10"
              loading="lazy"
              src="/media/poster-700.webp"
            />
          </picture>
          <div className="absolute bottom-[3%] right-[4%] aspect-square w-[56%]">
            <CdDisc
              src={`${site.albums[0].cover}-700.webp`}
              spin
              className="absolute right-[-20%] top-[4%] w-[92%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
            />
            <img
              alt={`Cover of the album “${site.albums[0].title}”, featuring “Noite de garda”, the theme from “A derradeira marea”`}
              className="relative w-full shadow-[0_40px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/10"
              loading="lazy"
              src={`${site.albums[0].cover}-700.webp`}
            />
          </div>
        </div>

        <div className="grid gap-6">
          <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hilo opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-hilo" />
            </span>
            {site.cinema.eyebrow}
          </p>
          <h2 className="font-titular text-[clamp(2.6rem,5.5vw,4.6rem)] font-light italic leading-[1]">{site.cinema.title}</h2>
          <p className="max-w-[34rem] text-lg leading-relaxed text-hueso/75">{site.cinema.body}</p>

          <div className="botones-par flex flex-wrap items-center gap-4">
            <button
              className="bg-hilo px-6 py-3.5 text-sm font-bold text-sala transition-transform hover:-translate-y-0.5 md:px-7 md:py-4"
              type="button"
              onClick={() => add('caderno')}
            >
              {site.hero.buy}
            </button>
            <a
              className="border border-hueso/40 px-6 py-3.5 text-sm font-bold text-hueso transition-colors hover:bg-hueso hover:text-sala md:px-7 md:py-4"
              href={site.links.film}
            >
              {site.cinema.cta}
            </a>
          </div>

          <div className="mt-2 grid justify-items-center gap-3 border-t border-hueso/10 pt-5 text-center sm:flex sm:flex-wrap sm:items-center sm:justify-start sm:gap-x-8 sm:gap-y-3 sm:text-left">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-hueso/45">{site.cinema.pressLabel}</span>
            <span className="flex items-center justify-center gap-5 sm:justify-start sm:gap-6">
              <span className="flex items-center gap-5 sm:gap-6">
                <a className="flex h-8 items-center opacity-70 transition-opacity hover:opacity-100" href={site.press.items[0].href} rel="noopener" target="_blank">
                  <img alt={site.press.items[0].name} className="block h-[20px] w-auto sm:h-[24px]" loading="lazy" src="/media/press/correo-bone.png" />
                </a>
              </span>
              <span className="flex items-center gap-5 sm:gap-6">
                <span aria-hidden="true" className="h-6 w-px bg-hueso/20" />
                <a className="flex h-8 items-center opacity-70 transition-opacity hover:opacity-100" href={site.press.items[1].href} rel="noopener" target="_blank">
                  <img alt={site.press.items[1].name} className="block h-[14px] w-auto sm:h-[17px]" loading="lazy" src="/media/press/diario-bone.png" />
                </a>
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

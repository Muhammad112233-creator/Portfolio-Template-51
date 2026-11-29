'use client';

import { useRef } from 'react';
import { site } from '@/content/site';
import { useScrollProgress } from './providers';

const slides = [
  {
    name: 'piano-stage',
    alt: 'Nuria Aldán at the grand piano on a dark stage, before the concert',
    mobile: '50% 50%',
    pos: '50% 50%',
  },
  {
    name: 'piano-hands',
    alt: 'Her hands on the keyboard, in the middle of a phrase',
    mobile: '70% 50%',
    pos: '50% 50%',
  },
  {
    name: 'piano-profile',
    alt: 'Nuria Aldán playing, in profile, lit by a single lamp',
    mobile: '60% 50%',
    pos: '58% 42%',
  },
  {
    name: 'piano-face',
    alt: 'Nuria Aldán, concentrated, at the piano',
    mobile: '24% 50%',
    pos: '50% 34%',
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function FilmSection() {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref);
  const f = p * (slides.length - 1);
  const base = Math.min(slides.length - 1, Math.floor(f));
  const frac = f - base;
  const idx = Math.min(slides.length - 1, Math.round(f));

  return (
    <section ref={ref} id="conciertos" aria-label="Film composer" className="relative h-[420vh] scroll-mt-0 bg-black">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {slides.map((s, i) => {
          // the current photograph stays solid; the next one dissolves over it
          const opacity = i < base ? 0 : i === base ? 1 : i === base + 1 ? clamp(frac) : 0;
          const scale = 1.04 + p * 0.06;
          return (
            <div
              key={s.name}
              className="absolute left-1/2 top-[7rem] aspect-square w-[min(100vw,calc(100svh-30rem))] -translate-x-1/2 overflow-hidden [@media(max-height:720px)]:w-[min(100vw,calc(100svh-25rem))] lg:inset-0 lg:aspect-auto lg:w-auto lg:translate-x-0"
              style={{ opacity, zIndex: i }}
            >
              <picture>
                <source
                  sizes="100vw"
                  srcSet={`/media/photo/${s.name}-960.webp 960w, /media/photo/${s.name}-1600.webp 1600w, /media/photo/${s.name}-2000.webp 2000w`}
                  type="image/webp"
                />
                <img
                  alt={s.alt}
                  className="h-full w-full object-cover [object-position:var(--movil)] lg:[object-position:var(--pos)]"
                  loading="lazy"
                  sizes="100vw"
                  src={`/media/photo/${s.name}-1600.webp`}
                  style={
                    {
                      '--movil': s.mobile,
                      '--pos': s.pos,
                      transform: `scale(${scale})`,
                      transition: 'transform 240ms linear',
                    } as React.CSSProperties
                  }
                />
              </picture>
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-t from-black/85 via-black/25 to-black/30 lg:block" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[7rem] z-10 aspect-square w-[min(100vw,calc(100svh-30rem))] -translate-x-1/2 bg-gradient-to-b from-black/30 via-transparent to-black lg:hidden"
        />

        <p className="absolute left-6 top-[5.25rem] z-20 text-[11px] font-bold uppercase tracking-[0.22em] text-hilo md:left-14 lg:top-32">
          {site.film.eyebrow}
        </p>

        <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1400px] px-6 pb-24 md:px-14">
          <div className="relative min-h-[9rem] md:min-h-[13rem]">
            {site.film.lines.map((line, i) => {
              const active = idx === i;
              return (
                <p
                  key={line}
                  aria-hidden={!active}
                  className="absolute bottom-0 left-0 max-w-[22ch] font-titular text-[clamp(1.7rem,4.6vw,4.2rem)] font-light italic leading-[1.06] text-hueso transition-all duration-700"
                  style={{
                    opacity: active ? 1 : 0,
                    transform: active ? 'translateY(0)' : 'translateY(24px)',
                    pointerEvents: active ? 'auto' : 'none',
                  }}
                >
                  {line}
                </p>
              );
            })}
          </div>

          <div className="botones-par mt-6 flex flex-wrap items-center gap-3">
            <a
              className="bg-hilo px-6 py-3.5 text-sm font-bold text-sala transition-transform hover:-translate-y-0.5"
              href={site.links.letter}
            >
              {site.film.cta}
            </a>
            <a
              className="border border-hueso/40 px-6 py-3.5 text-sm font-bold text-hueso transition-colors hover:border-hueso hover:bg-hueso/10 [@media(max-height:720px)]:hidden lg:[@media(max-height:720px)]:inline-block"
              href="#cine"
            >
              {site.film.secondary}
            </a>
          </div>

          <div aria-hidden="true" className="mt-5 flex gap-2 md:mt-8 [@media(max-height:720px)]:hidden lg:[@media(max-height:720px)]:flex">
            {slides.map((s, i) => (
              <span key={s.name} className="h-[2px] w-10 overflow-hidden bg-hueso/20">
                <span
                  className="block h-full bg-hilo"
                  style={{ width: `${clamp(f - i + 1) * 100}%`, transition: 'width 200ms linear' }}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

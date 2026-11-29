'use client';

import { site } from '@/content/site';

const images = [
  {
    srcSet: '/media/photo/piano-hands-960.webp 960w, /media/photo/piano-hands-1600.webp 1600w, /media/photo/piano-hands-2000.webp 2000w',
    src: '/media/photo/piano-hands-1600.webp',
    alt: 'Nuria Aldán’s hands on the piano',
    pos: '50% 50%',
  },
  {
    srcSet: '/media/photo/cd-wood-900.webp 900w, /media/photo/cd-wood-1400.webp 1400w',
    src: '/media/photo/cd-wood-900.webp',
    alt: 'A CD and a handwritten note on a dark oak table',
    pos: '42% 50%',
  },
  {
    srcSet: '/media/photo/concert-960.webp 960w, /media/photo/concert-1600.webp 1600w, /media/photo/concert-2000.webp 2000w',
    src: '/media/photo/concert-1600.webp',
    alt: 'A concert in a stone church in Galicia, the audience in the dark',
    pos: '50% 45%',
  },
];

export function ThreeWays() {
  return (
    <section aria-labelledby="tres-formas" className="border-t border-hueso/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.ways.eyebrow}</p>
        <h2 id="tres-formas" className="mt-3 font-titular text-[clamp(1.9rem,3.6vw,3rem)] font-light italic leading-[1.05]">
          {site.ways.title}
        </h2>
      </div>

      <ul className="no-bar mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:mx-auto md:grid md:max-w-[1400px] md:grid-cols-3 md:gap-5 md:overflow-visible md:px-14">
        {site.ways.cards.map((card, i) => (
          <li key={card.kicker} className="w-[78%] shrink-0 snap-start md:w-auto">
            <a className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-black" href={card.href}>
              <picture>
                <source
                  sizes="(min-width: 768px) 32vw, 78vw"
                  srcSet={images[i].srcSet}
                  type="image/webp"
                />
                <img
                  alt={images[i].alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  decoding="async"
                  loading="lazy"
                  sizes="(min-width: 768px) 32vw, 78vw"
                  src={images[i].src}
                  style={{ objectPosition: images[i].pos }}
                />
              </picture>
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 grid gap-2 p-6 md:p-7">
                <span className="font-titular text-[clamp(2.2rem,3.4vw,3rem)] font-light italic leading-none text-hueso">
                  {card.kicker}
                </span>
                <span className="max-w-[26ch] text-[14px] leading-snug text-hueso/75">{card.text}</span>
                <span
                  aria-hidden="true"
                  className="mt-2 grid h-10 w-10 place-items-center rounded-full border border-hueso/40 text-hueso transition-all duration-500 group-hover:border-hilo group-hover:bg-hilo group-hover:text-sala"
                >
                  →
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

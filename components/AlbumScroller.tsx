'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { useAudio, useCart, useScrollProgress } from './providers';
import { Pause, Play } from './icons';
import { CdDisc } from './CdDisc';

type Album = (typeof site.albums)[number];

export function AlbumScroller({ album, last = false }: { album: Album; last?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref);
  const { add } = useCart();
  const { toggle, playing, isPlaying } = useAudio();

  const albumId = album.id as keyof typeof site.tracks;
  const active = playing?.album === albumId && isPlaying;

  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const textIn = wide ? Math.min(1, Math.max(0, (p - 0.12) / 0.42)) : 1;
  const discTurn = p * 540;
  const coverShift = (1 - Math.min(1, p / 0.55)) * -12;

  const reveal = (delay: number): React.CSSProperties => ({
    opacity: Math.min(1, Math.max(0, (textIn - delay) / 0.4)),
    transform: `translateY(${(1 - Math.min(1, Math.max(0, (textIn - delay) / 0.4))) * 28}px)`,
    transition: 'opacity 300ms linear, transform 300ms linear',
  });

  return (
    <section
      ref={ref}
      className={`relative md:h-[230vh] ${album.id === 'auga' ? 'mundo-auga' : ''}`}
      style={{
        ['--acento' as string]: album.accent,
        background: last ? 'linear-gradient(#18110b 0, #1c1116 60vh)' : '#18110b',
      }}
    >
      <div className="relative flex items-center overflow-hidden py-16 md:sticky md:top-0 md:h-[100svh] md:py-0">
        <div
          className="pointer-events-none absolute right-[-10%] top-1/2 h-[90vmin] w-[90vmin] -translate-y-1/2 rounded-full blur-[110px] transition-opacity duration-700"
          style={{ background: `rgba(${album.accent}, 0.16)`, opacity: 0.4 + p * 0.6 }}
        />
        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-8 px-6 pt-16 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-14 md:pt-0">
          <div className="relative order-first mx-auto aspect-square w-[min(56vw,30vh)] md:order-last md:mr-[12vw] md:w-[min(30vw,54vh)]">
            <div className="absolute left-[6%] top-1/2 aspect-square w-[152%] -translate-y-1/2 opacity-85 drop-shadow-2xl md:left-[4%] md:w-[150%]">
              <CdDisc
                src={`${album.cover}-700.webp`}
                className="h-full w-full"
                style={{ transform: `rotate(${discTurn}deg)`, filter: 'brightness(0.92)' }}
              />
            </div>
            <img
              alt={`Cover of the album “${album.title}”`}
              className="relative h-full w-full object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
              loading="lazy"
              sizes="(min-width: 768px) 30vw, 48vw"
              src={`${album.cover}-1200.webp`}
              srcSet={`${album.cover}-700.webp 700w, ${album.cover}-1200.webp 1200w`}
              style={{ transform: `translateX(${coverShift}%)` }}
            />
          </div>

          <div className="grid gap-4 md:gap-6">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ ...reveal(0), color: `rgb(${album.accent})` }}
            >
              {album.eyebrow}
            </p>
            <h3
              className="font-titular text-[clamp(2.6rem,7vw,6rem)] font-light italic leading-[0.95] tracking-tightest"
              style={reveal(0.06)}
            >
              {album.title}
            </h3>
            <p className="max-w-[34rem] text-[15px] leading-relaxed text-hueso/75 md:text-lg" style={reveal(0.12)}>
              {album.description}
            </p>
            <ul className="hidden gap-1.5 text-sm text-hueso/80 sm:grid" style={reveal(0.18)}>
              {album.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span style={{ color: `rgb(${album.accent})` }}>✦</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3 md:gap-4" style={reveal(0.24)}>
              <span className="font-titular text-4xl font-light md:text-5xl">€{album.price}</span>
              <button
                className="bg-hilo px-6 py-3.5 text-sm font-bold text-sala transition-transform hover:-translate-y-0.5 md:px-7 md:py-4"
                style={{ background: `rgb(${album.accent})` }}
                type="button"
                onClick={() => add(album.id as 'caderno' | 'auga')}
              >
                {album.buy}
              </button>
              <a
                className="px-1 py-3 text-sm font-bold text-hueso/70 underline-offset-4 hover:text-hueso hover:underline"
                href={site.links.listen}
              >
                {album.see}
              </a>
              <button
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-hueso/80 hover:text-hueso"
                type="button"
                onClick={() => toggle(albumId, 0)}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-hueso/40">
                  {active ? <Pause className="h-3 w-3" /> : <Play className="ml-0.5 h-3 w-3" />}
                </span>
                Listen
              </button>
            </div>
            <a
              className="group -mt-1 inline-flex w-fit items-center gap-2 text-sm text-hueso/75 hover:text-hueso"
              href={site.links.bundle}
              style={reveal(0.3)}
            >
              or <strong className="font-bold text-hueso">{album.bundleLine}</strong>
              <span className="rounded-full px-2 py-0.5 text-[11px] font-bold text-sala" style={{ background: `rgb(${album.accent})` }}>
                save €{site.bundle.save}
              </span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

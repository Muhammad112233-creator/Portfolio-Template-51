'use client';

import { site } from '@/content/site';
import { useAudio, useCart } from './providers';
import { Pause, PlatformIcon, Play } from './icons';
import { PianoCanvas } from './PianoCanvas';
import { CdDisc } from './CdDisc';

const platforms = [
  { key: 'spotify', label: 'Spotify', color: '#1ED760' },
  { key: 'apple', label: 'Apple Music', color: '#FA243C' },
  { key: 'youtube', label: 'YouTube Music', color: '#FF0000' },
  { key: 'amazon', label: 'Amazon Music', color: '#37D1DA' },
  { key: 'deezer', label: 'Deezer', color: '#A238FF' },
  { key: 'tidal', label: 'Tidal', color: '#EDE7DE' },
] as const;

export function Hero() {
  const { add } = useCart();
  const { toggle, playing, isPlaying } = useAudio();

  const heroTrack = site.hero.themeChips[0].id;
  const heroIndex = site.tracks.caderno.findIndex((t) => `caderno-${t.n}` === heroTrack);

  return (
    <section className="relative flex h-hero flex-col overflow-hidden">
      <div className="absolute inset-0 overflow-hidden bg-sala">
        <picture>
          <source
            srcSet="/media/photo/hero-960.webp 960w, /media/photo/hero-1600.webp 1600w, /media/photo/hero-2000.webp 2000w"
            sizes="100vw"
            type="image/webp"
          />
          <img
            alt={`${site.artist.name} at the grand piano in her studio, above the harbour`}
            className="kenburns absolute inset-0 h-full w-full object-cover [object-position:52%_50%] md:[object-position:66%_50%]"
            fetchPriority="high"
            src="/media/photo/hero-1600.webp"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sala via-sala/55 to-sala/35" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sala via-sala/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-sala/85 via-sala/35 to-transparent lg:block" />

      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col justify-end">
        <div className="texto-sobre-video relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-6 pb-6 pt-28 md:px-14 md:pb-8">
          <p className="entra entra-1 text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.hero.eyebrow}</p>
          <h1 className="escribe mt-4 font-titular text-[clamp(3.4rem,min(12vw,19vh),10.5rem)] font-light italic leading-[0.9] tracking-tightest">
            {site.hero.title}
          </h1>
          <p className="entra entra-2 mt-5 max-w-[36rem] font-titular text-lg leading-snug text-hueso/85 md:text-2xl">
            {site.hero.subtitle}
          </p>

          <div className="entra entra-3 mt-6 grid w-full max-w-[34rem] gap-4">
            <div className="flex items-center gap-4 [@media(max-height:700px)]:hidden">
              <span aria-hidden="true" className="relative h-14 w-14 shrink-0">
                <CdDisc
                  src={`${site.albums[0].cover}-240.webp`}
                  spin
                  className="absolute -right-[38%] top-[4%] w-[92%] drop-shadow-xl"
                />
                <img
                  alt=""
                  className="relative h-full w-full object-cover shadow-xl ring-1 ring-white/15"
                  src={`${site.albums[0].cover}-240.webp`}
                />
              </span>
              <span className="ml-5 grid gap-0.5 leading-tight">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-hilo">{site.hero.cd.label}</span>
                <span className="text-[13px] text-hueso/70">{site.hero.cd.note}</span>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="flex-1 bg-hilo px-6 py-3.5 text-center text-sm font-bold text-sala transition-transform hover:-translate-y-0.5 sm:flex-none md:px-7 md:py-4"
                type="button"
                onClick={() => add('caderno')}
              >
                {site.hero.buy}
              </button>
              <button
                aria-label={`Listen to a minute of “${site.hero.title}”`}
                className={`relative grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                  isPlaying && playing?.album === 'caderno' && playing.index === heroIndex
                    ? 'border-hilo bg-hilo text-sala'
                    : 'border-hueso/50 text-hueso'
                }`}
                type="button"
                onClick={() => toggle('caderno', heroIndex)}
              >
                {isPlaying && playing?.album === 'caderno' && playing.index === heroIndex ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" />
                )}
                {isPlaying && playing?.album === 'caderno' && playing.index === heroIndex ? (
                  <span aria-hidden="true" className="pulso-play absolute inset-0 rounded-full border border-hilo" />
                ) : null}
              </button>
            </div>

            <div aria-label="Choose what the piano plays" className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="group">
              {site.hero.themeChips.map((chip) => {
                const index = site.tracks.caderno.findIndex((t) => `caderno-${t.n}` === chip.id);
                const active = playing?.album === 'caderno' && playing.index === index && isPlaying;
                return (
                  <button
                    key={chip.id}
                    aria-label={`Listen to a minute of “${chip.label}”`}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 font-titular text-[14px] italic backdrop-blur-sm transition-colors duration-300 sm:gap-2 sm:px-3.5 sm:text-[15px] ${
                      active
                        ? 'border-hilo bg-hilo/20 text-hueso'
                        : 'border-hueso/30 bg-sala/30 text-hueso/85 hover:border-hueso/70 hover:text-hueso'
                    }`}
                    type="button"
                    onClick={() => toggle('caderno', index)}
                  >
                    {active ? <Pause className="h-3 w-3 shrink-0" /> : <Play className="h-3 w-3 shrink-0" />}
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <a
            className="entra entra-3 group mt-4 flex w-fit items-center gap-2.5 text-sm text-hueso/75 hover:text-hueso"
            href={site.hero.cinema.href}
          >
            <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hilo opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-hilo" />
            </span>
            <span>
              {site.hero.cinema.label} <em className="font-titular text-base text-hueso">{site.hero.cinema.theme}</em>,{' '}
              {site.hero.cinema.film}
            </span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      <PianoCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-3 px-6 pb-6 pt-5 md:px-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hueso/60">{site.hero.listenInFull}</p>
          <a
            className="hidden text-sm text-hueso/60 underline-offset-4 hover:text-hueso hover:underline sm:inline"
            href={site.links.labelHref}
            rel="noopener"
            target="_blank"
          >
            {site.links.label} →
          </a>
        </div>
        <ul className="no-bar -mx-6 flex snap-x scroll-px-6 gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {platforms.map((p) => (
            <li key={p.key} className="shrink-0 snap-start">
              <a
                aria-label={`Listen to “${site.hero.title}” on ${p.label}`}
                className="group flex items-center gap-2.5 rounded-full border border-hueso/15 bg-black/35 py-2 pl-2.5 pr-4 text-[13px] font-bold text-hueso backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-hueso/40 hover:bg-black/55"
                href={site.platforms.album[p.key as keyof typeof site.platforms.album]}
                rel="noopener"
                target="_blank"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.07]">
                  <PlatformIcon name={p.key} className="h-[18px] w-[18px]" style={{ color: p.color }} />
                </span>
                <span className="whitespace-nowrap">{p.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { site, type AlbumId } from '@/content/site';
import { useAudio } from './providers';
import { Pause, PlatformIcon, Play } from './icons';
import { CdDisc } from './CdDisc';

const barHeights = (seed: number, count = 26) =>
  Array.from({ length: count }, (_, i) => {
    const v = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
    const f = v - Math.floor(v);
    return 12 + Math.round(f * 76);
  });

const platformMeta = [
  { key: 'apple', label: 'Apple Music', color: '#FA243C' },
  { key: 'youtube', label: 'YouTube Music', color: '#FF0000' },
  { key: 'amazon', label: 'Amazon Music', color: '#37D1DA' },
  { key: 'deezer', label: 'Deezer', color: '#A238FF' },
  { key: 'tidal', label: 'Tidal', color: '#EDE7DE' },
] as const;

export function ListenSection() {
  const [album, setAlbum] = useState<AlbumId>('caderno');
  const { toggle, playing, isPlaying, current, elapsed, duration } = useAudio();

  const tracks = site.tracks[album];
  const meta = site.albums.find((a) => a.id === album)!;
  const other: AlbumId = album === 'caderno' ? 'auga' : 'caderno';
  const otherMeta = site.albums.find((a) => a.id === other)!;
  const progress = duration > 0 ? Math.min(1, elapsed / duration) : 0;
  const activeHere = playing?.album === album;
  const nowPlayingTitle = isPlaying && current ? current.track.title : '';
  const coverSrc = isPlaying && current ? site.albums.find((a) => a.id === current.album)!.cover : meta.cover;

  return (
    <section
      id="escuchar"
      aria-label="Listen"
      className="relative isolate scroll-mt-20 overflow-clip border-t border-hueso/10"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-[0.12] blur-3xl transition-opacity duration-[1.6s]"
          loading="lazy"
          src={`${coverSrc}-240.webp`}
        />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-24 md:px-14 md:py-32">
        <div className="grid gap-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.listen.eyebrow}</p>
          <h2 className="max-w-[18ch] font-titular text-[clamp(2.4rem,5vw,4.2rem)] font-light italic leading-[1.02]">
            {site.listen.title}
          </h2>
          <p className="max-w-[36rem] text-lg leading-relaxed text-hueso/75">{site.listen.body}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div className="grid gap-6">
            {/* ------------------------------------------------------- tabs */}
            <div aria-label="Albums" className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="tablist">
              {[
                { id: 'caderno' as AlbumId, title: site.albums[0].title, note: `Album · ${site.albums[0].year} · 16 tracks` },
                { id: 'auga' as AlbumId, title: site.albums[1].title, note: `Album · ${site.albums[1].year} · 12 tracks` },
              ].map((tab) => {
                const active = album === tab.id;
                const albumData = site.albums.find((a) => a.id === tab.id)!;
                return (
                  <button
                    key={tab.id}
                    aria-selected={active}
                    role="tab"
                    className={`flex w-full min-w-0 items-center gap-3 border px-3 py-2.5 text-left backdrop-blur-sm transition-colors ${
                      active ? 'border-hilo/70 bg-hilo/[0.1]' : 'border-hueso/15 bg-sala/40 hover:border-hueso/40'
                    }`}
                    onClick={() => setAlbum(tab.id)}
                  >
                    <img alt="" className="h-10 w-10 object-cover" loading="lazy" src={`${albumData.cover}-240.webp`} />
                    <span className="grid leading-tight">
                      <span className="font-titular text-base italic">{tab.title}</span>
                      <span className="text-[11px] text-hueso/55">{tab.note}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* -------------------------------------------------- tracklist */}
            <ol className="border-t border-hueso/12">
              {tracks.map((t, i) => {
                const isCurrent = playing?.album === album && playing.index === i;
                const active = isCurrent && isPlaying;
                const bars = barHeights(t.n + (album === 'auga' ? 40 : 0));
                return (
                  <li
                    key={t.n}
                    className={`border-b border-hueso/12 transition-colors duration-500 ${isCurrent ? 'bg-hilo/[0.06]' : ''}`}
                  >
                    <div className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-2.5 pr-2 md:grid-cols-[2.5rem_1fr_8rem_auto]">
                      {'preview' in t && t.preview ? (
                        <button
                          aria-label={`${active ? 'Pause' : 'Listen to'} “${t.title}”`}
                          className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
                            active ? 'bg-hilo text-sala' : 'bg-hueso/10 text-hueso hover:bg-hueso hover:text-sala'
                          }`}
                          type="button"
                          onClick={() => toggle(album, i)}
                        >
                          {active ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                        </button>
                      ) : (
                        <span aria-hidden="true" className="grid h-9 w-9 place-items-center text-[12px] tabular-nums text-hueso/35">
                          {t.n}
                        </span>
                      )}

                      <span className="font-titular text-lg leading-tight">
                        {t.title}
                        {'tag' in t && t.tag ? (
                          <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-[0.14em] text-hilo">
                            {t.tag}
                          </span>
                        ) : null}
                      </span>

                      <span aria-hidden="true" className="hidden h-6 cursor-pointer items-center gap-[1.5px] md:flex" style={{ opacity: 'preview' in t && t.preview ? 1 : 0 }}>
                        {bars.map((h, k) => (
                          <span
                            key={k}
                            className={`flex-1 rounded-full transition-colors duration-500 ${
                              isCurrent ? 'bg-hilo' : 'bg-hueso/25'
                            } ${active ? 'eq-bar' : ''}`}
                            style={
                              active
                                ? { height: `${h}%`, animationDelay: `${(k % 9) * 90}ms` }
                                : { height: `${h}%` }
                            }
                          />
                        ))}
                      </span>

                      <span className="flex items-center gap-3 justify-self-end text-[11px] tabular-nums text-hueso/45">
                        <span className="hidden sm:inline">{t.len}</span>
                        <a
                          aria-label={`“${t.title}” on Spotify`}
                          className="hidden items-center gap-1 text-[11px] font-bold text-hueso/55 transition-colors hover:text-hueso md:inline-flex"
                          href={site.platforms.album.spotify}
                          rel="noopener"
                          target="_blank"
                        >
                          Spotify ↗
                        </a>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="text-xs leading-relaxed text-hueso/45">{site.listen.note}</p>

            {/* ------------------------------------------------- platform card */}
            <div className="overflow-hidden border border-hueso/12 bg-hueso/[0.025]">
              <a
                aria-label={`Listen to “${meta.title}” on Spotify`}
                className="group relative flex items-center gap-4 overflow-hidden p-4 md:p-5"
                href={site.platforms.album.spotify}
                rel="noopener"
                style={{ ['--marca' as string]: '29, 185, 84' }}
                target="_blank"
              >
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(var(--marca),0.22),transparent_60%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <img alt="" className="relative h-14 w-14 shrink-0 object-cover shadow-lg md:h-16 md:w-16" loading="lazy" src={`${meta.cover}-240.webp`} />
                <span className="relative grid flex-1 leading-tight">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-hueso/55">{site.listen.spotifyCta}</span>
                  <span className="mt-1 flex items-center gap-2 text-xl font-bold md:text-2xl">
                    <PlatformIcon name="spotify" className="h-6 w-6" style={{ color: '#1ED760' }} />
                    Spotify
                  </span>
                </span>
                <span className="relative inline-flex items-center gap-2 rounded-full bg-[rgb(29,185,84)] px-5 py-3 text-sm font-bold text-sala transition-transform duration-300 group-hover:scale-105">
                  <Play className="h-3.5 w-3.5" />
                  Listen
                </span>
              </a>

              <ul className="grid gap-px border-t border-hueso/10 bg-hueso/10 sm:grid-cols-2">
                {platformMeta.map((p) => (
                  <li key={p.key} className="bg-sala sm:[&:last-child:nth-child(odd)]:col-span-2">
                    <a
                      aria-label={`Listen to “${meta.title}” on ${p.label}`}
                      className="group relative flex items-center gap-3 px-4 py-3.5 transition-colors duration-300 md:px-5"
                      href={site.platforms.album[p.key as keyof typeof site.platforms.album]}
                      rel="noopener"
                      target="_blank"
                      style={{ ['--marca' as string]: p.color === '#FA243C' ? '250, 36, 60' : p.color === '#FF0000' ? '255, 0, 0' : p.color === '#37D1DA' ? '37, 209, 218' : p.color === '#A238FF' ? '162, 56, 255' : '237, 231, 222' }}
                    >
                      <span className="pointer-events-none absolute inset-0 bg-[rgba(var(--marca),0.09)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <PlatformIcon name={p.key} className="relative h-5 w-5 shrink-0" style={{ color: p.color }} />
                      <span className="relative flex-1 text-[15px]">{p.label}</span>
                      <span className="relative text-hueso/35 transition-all duration-300 group-hover:translate-x-1 group-hover:text-hueso">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ------------------------------------------------- sticky cover */}
          <div className="relative hidden min-h-[30rem] lg:sticky lg:top-28 lg:block">
            <div className="relative ml-auto w-full max-w-[34rem] py-10 transition-all duration-[1.2s] opacity-100" style={{ perspective: '1400px' }}>
              <div className="relative mr-[14%] will-change-transform" style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-14deg) rotateX(6deg)' }}>
                <CdDisc
                  src={`${coverSrc}-700.webp`}
                  spin
                  className="absolute right-[-22%] top-[4%] w-[92%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
                />
                <div className="relative" style={{ transform: 'translateZ(0)' }}>
                  <picture>
                    <source
                      sizes="(min-width: 1024px) 30rem, 80vw"
                      srcSet={`${coverSrc}-700.webp 700w, ${coverSrc}-1200.webp 1200w`}
                      type="image/webp"
                    />
                    <img
                      alt={`Cover of the album “${meta.title}”`}
                      className="block aspect-square w-full object-cover"
                      loading="lazy"
                      sizes="(min-width: 1024px) 30rem, 80vw"
                      src={`${coverSrc}-1200.webp`}
                    />
                  </picture>
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[3%] bg-gradient-to-r from-black/50 to-transparent" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>
                <div aria-hidden="true" className="absolute -bottom-12 left-[8%] right-[8%] h-10 rounded-[50%] bg-black/70 blur-2xl" style={{ transform: 'translateZ(-60px)' }} />
              </div>
            </div>

            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 grid justify-items-end gap-3 text-right transition-all duration-[1.2s] ${
                nowPlayingTitle ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.listen.nowPlaying}</p>
              <p className="font-titular text-[clamp(3rem,6vw,6rem)] font-light italic leading-[0.95] tracking-tightest">
                {nowPlayingTitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* mobile now-playing bar */}
      <div
        className={`sticky bottom-0 z-10 items-center justify-between gap-3 border-t border-hueso/10 bg-sala/90 px-6 py-3 backdrop-blur lg:hidden ${
          nowPlayingTitle ? 'flex' : 'hidden'
        }`}
      >
        <span className="truncate font-titular text-lg italic">{nowPlayingTitle}</span>
        <span className="shrink-0 text-[11px] tabular-nums text-hueso/50">
          {Math.floor(elapsed / 60)}:{String(Math.floor(elapsed % 60)).padStart(2, '0')}
        </span>
      </div>

      <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-700 ${activeHere ? 'opacity-100' : 'opacity-0'}`}>
        <div className="h-full bg-hilo shadow-[0_0_14px_rgba(204,139,61,0.9)]" style={{ width: `${progress * 100}%` }} />
      </div>
    </section>
  );
}

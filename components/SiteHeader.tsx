'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { useCart } from './providers';
import { Close } from './icons';

const navLink =
  'relative text-[13px] font-bold uppercase tracking-[0.16em] transition-colors text-hueso/60 hover:text-hueso';

export function SiteHeader() {
  const { add } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [menu]);

  return (
    <header
      className={`mundo-calido mundo-musica fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 text-hueso transition-colors duration-500 md:bg-gradient-to-b md:from-black/50 md:to-transparent md:p-0`}
      style={{ marginTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div
        className={`flex h-14 items-center gap-2 rounded-2xl border border-hueso/[0.12] pl-[13px] pr-3.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 md:h-20 md:gap-4 md:rounded-none md:border-0 md:px-14 md:shadow-none lg:px-9 xl:px-14 ${
          scrolled ? 'bg-sala/80 md:bg-sala/70 md:backdrop-blur-md' : 'bg-sala/45 md:bg-transparent'
        }`}
      >
        <a
          aria-label={`${site.artist.name} — back to the website`}
          className="shrink-0"
          href={site.links.home}
          title={`Back to ${site.artist.name}`}
        >
          <span aria-hidden="true" className="logo-mask block h-9 w-[78px] bg-hueso md:h-10 md:w-[92px]" />
        </a>
        <span aria-hidden="true" className="h-6 w-px bg-hueso/25 md:h-7" />
        <a className="font-titular text-lg italic tracking-tight md:text-2xl" href={site.links.home}>
          {site.nav.section}
        </a>

        <nav aria-label="Music" className="ml-auto hidden items-center gap-6 lg:flex xl:gap-8">
          <a
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-hilo/60 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-hilo transition-colors hover:bg-hilo hover:text-sala"
            href={site.links.film}
          >
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
            </span>
            {site.nav.cinema}
          </a>

          <div className="group relative">
            <a className={navLink} href={site.links.albums}>
              {site.nav.albums}
              <span aria-hidden="true" className="ml-1 text-[10px]">
                ▾
              </span>
            </a>
            <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid w-72 gap-1 border border-hueso/12 bg-sala/95 p-2 shadow-2xl backdrop-blur-md">
                {site.albums.map((album) => (
                  <a
                    key={album.id}
                    className="flex items-center gap-3 p-2 transition-colors hover:bg-hueso/[0.06]"
                    href={site.links.albums}
                  >
                    <img alt="" loading="lazy" decoding="async" className="h-12 w-12 object-cover" src={`${album.cover}-240.webp`} />
                    <span className="grid leading-tight">
                      <span className="font-titular text-lg italic">{album.title}</span>
                      <span className="text-[11px] text-hueso/55">
                        {album.eyebrow} · {album.year}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <a className={navLink} href={site.links.listen}>
              {site.nav.listen}
            </a>
          </div>
          <div className="relative">
            <a className={navLink} href={site.links.concerts}>
              {site.nav.concerts}
            </a>
          </div>
          <div className="relative">
            <a className={navLink} href={site.links.film}>
              {site.nav.film}
            </a>
          </div>
          <a
            className="text-[12px] font-bold uppercase tracking-[0.16em] text-hueso/45 transition-colors hover:text-hueso"
            href={site.links.language}
            hrefLang="es"
            title={site.nav.language.title}
          >
            {site.nav.language.code}
          </a>
        </nav>

        <span className="ml-auto lg:ml-4" />

        <button
          className="whitespace-nowrap rounded-full bg-hilo px-3.5 py-2 text-[12px] font-bold text-sala transition-colors hover:bg-hueso md:rounded-none md:px-5 md:py-2.5 md:text-[13px] lg:ml-6"
          type="button"
          onClick={() => add('caderno')}
        >
          {site.nav.buy}
          <span className="hidden sm:inline"> signed</span> · €{site.albums[0].price}
        </button>

        <button
          aria-expanded={menu}
          aria-label={menu ? 'Close menu' : 'Open menu'}
          className="-mr-1 grid h-10 w-9 place-items-center lg:hidden"
          type="button"
          onClick={() => setMenu((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-px w-6 bg-hueso transition-transform duration-300 ${
                menu ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 h-px w-6 bg-hueso transition-transform duration-300 ${
                menu ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </span>
        </button>
      </div>

      {/* ------------------------------------------------------- mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${menu ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!menu}
      >
        <div
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${
            menu ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenu(false)}
        />
        <div
          className={`absolute inset-x-0 top-0 origin-top bg-sala px-6 pb-10 pt-24 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 ease-suave ${
            menu ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.nav.section}</p>
            <button aria-label="Close" className="-mr-2 grid h-10 w-10 place-items-center text-hueso/70" onClick={() => setMenu(false)}>
              <Close />
            </button>
          </div>

          <nav className="mt-6 grid gap-1">
            {[
              { label: site.nav.albums, href: site.links.albums },
              { label: site.nav.listen, href: site.links.listen },
              { label: site.nav.cinema, href: site.links.film },
              { label: site.nav.concerts, href: site.links.concerts },
              { label: 'Write to her', href: site.links.letter },
            ].map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenu(false)}
                className="group flex items-baseline justify-between border-b border-hueso/10 py-3 transition-colors"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="font-titular text-2xl italic text-hueso group-hover:text-hilo">{item.label}</span>
                <span aria-hidden="true" className="text-hueso/40 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-7 flex items-center gap-3">
            <button
              className="flex-1 bg-hilo px-6 py-3.5 text-sm font-bold text-sala"
              type="button"
              onClick={() => {
                setMenu(false);
                add('caderno');
              }}
            >
              {site.hero.buy}
            </button>
            <a
              className="border border-hueso/40 px-5 py-3.5 text-sm font-bold text-hueso"
              href={site.links.language}
              hrefLang="es"
            >
              {site.nav.language.code}
            </a>
          </div>

          <div className="mt-7 flex items-center gap-5 text-[11px] uppercase tracking-[0.18em] text-hueso/45">
            <a className="hover:text-hueso" href={site.platforms.social.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a className="hover:text-hueso" href={site.platforms.social.youtube} target="_blank" rel="noopener">
              YouTube
            </a>
            <a className="hover:text-hueso" href={site.platforms.social.tiktok} target="_blank" rel="noopener">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

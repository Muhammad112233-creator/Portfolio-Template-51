'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { useCart } from './providers';

export function MobileBuyBar() {
  const { add, isOpen } = useCart();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visible = show && !isOpen;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-x-2.5 bottom-2.5 z-40 flex items-center gap-3 rounded-2xl border border-hueso/[0.12] bg-sala/85 p-2 pr-2 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-500 md:hidden ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-[130%] opacity-0'
      }`}
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <img alt="" className="h-11 w-11 rounded-lg object-cover" loading="lazy" src={`${site.albums[0].cover}-240.webp`} />
      <span className="grid min-w-0 flex-1 leading-tight">
        <span className="truncate font-titular text-[15px] italic text-hueso">{site.albums[0].title}</span>
        <span className="truncate text-[11px] text-hueso/55">{site.hero.cd.label}</span>
      </span>
      <button
        className="shrink-0 rounded-xl bg-hilo px-4 py-3 text-[13px] font-bold text-sala"
        type="button"
        onClick={() => add('caderno')}
      >
        {site.nav.buyShort} · €{site.albums[0].price}
      </button>
    </div>
  );
}

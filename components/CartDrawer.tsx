'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';
import { productOf, useCart } from './providers';
import { Close } from './icons';

export function CartDrawer() {
  const { isOpen, close, lines, total, count, setQty, remove } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [isOpen]);

  const order = lines
    .map((l) => {
      const p = productOf(l.key);
      return `· ${l.qty} × ${p.title} (${p.note}) — €${p.price * l.qty}`;
    })
    .join('\n');
  const mailto = `mailto:${site.artist.email}?subject=${encodeURIComponent('Order — signed CDs')}&body=${encodeURIComponent(
    `Hello Nuria,\n\nI'd like to order:\n\n${order}\n\nTotal: €${total}\n\nMy name:\nAddress:\nDedication:\n`,
  )}`;

  return (
    <div aria-hidden={!isOpen} className={`fixed inset-0 z-[70] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />
      <aside
        aria-label="Your order"
        aria-modal="true"
        role="dialog"
        className={`mundo-calido mundo-musica absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col bg-sala text-hueso transition-[transform,box-shadow] duration-500 ease-suave motion-reduce:transition-none ${
          isOpen ? 'translate-x-0 shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.9)]' : 'translate-x-full shadow-none'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <header className="flex items-center justify-between border-b border-hueso/10 px-6 py-5">
          <p className="font-titular text-2xl italic">{site.cart.title}</p>
          <button aria-label="Close" className="-mr-2 grid h-10 w-10 place-items-center text-hueso/70 hover:text-hueso" type="button" onClick={close}>
            <Close />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="grid flex-1 content-center justify-items-center gap-4 px-6 text-center">
            <p className="text-hueso/65">{site.cart.empty}</p>
            <button className="text-sm font-bold text-hilo" type="button" onClick={close}>
              {site.cart.keepListening}
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-hueso/10 overflow-y-auto px-6">
              {lines.map((line) => {
                const p = productOf(line.key);
                return (
                  <li key={line.key} className="flex gap-4 py-5">
                    <img alt="" className="h-16 w-16 shrink-0 object-cover" src={p.cover} />
                    <div className="grid flex-1 content-start gap-1">
                      <p className="font-titular text-lg italic leading-tight">{p.title}</p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-hueso/45">{p.note}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="inline-flex items-center border border-hueso/20">
                          <button
                            aria-label="One less"
                            className="grid h-8 w-8 place-items-center text-hueso/70 hover:text-hueso"
                            type="button"
                            onClick={() => setQty(line.key, line.qty - 1)}
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm tabular-nums">{line.qty}</span>
                          <button
                            aria-label="One more"
                            className="grid h-8 w-8 place-items-center text-hueso/70 hover:text-hueso"
                            type="button"
                            onClick={() => setQty(line.key, line.qty + 1)}
                          >
                            +
                          </button>
                        </div>
                        <button className="text-[11px] uppercase tracking-[0.12em] text-hueso/40 hover:text-hilo" type="button" onClick={() => remove(line.key)}>
                          {site.cart.remove}
                        </button>
                      </div>
                    </div>
                    <span className="font-titular text-lg">€{p.price * line.qty}</span>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-hueso/10 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-hueso/50">{site.cart.subtotal}</span>
                <span className="font-titular text-3xl font-light">€{total}</span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-hueso/40">{site.cart.shipping}</p>
              <a
                className="mt-4 flex items-center justify-center gap-2 bg-hilo px-6 py-4 text-sm font-bold text-sala transition-transform hover:-translate-y-0.5"
                href={mailto}
              >
                {site.cart.checkout}
                <span aria-hidden="true">→</span>
              </a>
              <p className="mt-3 text-center text-[11px] text-hueso/35">
                {count} {count === 1 ? 'item' : 'items'} · {site.artist.place}, {site.artist.region}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

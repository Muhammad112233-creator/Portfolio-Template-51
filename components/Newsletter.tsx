'use client';

import { useState } from 'react';
import { site } from '@/content/site';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);
  const [consent, setConsent] = useState(false);

  return (
    <section id="avisos" className="scroll-mt-24 border-t border-hueso/10 px-5 pb-28 pt-16 md:px-14 md:pb-32 md:pt-20">
      <div className="mx-auto grid max-w-[64rem] items-center gap-7 rounded-2xl bg-[#f7f2ea] px-5 py-9 text-center text-[#1b1511] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/10 sm:px-9 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-12 lg:py-10 lg:text-left">
        <div className="grid gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a5f1c]">{site.newsletter.eyebrow}</p>
          <h2 className="text-balance font-titular text-[clamp(1.7rem,3vw,2.3rem)] font-light italic leading-[1.1]">
            {site.newsletter.title}
          </h2>
          <p className="mx-auto max-w-[28rem] text-balance text-sm text-[#1b1511]/65 lg:mx-0">{site.newsletter.body}</p>
        </div>

        <div className="grid gap-4">
          <form
            className="mx-auto grid w-full max-w-[34rem] gap-4 text-left lg:max-w-none"
            onSubmit={(e) => {
              e.preventDefault();
              setOk(true);
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="aviso-email">
                Your email
              </label>
              <input
                autoComplete="email"
                className="min-w-0 flex-1 rounded-lg border border-[#1b1511]/20 bg-white px-5 py-4 text-[#1b1511] placeholder:text-[#1b1511]/40 focus:border-[#9a5f1c] focus:outline-none"
                id="aviso-email"
                placeholder={site.newsletter.placeholder}
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="rounded-lg bg-[#1b1511] px-7 py-4 text-sm font-bold text-[#f7f2ea] transition-colors hover:bg-[#9a5f1c] disabled:opacity-60"
                type="submit"
                disabled={ok}
              >
                {ok ? 'On the list ✓' : site.newsletter.cta}
              </button>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#1b1511]/65">
              <input
                className="casilla"
                required
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                {site.newsletter.consent} {site.newsletter.more}{' '}
                <a className="underline underline-offset-2 hover:text-[#1b1511]" href={site.links.privacy}>
                  {site.newsletter.privacy}
                </a>
                .
              </span>
            </label>
            <input aria-hidden="true" autoComplete="off" className="absolute left-[-9999px]" name="website" tabIndex={-1} type="text" />
            {ok ? (
              <p className="font-titular text-sm italic text-[#9a5f1c]">{site.newsletter.done}</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

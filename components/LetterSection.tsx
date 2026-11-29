'use client';

import { useMemo, useState } from 'react';
import { site } from '@/content/site';

type State = 'idle' | 'sending' | 'sent';

export function LetterSection() {
  const [state, setState] = useState<State>('idle');
  const [form, setForm] = useState({ name: '', about: 'concierto', place: '', message: '', email: '', phone: '' });
  const [consent, setConsent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const widths = useMemo(
    () => ({
      name: `${Math.min(30, Math.max(14, form.name.length + 4))}ch`,
      place: `${Math.min(34, Math.max(22, form.place.length + 4))}ch`,
      email: `${Math.min(30, Math.max(18, form.email.length + 4))}ch`,
      phone: `${Math.min(20, Math.max(12, form.phone.length + 3))}ch`,
    }),
    [form],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state !== 'idle') return;
    setState('sending');
    window.setTimeout(() => setState('sent'), 3800);
  };

  return (
    <section id="carta" className="scroll-mt-24 overflow-x-clip px-4 py-24 md:px-14 md:py-32">
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:items-start">
        <div className="grid min-w-0 gap-5 lg:sticky lg:top-32">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hilo">{site.letter.eyebrow}</p>
          <h2 className="font-titular text-[clamp(2.2rem,4.5vw,3.8rem)] font-light italic leading-[1.04]">{site.letter.title}</h2>
          <p className="max-w-[30rem] text-lg leading-relaxed text-hueso/70">{site.letter.body}</p>
          <p className="text-sm text-hueso/50">{site.letter.body2}</p>
        </div>

        <div className="relative min-w-0">
          {state === 'sent' ? (
            <div className="relative z-10 border border-[#c9b896]/60 bg-[#f7f0e2] p-7 text-[#2b2118] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] md:p-10">
              <div className="acuse-matasellos absolute right-6 top-6 grid h-24 w-24 place-items-center rounded-full border-2 border-[#8e1f1a]/70 text-center text-[#8e1f1a]/80 md:right-10 md:top-8">
                <span className="font-titular text-[11px] italic leading-tight">
                  {site.letter.stampPlace}
                  <br />
                  {site.letter.sealInitials}
                </span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a5f1c]">Recibida</p>
              <p className="acuse-mano mt-4 max-w-[26rem] font-mano text-3xl leading-snug text-[#1f3a78]">
                {site.letter.thanks}
              </p>
              <button
                className="mt-8 inline-flex items-center gap-3 border border-[#1f3a78]/40 px-5 py-3 text-sm font-bold text-[#1f3a78] transition-colors hover:bg-[#1f3a78] hover:text-[#f7f0e2]"
                type="button"
                onClick={() => setState('idle')}
              >
                Write another letter
              </button>
            </div>
          ) : (
            <div className={`relative ${state === 'sending' ? 'ensobrando' : ''}`}>
              <form className="carta-papel relative z-10 min-w-0 max-w-full" onSubmit={submit}>
                <div aria-hidden="true" className="absolute right-5 top-5 rotate-[5deg] md:right-9 md:top-7">
                  <div className="carta-sello">
                    <img alt="" className="h-full w-full object-cover" loading="lazy" src={`${site.albums[0].cover}-240.webp`} />
                  </div>
                  <svg className="absolute -left-[112px] top-2 hidden h-24 w-24 opacity-55 md:block" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" fill="none" r="44" stroke="#3b3a5a" strokeWidth="2" />
                    <circle cx="60" cy="60" fill="none" r="36" stroke="#3b3a5a" strokeWidth="1" />
                    <defs>
                      <path d="M60 60 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" id="mata" />
                    </defs>
                    <text fill="#3b3a5a" fontFamily="Georgia, serif" fontSize="11" letterSpacing="2">
                      <textPath href="#mata">{site.letter.stampPlace}</textPath>
                    </text>
                  </svg>
                </div>

                <div className="carta-texto">
                  <p className="carta-saludo">{site.letter.greeting}</p>
                  <p>
                    My name is{' '}
                    <input
                      aria-label="your name"
                      autoComplete="name"
                      className="carta-hueco"
                      name="nombre"
                      placeholder="your name"
                      required
                      style={{ width: `min(100%, max(14ch, ${widths.name}))` }}
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                    />{' '}
                    and I’m writing about{' '}
                    <select
                      aria-label="What the letter is about"
                      className="carta-hueco carta-select"
                      name="motivo"
                      style={{ maxWidth: '100%' }}
                      value={form.about}
                      onChange={set('about')}
                    >
                      {site.letter.about.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </p>
                  <p>
                    It would be in{' '}
                    <input
                      aria-label="place and date, if you know them"
                      className="carta-hueco"
                      name="lugar"
                      placeholder="place and date, if you know them"
                      style={{ width: `min(100%, max(22ch, ${widths.place}))` }}
                      type="text"
                      value={form.place}
                      onChange={set('place')}
                    />
                  </p>
                  <label className="sr-only" htmlFor="mensaje">
                    Your message
                  </label>
                  <textarea
                    className="carta-hueco carta-area"
                    id="mensaje"
                    name="mensaje"
                    placeholder="If you like, a little more…"
                    rows={3}
                    value={form.message}
                    onChange={set('message')}
                  />
                  <p>
                    You can write to me at{' '}
                    <input
                      aria-label="your email"
                      autoComplete="email"
                      className="carta-hueco"
                      name="email"
                      placeholder="your email"
                      required
                      style={{ width: `min(100%, max(18ch, ${widths.email}))` }}
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                    />{' '}
                    or call me on{' '}
                    <input
                      aria-label="your phone"
                      autoComplete="tel"
                      className="carta-hueco"
                      name="telefono"
                      placeholder="your phone"
                      required
                      style={{ width: `min(100%, max(12ch, ${widths.phone}))` }}
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                    />
                  </p>
                  <p className="carta-despedida">
                    {site.letter.signOff}
                    <span className="carta-firma">{form.name}</span>
                  </p>
                  <input aria-hidden="true" autoComplete="off" className="absolute left-[-9999px]" name="website" tabIndex={-1} type="text" />
                </div>

                <label className="carta-acepto relative mt-6 flex cursor-pointer items-start gap-3 text-[15px] leading-snug text-[#3b2f22]">
                  <input
                    className="peer sr-only"
                    required
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span
                    aria-hidden="true"
                    className="carta-casilla mt-0.5 grid h-5 w-5 shrink-0 place-items-center border-[1.5px] border-[#1f3a78]/70 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1f3a78]"
                  />
                  <span>
                    <span className="font-titular italic">P.S.</span> I have read the{' '}
                    <a className="font-bold text-[#1f3a78] underline underline-offset-2" href={site.links.privacy} target="_blank" rel="noopener">
                      privacy policy
                    </a>{' '}
                    and agree that {site.artist.shortName} may use my details only to answer this letter.
                  </span>
                </label>

                <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#c9b896]/60 pt-6">
                  <p className="grid text-sm leading-snug text-[#6b5a43]">
                    <span>{site.artist.replyTime}</span>
                    <span>
                      {site.letter.directEmail}{' '}
                      <a className="font-bold text-[#1f3a78] underline underline-offset-2" href={`mailto:${site.artist.email}`}>
                        {site.artist.email}
                      </a>
                    </span>
                  </p>
                  <button
                    className="inline-flex items-center gap-3 bg-[#8e1f1a] px-7 py-4 text-sm font-bold text-[#f6e7d6] shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-70"
                    type="submit"
                    disabled={state === 'sending'}
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f6e7d6]/20 font-titular text-[11px] italic">
                      {site.letter.sealInitials}
                    </span>
                    {state === 'sending' ? site.letter.envelopeNote : site.letter.send}
                  </button>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-[#6b5a43]/80">{site.letter.controller}</p>
              </form>

              {state === 'sending' ? (
                <>
                  <div className="sobre-pieza sobre-trasera" />
                  <div className="sobre-pieza sobre-frente" />
                  <div className="sobre-pieza sobre-solapa-caja">
                    <span className="sobre-solapa" />
                    <span className="sobre-lacre">{site.letter.sealInitials}</span>
                  </div>
                </>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

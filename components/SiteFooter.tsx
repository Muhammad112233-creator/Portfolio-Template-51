import { site } from '@/content/site';
import { ArrowUpRight, SocialIcon } from './icons';

const socials = [
  { name: 'instagram', label: 'Instagram', color: '#FF0069', href: site.platforms.social.instagram },
  { name: 'youtube', label: 'YouTube', color: '#FF0000', href: site.platforms.social.youtube },
  { name: 'tiktok', label: 'TikTok', color: '#000000', href: site.platforms.social.tiktok },
  { name: 'facebook', label: 'Facebook', color: '#0866FF', href: site.platforms.social.facebook },
  { name: 'linkedin', label: 'LinkedIn', color: '#0A66C2', href: site.platforms.social.linkedin },
];

export function SiteFooter() {
  return (
    <footer className="mundo-calido pie-musica border-t border-tinta/12 bg-papel text-tinta">
      <div className="mx-auto max-w-[1400px] px-8 pb-7 pt-20 md:px-14 md:pb-8 md:pt-24">
        <div className="grid gap-14 md:grid-cols-[1.6fr_1fr_1fr] md:gap-12">
          <div>
            <a aria-label={site.footer.logoAlt} className="inline-block text-tinta" href={site.links.home}>
              <span aria-hidden="true" className="logo-mask block h-10 w-[92px]" />
            </a>
            <p className="mt-7 font-titular text-2xl italic tracking-tightest text-tinta md:text-3xl">{site.footer.title}</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-humo">{site.footer.body}</p>
            <a
              className="mt-6 inline-block border-b border-hilo pb-1 text-sm tracking-wide text-tinta transition-colors hover:text-hilo"
              href={site.links.letter}
            >
              {site.footer.write}
            </a>
            <a className="mt-4 block text-[13px] text-humo transition-colors hover:text-tinta" href={`mailto:${site.artist.email}`}>
              {site.footer.direct} {site.artist.email}
            </a>
          </div>

          <nav aria-label="Explore">
            <p className="text-[11px] uppercase tracking-[0.3em] text-hilo">{site.footer.explore}</p>
            <ul className="mt-4 flex flex-col text-[15px]">
              {site.footer.exploreLinks.map((l) => (
                <li key={l.label}>
                  <a className="inline-block py-1.5 text-tinta/80 transition-colors hover:text-hilo" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-hilo">{site.footer.follow}</p>
            <ul className="mt-4 flex flex-col text-[15px]">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    className="group flex items-center gap-2.5 py-1.5 text-tinta/80 transition-colors hover:text-hilo"
                    href={s.href}
                    rel="noopener"
                    target="_blank"
                  >
                    <SocialIcon
                      name={s.name}
                      className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: s.color }}
                    />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-9 text-[11px] uppercase tracking-[0.3em] text-hilo">{site.footer.legal}</p>
            <ul className="mt-4 flex flex-col text-[14px]">
              {site.footer.legalLinks.map((l) => (
                <li key={l.label}>
                  <a className="inline-block py-1.5 text-humo transition-colors hover:text-tinta" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-[12px] text-humo/60 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.artist.name}. {site.footer.rights}
          </span>
          <span className="uppercase tracking-[0.12em]">{site.footer.place}</span>
        </div>

        <div className="mt-10 flex flex-col items-center gap-[9px] border-t border-tinta/10 pt-8 text-center">
          <span className="text-[0.6rem] uppercase tracking-[0.32em] text-humo/70">{site.links.credits.label}</span>
          <a
            className="group inline-flex items-start gap-[5px] font-texto text-[1.15rem] font-bold leading-[1.1] text-tinta transition-colors hover:text-hilo md:text-[1.3rem]"
            href={site.links.credits.href}
            rel="noopener"
            target="_blank"
          >
            {site.links.credits.name}
            <ArrowUpRight className="mt-[0.12em] h-[0.62em] w-[0.62em] transition-transform duration-300 group-hover:-translate-y-[0.22em] group-hover:translate-x-[0.18em]" />
          </a>
        </div>
      </div>
    </footer>
  );
}

type IconProps = { className?: string; style?: React.CSSProperties };

export const Play = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

export const Pause = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
  </svg>
);

export const Close = ({ className = 'h-5 w-5', style }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    style={style}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowUpRight = ({ className = 'h-4 w-4' }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
    <line x1="3.5" x2="12.5" y1="12.5" y2="3.5" />
    <polyline points="5.5 3.5 12.5 3.5 12.5 10.5" />
  </svg>
);

/* --------------------------------------------------------------- platforms */

export const Spotify = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C9.6 9.9 15 10.56 18.72 12.84c.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
  </svg>
);

export const AppleMusic = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M17.6 3.2c.9-.1 1.7-.2 2.5-.3v3.6c-.5.1-1 .1-1.4.2-.9.2-1.4.7-1.4 1.6v9.1c0 2.6-1.6 4.3-4.2 4.3-2.2 0-3.8-1.5-3.8-3.5 0-2.2 1.7-3.8 4.1-3.8.4 0 .8 0 1.2.1V3.4c.4-.1.6-.1.9-.2h2.1zM6.6 8.6c2.1 0 3.6 1.4 3.6 3.4 0 2-1.6 3.5-3.7 3.5-2 0-3.5-1.4-3.5-3.4 0-2 1.6-3.5 3.6-3.5zm0 1.8c-1 0-1.7.8-1.7 1.7 0 1 .8 1.7 1.7 1.7 1 0 1.8-.7 1.8-1.7 0-1-.8-1.7-1.8-1.7z" />
  </svg>
);

export const YouTubeMusic = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M12 0C5.38 0 0 5.38 0 12s5.38 12 12 12 12-5.38 12-12S18.62 0 12 0zm0 19.1c-3.92 0-7.1-3.18-7.1-7.1S8.08 4.9 12 4.9s7.1 3.18 7.1 7.1-3.18 7.1-7.1 7.1zm0-13.33c-3.43 0-6.23 2.8-6.23 6.23S8.57 18.23 12 18.23s6.23-2.8 6.23-6.23S15.43 5.77 12 5.77zM9.68 15.54V8.46L15.82 12l-6.14 3.54z" />
  </svg>
);

export const AmazonMusic = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M14.7 12.1c0 1-.2 1.7-.7 2.3-.6.7-1.5 1.1-2.4 1.1-1.4 0-2.4-.9-2.4-2.2 0-2 1.9-2.9 4.6-2.9h.9v1.7zm0-2.6h-.8c-2 0-3.1.4-3.9 1-.7.5-1.2 1.4-1.2 2.6 0 1 .4 1.9 1.1 2.5.7.6 1.6 1 2.8 1 .8 0 1.5-.2 2.1-.6.5-.3.8-.6 1.2-1.1v1.4h2V9.3c0-1.7-.9-2.6-2.9-2.6-1.6 0-3 .7-3.6 1.7l1.5.9c.4-.7 1.1-1.1 2-1.1 1 0 1.5.4 1.5 1.3v.7zM19.9 3H4.1C2.9 3 2 3.9 2 5.1v13.8C2 20.1 2.9 21 4.1 21h15.8c1.2 0 2.1-.9 2.1-2.1V5.1C22 3.9 21.1 3 19.9 3zM6 8.5h2v1.9H6v3.4c0 .9.2 1.2 1 1.2.3 0 .7 0 1-.1v1.8c-.5.1-1 .2-1.6.2-1.7 0-2.4-.8-2.4-2.5V10.4H3.2V8.5H4V6.3l2-.5v2.7z" />
  </svg>
);

export const Deezer = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M17 3h5v3h-5V3zm-7.5 4h5v3h-5V7zM2 11h5v3H2v-3zm7.5 0h5v3h-5v-3zm7.5 0h5v3h-5v-3zM2 15h5v3H2v-3zm7.5 0h5v3h-5v-3zm7.5 0h5v3h-5v-3zM2 19h5v3H2v-3zm7.5 0h5v3h-5v-3zm7.5 0h5v3h-5v-3z" />
  </svg>
);

export const Tidal = ({ className = 'h-4 w-4', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M12.01 3.99 8.01 7.99 4 3.99 0 7.99l4 4 4.01-4 4 4-4 4 4 4 4.01-4-4-4 4-4-4-4zM16.04 7.99l3.98-3.98L24 7.99l-3.98 3.98z" />
  </svg>
);

/* ----------------------------------------------------------------- social */

export const Instagram = ({ className = 'h-[18px] w-[18px]', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1 0-1.5.2-1.8.3-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.1.3-.3.7-.3 1.8-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 1.1.2 1.5.3 1.8.2.4.4.7.7 1 .3.3.6.5 1 .7.3.1.7.3 1.8.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1 0 1.5-.2 1.8-.3.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .1-.3.3-.7.3-1.8.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-1.1-.2-1.5-.3-1.8-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.7-.3-1.8-.3-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.1-2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z" />
  </svg>
);

export const YouTube = ({ className = 'h-[18px] w-[18px]', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
  </svg>
);

export const TikTok = ({ className = 'h-[18px] w-[18px]', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

export const Facebook = ({ className = 'h-[18px] w-[18px]', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.34.04.6.07.7.1v3.32a8.6 8.6 0 0 0-.66-.03 26.8 26.8 0 0 0-.73-.01c-.7 0-1.26.1-1.67.31a1.7 1.7 0 0 0-.68.62c-.26.42-.38 1-.38 1.75v1.3h3.92l-.39 2.1-.28 1.57h-3.25v8.24C19.4 23.24 24 18.18 24 12.04 24 5.42 18.63.04 12 .04S0 5.42 0 12.04c0 5.63 3.87 10.35 9.1 11.65Z" />
  </svg>
);

export const LinkedIn = ({ className = 'h-[18px] w-[18px]', style }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} style={style}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export const SocialIcon = ({ name, className, style }: { name: string } & IconProps) => {
  switch (name) {
    case 'instagram':
      return <Instagram className={className} style={style} />;
    case 'youtube':
      return <YouTube className={className} style={style} />;
    case 'tiktok':
      return <TikTok className={className} style={style} />;
    case 'facebook':
      return <Facebook className={className} style={style} />;
    default:
      return <LinkedIn className={className} style={style} />;
  }
};

export const PlatformIcon = ({ name, className = 'h-[18px] w-[18px]', style }: { name: string } & IconProps) => {
  switch (name) {
    case 'spotify':
      return <Spotify className={className} style={style} />;
    case 'apple':
      return <AppleMusic className={className} style={style} />;
    case 'youtube':
      return <YouTubeMusic className={className} style={style} />;
    case 'amazon':
      return <AmazonMusic className={className} style={style} />;
    case 'deezer':
      return <Deezer className={className} style={style} />;
    default:
      return <Tidal className={className} style={style} />;
  }
};

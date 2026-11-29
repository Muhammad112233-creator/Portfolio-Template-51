/**
 * The album, printed on a disc: artwork across the face, a pale hub, a hole.
 * Used wherever a CD peeks out from behind a sleeve.
 */
export function CdDisc({
  src,
  className = '',
  style,
  spin = false,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  spin?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`${className.includes('absolute') ? '' : 'relative'} aspect-square overflow-hidden rounded-full bg-[#0b0806] ${
        spin ? 'disco-gira' : ''
      } ${className}`}
      style={style}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full scale-[1.03] object-cover"
        style={{ filter: 'brightness(0.66) saturate(0.92) contrast(1.06)' }}
      />
      <span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 24%, rgba(0,0,0,.32) 26%, rgba(255,255,255,.07) 27.5%, rgba(0,0,0,.22) 30%, rgba(0,0,0,0) 34%, rgba(0,0,0,.14) 62%, rgba(0,0,0,.45) 100%)',
          boxShadow: 'inset 0 0 38px rgba(0,0,0,.55), inset 0 0 2px rgba(255,255,255,.3)',
        }}
      />
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 h-[19%] w-[19%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, #cdc7bd 0 26%, #a49e96 30%, #ece7de 58%, #b7b1a7 82%, #8f8981 100%)',
          boxShadow: 'inset 0 0 7px rgba(0,0,0,.4), 0 0 0 1px rgba(255,255,255,.22)',
        }}
      />
      <span className="pointer-events-none absolute left-1/2 top-1/2 h-[6.5%] w-[6.5%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b0806]" />
    </div>
  );
}

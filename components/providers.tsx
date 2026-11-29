'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { engine, type NoteEvent, type TrackSpec } from '@/lib/audio';
import { site, type AlbumId } from '@/content/site';

/* --------------------------------------------------------------------- audio */

type Playing = { album: AlbumId; index: number } | null;

type AudioValue = {
  playing: Playing;
  isPlaying: boolean;
  elapsed: number;
  duration: number;
  current: { album: AlbumId; index: number; track: (typeof site.tracks)[AlbumId][number] } | null;
  toggle: (album: AlbumId, index: number) => void;
  play: (album: AlbumId, index: number) => void;
  pause: () => void;
  stop: () => void;
};

const AudioContextValue = createContext<AudioValue | null>(null);

function trackSpec(album: AlbumId, index: number): TrackSpec {
  const t = site.tracks[album][index];
  return {
    id: `${album}-${t.n}`,
    root: t.root,
    mode: t.mode as TrackSpec['mode'],
    tempo: t.tempo,
    seed: (album === 'caderno' ? 101 : 307) + t.n * 17,
  };
}

function AudioProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<Playing>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const tick = useRef<number | null>(null);

  const clearTick = () => {
    if (tick.current !== null) {
      window.clearInterval(tick.current);
      tick.current = null;
    }
  };

  const run = useCallback((album: AlbumId, index: number) => {
    const t = site.tracks[album][index];
    engine.start(trackSpec(album, index)).then(() => {
      setPlaying({ album, index });
      setIsPlaying(true);
      setDuration(t.sec);
      setElapsed(0);
      clearTick();
      tick.current = window.setInterval(() => {
        const e = engine.elapsed;
        setElapsed(e);
        if (e >= t.sec) {
          engine.stop();
          clearTick();
          setIsPlaying(false);
          setElapsed(t.sec);
        }
      }, 120);
    });
  }, []);

  const pause = useCallback(() => {
    engine.pause();
    setIsPlaying(false);
    clearTick();
    setElapsed(engine.elapsed);
  }, []);

  const resume = useCallback(() => {
    const cur = playing;
    if (!cur) return;
    const t = site.tracks[cur.album][cur.index];
    engine.resume().then(() => {
      setIsPlaying(true);
      clearTick();
      tick.current = window.setInterval(() => {
        const e = engine.elapsed;
        setElapsed(e);
        if (e >= t.sec) {
          engine.stop();
          clearTick();
          setIsPlaying(false);
        }
      }, 120);
    });
  }, [playing]);

  const play = useCallback(
    (album: AlbumId, index: number) => {
      if (playing && playing.album === album && playing.index === index && !isPlaying) {
        resume();
        return;
      }
      run(album, index);
    },
    [playing, isPlaying, resume, run],
  );

  const toggle = useCallback(
    (album: AlbumId, index: number) => {
      if (playing && playing.album === album && playing.index === index) {
        if (isPlaying) pause();
        else resume();
        return;
      }
      run(album, index);
    },
    [playing, isPlaying, pause, resume, run],
  );

  const stop = useCallback(() => {
    engine.stop();
    clearTick();
    setPlaying(null);
    setIsPlaying(false);
    setElapsed(0);
  }, []);

  useEffect(() => () => clearTick(), []);

  const current = useMemo(() => {
    if (!playing) return null;
    return { album: playing.album, index: playing.index, track: site.tracks[playing.album][playing.index] };
  }, [playing]);

  const value: AudioValue = {
    playing,
    isPlaying,
    elapsed,
    duration,
    current,
    toggle,
    play,
    pause,
    stop,
  };

  return <AudioContextValue.Provider value={value}>{children}</AudioContextValue.Provider>;
}

export function useAudio() {
  const v = useContext(AudioContextValue);
  if (!v) throw new Error('useAudio must be used inside <Providers>');
  return v;
}

/** Subscribe to the notes the engine plays (used by the hero keyboard). */
export function useNotes(cb: (e: NoteEvent) => void) {
  useEffect(() => {
    const off = engine.subscribe(cb);
    return () => {
      off();
    };
  }, [cb]);
}

/* ---------------------------------------------------------------------- cart */

export type CartKey = AlbumId | 'bundle';

export type CartLine = { key: CartKey; qty: number };

type CartValue = {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (key: CartKey) => void;
  remove: (key: CartKey) => void;
  setQty: (key: CartKey, qty: number) => void;
};

const CartContextValue = createContext<CartValue | null>(null);

export const productOf = (key: CartKey) => {
  if (key === 'bundle') {
    return {
      key,
      title: `${site.albums[0].title} + ${site.albums[1].title}`,
      note: 'Signed bundle · both albums',
      price: site.bundle.price,
      cover: `${site.albums[0].cover}-240.webp`,
    };
  }
  const album = site.albums.find((a) => a.id === key)!;
  return {
    key,
    title: album.title,
    note: 'Signed and dedicated CD',
    price: album.price,
    cover: `${album.cover}-240.webp`,
  };
};

function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);

  const add = useCallback((key: CartKey) => {
    setLines((prev) => {
      const found = prev.find((l) => l.key === key);
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { key, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const remove = useCallback((key: CartKey) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: CartKey, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const total = lines.reduce((sum, l) => sum + productOf(l.key).price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  const value: CartValue = {
    lines,
    count,
    total,
    isOpen,
    open: () => setOpen(true),
    close: () => setOpen(false),
    add,
    remove,
    setQty,
  };

  return <CartContextValue.Provider value={value}>{children}</CartContextValue.Provider>;
}

export function useCart() {
  const v = useContext(CartContextValue);
  if (!v) throw new Error('useCart must be used inside <Providers>');
  return v;
}

/* --------------------------------------------------------------------- misc */

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AudioProvider>
      <CartProvider>{children}</CartProvider>
    </AudioProvider>
  );
}

/** Scroll progress (0 → 1) of an element, measured against its own height. */
export function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const raw = total <= 0 ? 1 : -r.top / total;
        setP(Math.min(1, Math.max(0, raw)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
  return p;
}

/** Progress (0 → 1) of an element travelling through the viewport. */
export function useInViewProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const raw = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        setP(Math.min(1, Math.max(0, raw)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
  return p;
}

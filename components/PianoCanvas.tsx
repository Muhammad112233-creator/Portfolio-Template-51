'use client';

import { useCallback, useEffect, useRef } from 'react';
import { engine } from '@/lib/audio';
import { useNotes } from './providers';

/** A drawn piano keyboard: quiet ivory hairlines on the dark of the stage,
 *  black keys in relief, and every key lights up while the music plays. */

const FIRST_MIDI = 24; // C1
const WHITE_SEMIS = [0, 2, 4, 5, 7, 9, 11];
const BLACK_AFTER = new Set([0, 1, 3, 4, 5]); // which white degrees take a black key

type Key = { midi: number; black: boolean; x: number; w: number; h: number };

export function PianoCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const keys = useRef<Key[]>([]);
  const lit = useRef<Map<number, number>>(new Map());
  const size = useRef({ w: 0, h: 0 });

  const layout = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    el.width = Math.round(rect.width * dpr);
    el.height = Math.round(rect.height * dpr);
    const ctx = el.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size.current = { w: rect.width, h: rect.height };

    const target = rect.width < 640 ? 22 : 27; // px per white key
    const whites = Math.max(14, Math.round(rect.width / target));
    const keyW = rect.width / whites;
    const next: Key[] = [];

    for (let i = 0; i < whites; i++) {
      const oct = Math.floor(i / 7);
      const deg = i % 7;
      const midi = FIRST_MIDI + oct * 12 + WHITE_SEMIS[deg];
      next.push({ midi, black: false, x: i * keyW, w: keyW, h: rect.height });
    }
    for (let i = 0; i < whites - 1; i++) {
      if (!BLACK_AFTER.has(i % 7)) continue;
      const bw = keyW * 0.52;
      next.push({
        midi: next[i].midi + 1,
        black: true,
        x: next[i].x + keyW - bw / 2,
        w: bw,
        h: rect.height * 0.58,
      });
    }
    keys.current = next;
  }, []);

  useEffect(() => {
    layout();
    const ro = new ResizeObserver(layout);
    if (canvas.current) ro.observe(canvas.current);
    window.addEventListener('orientationchange', layout);
    return () => {
      ro.disconnect();
      window.removeEventListener('orientationchange', layout);
    };
  }, [layout]);

  useNotes((e) => lit.current.set(e.midi, performance.now()));

  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const el = canvas.current;
      const ctx = el?.getContext('2d');
      if (!el || !ctx) return;
      const { w, h } = size.current;
      if (!w || !h) return;

      const now = performance.now();
      ctx.clearRect(0, 0, w, h);

      const whites = keys.current.filter((k) => !k.black);
      const blacks = keys.current.filter((k) => k.black);

      /* white keys: only a hairline of ivory, the way they look in the dark */
      whites.forEach((k) => {
        const t = lit.current.get(k.midi);
        const glow = t ? Math.max(0, 1 - (now - t) / 1500) : 0;
        if (glow > 0.02) {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, `rgba(214, 154, 82, ${glow * 0.75})`);
          g.addColorStop(1, `rgba(196, 128, 52, ${glow * 0.28})`);
          ctx.fillStyle = g;
          ctx.fillRect(k.x + 0.5, 0, k.w - 1, h);
        }
        ctx.fillStyle = glow > 0.02 ? `rgba(255, 226, 182, ${0.25 + glow * 0.5})` : 'rgba(237, 231, 222, 0.11)';
        ctx.fillRect(k.x, 0, 1, h);
      });

      /* black keys, in relief */
      blacks.forEach((k) => {
        const t = lit.current.get(k.midi);
        const glow = t ? Math.max(0, 1 - (now - t) / 1500) : 0;
        const r = Math.min(3, k.w * 0.28);

        if (glow > 0.03) {
          ctx.save();
          ctx.shadowColor = `rgba(226, 160, 82, ${0.75 * glow})`;
          ctx.shadowBlur = 22 * glow;
          ctx.fillStyle = `rgba(198, 130, 54, ${0.75 + glow * 0.25})`;
          roundRect(ctx, k.x, 0, k.w, k.h, r);
          ctx.fill();
          ctx.restore();
        } else {
          const g = ctx.createLinearGradient(0, 0, 0, k.h);
          g.addColorStop(0, 'rgba(22, 16, 12, 0.98)');
          g.addColorStop(0.85, 'rgba(8, 6, 5, 0.98)');
          g.addColorStop(1, 'rgba(30, 22, 15, 0.98)');
          ctx.fillStyle = g;
          roundRect(ctx, k.x, 0, k.w, k.h, r);
          ctx.fill();

          ctx.fillStyle = 'rgba(237, 231, 222, 0.06)';
          ctx.fillRect(k.x + 1, 0, k.w - 2, 1);
        }
      });

      /* the fallboard shadow, and the little glow the stage casts */
      const shade = ctx.createLinearGradient(0, 0, 0, 14);
      shade.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
      shade.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, w, 14);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const hit = (clientX: number, clientY: number) => {
    const el = canvas.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const blacks = keys.current.filter((k) => k.black);
    const black = blacks.find((k) => x >= k.x && x <= k.x + k.w && y <= k.h);
    if (black) return black;
    return keys.current.filter((k) => !k.black).find((k) => x >= k.x && x <= k.x + k.w) ?? null;
  };

  /* a real keyboard needs a down and an up: hold a key and the string rings,
     let go and the felt damper falls on it */
  const down = useRef<number | null>(null);
  const cursor = useRef(0);

  const press = (clientX: number, clientY: number) => {
    const el = canvas.current;
    const k = hit(clientX, clientY);
    if (!el || !k) return;
    if (down.current === k.midi) return;
    if (down.current !== null) engine.noteOff(down.current);
    down.current = k.midi;
    cursor.current = keys.current.findIndex((key) => key.midi === k.midi);
    const rect = el.getBoundingClientRect();
    /* struck near the front edge of the key: harder */
    const depth = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    engine.noteOn(k.midi, 0.55 + depth * 0.45);
  };

  const lift = () => {
    if (down.current === null) return;
    engine.noteOff(down.current);
    down.current = null;
  };

  const stepCursor = (dir: number) => {
    const list = keys.current.filter((k) => !k.black);
    if (!list.length) return;
    const at = list.findIndex((k) => k.midi === down.current);
    const nextIndex = ((at < 0 ? cursor.current : at) + dir + list.length) % list.length;
    cursor.current = nextIndex;
    const midi = list[nextIndex].midi;
    if (down.current !== null) engine.noteOff(down.current);
    down.current = midi;
    engine.noteOn(midi, 0.75);
    window.setTimeout(() => {
      if (down.current === midi) {
        engine.noteOff(midi);
        down.current = null;
      }
    }, 420);
  };

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label="A piano keyboard that lights up with Nuria Aldán’s music. You can play it."
      className="relative z-10 mt-6 block h-[92px] w-full cursor-pointer touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-hilo md:h-[120px] [@media(max-height:720px)]:h-[76px]"
      tabIndex={0}
      onBlur={lift}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepCursor(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepCursor(-1);
        } else if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stepCursor(0);
        }
      }}
      onLostPointerCapture={lift}
      onPointerCancel={lift}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        press(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (down.current !== null) press(e.clientX, e.clientY);
      }}
      onPointerUp={lift}
    />
  );
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.closePath();
}

/**
 * An upright piano, built out of maths.
 *
 * The template ships no audio files. A note is synthesised from a physical
 * model of a struck string: a stretched harmonic series (inharmonicity), a
 * comb filter that stands in for where the hammer meets the string, three
 * slightly detuned strings per note that beat against each other, a wooden
 * attack transient, and a damper that falls when you let go of the key.
 *
 * The previews are generated from the key, mode and tempo stored in
 * content/site.ts, so the repository stays light and works offline. To use
 * real masters instead, see README → “The sound of it”.
 */

export type Mode = 'minor' | 'major' | 'dorian';

export type TrackSpec = {
  id: string;
  root: number; // midi note of the tonic
  mode: Mode;
  tempo: number; // bpm
  seed: number;
};

export type NoteEvent = { midi: number; velocity: number };

const SCALES: Record<Mode, number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
};

/* deterministic pseudo random so every track keeps its own character */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

const midiToFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** How long a struck string rings, in seconds, before its damper falls. */
const ringTime = (midi: number) => clamp(11 * Math.exp(-(midi - 21) / 26), 0.75, 14);

/** How quickly the felt damper stops the string when the key comes up. */
const damperTime = (midi: number) => clamp(0.2 - (midi - 21) * 0.0016, 0.055, 0.2);

type Voice = {
  midi: number;
  amp: GainNode;
  tone: BiquadFilterNode;
  sources: AudioScheduledSourceNode[];
  endsAt: number;
  released: boolean;
};

class PianoEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private dry: GainNode | null = null;
  private wet: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private waves = new Map<number, PeriodicWave>();
  private voices = new Set<Voice>();
  private held = new Map<number, Voice>();
  private scheduled: number[] = [];
  private timer: number | null = null;
  private startAt = 0;
  private pausedAt: number | null = null;
  private nextTime = 0;
  private step = 0;
  private spec: TrackSpec | null = null;
  private rand: () => number = Math.random;
  private listeners = new Set<(e: NoteEvent) => void>();

  get running() {
    return !!this.ctx && !!this.spec && this.pausedAt === null;
  }

  get elapsed() {
    if (!this.ctx) return 0;
    const now = this.pausedAt ?? this.ctx.currentTime;
    return Math.max(0, now - this.startAt);
  }

  subscribe(fn: (e: NoteEvent) => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(e: NoteEvent) {
    this.listeners.forEach((fn) => fn(e));
  }

  /* ------------------------------------------------------------- the room */

  private buildContext() {
    const Ctor: typeof AudioContext =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor();

    const master = ctx.createGain();
    master.gain.value = 1;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 26;
    comp.ratio.value = 2.6;
    comp.attack.value = 0.006;
    comp.release.value = 0.3;

    /* the room: a synthetic, darkened impulse response — a stone house
       with a wooden floor, not a cathedral */
    const len = Math.floor(ctx.sampleRate * 2.1);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = ir.getChannelData(c);
      let damp = 0;
      for (let i = 0; i < len; i++) {
        const decay = Math.pow(1 - i / len, 3.1);
        const white = Math.random() * 2 - 1;
        damp = damp * 0.62 + white * 0.38; // a little low-pass, so it is warm
        data[i] = damp * decay * 0.6;
      }
    }
    const verb = ctx.createConvolver();
    verb.buffer = ir;

    const dry = ctx.createGain();
    dry.gain.value = 0.82;
    const wet = ctx.createGain();
    wet.gain.value = 0.2;

    /* everything the scheduler plays goes through here, so a preview can be
       faded out without touching the keys the visitor is playing */
    const musicBus = ctx.createGain();
    musicBus.gain.value = 0;

    dry.connect(comp);
    wet.connect(verb);
    verb.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);

    musicBus.connect(dry);
    musicBus.connect(wet);

    /* a hammer is not a sine wave: a short burst of filtered noise */
    const noiseLen = Math.floor(ctx.sampleRate * 0.08);
    const noise = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const nd = noise.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      nd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / noiseLen, 2.4);
    }

    this.ctx = ctx;
    this.master = master;
    this.comp = comp;
    this.dry = dry;
    this.wet = wet;
    this.musicBus = musicBus;
    this.noise = noise;
  }

  async ensure() {
    if (!this.ctx) this.buildContext();
    if (this.ctx!.state === 'suspended') await this.ctx!.resume();
    return this.ctx!;
  }

  /* -------------------------------------------------------- the waveform */

  /**
   * One cycle of the string, per note. Partials follow the stretched series
   *   f(n) = n·f₀·√(1 + B·n²)
   * with an amplitude that falls as 1/n^1.35 and is comb-filtered by the
   * hammer's striking point. Phases are random but seeded, so a note always
   * sounds like itself.
   */
  private wave(midi: number) {
    const cached = this.waves.get(midi);
    if (cached) return cached;

    const ctx = this.ctx!;
    const f0 = midiToFreq(midi);
    const harmonics = 40;
    const real = new Float32Array(harmonics + 1);
    const imag = new Float32Array(harmonics + 1);
    const rand = rng(midi * 2654435761 + 17);

    const inharmonicity = 0.00042 * Math.exp(-(midi - 40) / 90); // bass strings are stiffer
    const strikePoint = 0.112 + (midi % 7) * 0.0035; // the hammer never hits the middle
    const nyquist = ctx.sampleRate * 0.45;

    for (let n = 1; n <= harmonics; n++) {
      const fn = f0 * n * Math.sqrt(1 + inharmonicity * n * n);
      if (fn > nyquist) break;

      const comb = Math.abs(Math.sin(Math.PI * n * strikePoint));
      /* high partials are damped harder — the note turns from bright to dark
         as it rings, which is most of what makes a piano sound like a piano */
      const tilt = Math.exp(-n / (4 + Math.max(0, 84 - midi) / 6));
      let amp = (0.82 * comb + 0.18) * Math.pow(n, -1.32) * tilt;
      if (n === 1) amp *= 1.45;
      if (n === 2) amp *= 1.12;
      if (n === 4) amp *= 0.92;

      const phase = rand() * Math.PI * 2;
      real[n] = amp * Math.cos(phase);
      imag[n] = amp * Math.sin(phase);
    }

    const wave = ctx.createPeriodicWave(real, imag);
    this.waves.set(midi, wave);
    return wave;
  }

  /* ----------------------------------------------------------- the voice */

  private voice(midi: number, when: number, dur: number, vel: number, track = false): Voice {
    const ctx = this.ctx!;
    const f0 = midiToFreq(midi);
    const velocity = clamp(vel, 0.05, 1);
    const ring = ringTime(midi);

    /* the soundboard: a little weight in the low mids */
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = clamp(f0 * 3.1, 110, 720);
    body.Q.value = 0.85;
    body.gain.value = 2.6;

    /* the lid: brightness that closes as the note dies away */
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.Q.value = 0.35;
    const open = clamp(f0 * (5 + 26 * velocity) + 800, 900, ctx.sampleRate * 0.44);
    tone.frequency.setValueAtTime(open, when);
    tone.frequency.exponentialRampToValueAtTime(clamp(f0 * 2.4, 260, 5200), when + 0.75 + ring * 0.18);

    const amp = ctx.createGain();
    const peak = 0.36 * Math.pow(velocity, 1.3) * (1 + Math.max(0, 54 - midi) / 110);

    /* struck, then a fast collapse, then the long tail — and, if the key comes
       up before the string has died, the felt damper falls on it */
    const settle = when + clamp(ring * 0.16, 0.06, 0.4);
    const natural = when + ring;
    const level = (t: number) => {
      const frac = clamp((t - settle) / Math.max(0.001, natural - settle), 0, 1);
      return Math.max(0.0002, peak * 0.52 * Math.pow(0.0001 / (peak * 0.52), frac));
    };
    const damperAt = dur > 0 ? when + dur : 0;

    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(peak, when + 0.004);
    amp.gain.exponentialRampToValueAtTime(peak * 0.52, settle);
    if (damperAt > settle && damperAt < natural) {
      amp.gain.exponentialRampToValueAtTime(level(damperAt), damperAt);
      amp.gain.setTargetAtTime(0.0001, damperAt, damperTime(midi));
    } else {
      amp.gain.exponentialRampToValueAtTime(0.0001, natural);
    }

    tone.connect(body);
    body.connect(amp);
    if (track) {
      amp.connect(this.musicBus!);
    } else {
      amp.connect(this.dry!);
      amp.connect(this.wet!);
    }

    const wave = this.wave(midi);
    const strings = midi < 36 ? 1 : midi < 80 ? 2 : 3;
    const sources: AudioScheduledSourceNode[] = [];
    const spread = [-0.9, 0.7, -0.4];

    for (let s = 0; s < strings; s++) {
      const osc = ctx.createOscillator();
      osc.setPeriodicWave(wave);
      osc.frequency.value = f0;
      /* the strings of a unison are never perfectly in tune: a slow beat */
      osc.detune.value = spread[s] * (1 + (midi - 21) / 108) + (s === 1 ? 0.35 : 0);

      const pan = ctx.createStereoPanner();
      pan.pan.value = strings === 1 ? 0 : (s / (strings - 1) - 0.5) * 0.5;
      const level = ctx.createGain();
      level.gain.value = strings === 1 ? 1 : 1 / Math.sqrt(strings);

      osc.connect(level).connect(pan).connect(tone);
      osc.start(when);
      osc.stop(when + ring + 0.35);
      sources.push(osc);
    }

    /* the hammer itself, and the thump of a long bass string */
    if (this.noise) {
      const hit = ctx.createBufferSource();
      hit.buffer = this.noise;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = clamp(f0 * 5.5, 700, 6500);
      band.Q.value = 0.7;
      const hg = ctx.createGain();
      hg.gain.value = 0.1 * velocity * velocity;
      hit.connect(band).connect(hg).connect(tone);
      hit.start(when);
      sources.push(hit);
    }

    if (midi < 52) {
      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.value = f0 * 0.5;
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.0001, when);
      sg.gain.exponentialRampToValueAtTime(0.12 * velocity, when + 0.01);
      sg.gain.exponentialRampToValueAtTime(0.0001, when + 0.22);
      sub.connect(sg).connect(body);
      sub.start(when);
      sub.stop(when + 0.4);
      sources.push(sub);
    }

    const damped = damperAt > settle && damperAt < natural;
    const voice: Voice = {
      midi,
      amp,
      tone,
      sources,
      endsAt: damped ? damperAt + damperTime(midi) * 5 : natural,
      released: false,
    };

    this.voices.add(voice);
    window.setTimeout(
      () => {
        this.voices.delete(voice);
        voice.sources.forEach((src) => {
          try {
            src.stop();
          } catch {
            /* already stopped */
          }
        });
      },
      Math.max(200, (voice.endsAt - ctx.currentTime) * 1000 + 300),
    );

    return voice;
  }

  private release(voice: Voice, when: number) {
    if (voice.released) return;
    voice.released = true;
    const gain = voice.amp.gain;
    const hold = (gain as AudioParam & { cancelAndHoldAtTime?: (t: number) => void }).cancelAndHoldAtTime;
    if (typeof hold === 'function') {
      /* freeze the envelope where it is, so the damper never clicks */
      hold.call(gain, when);
    } else {
      gain.cancelScheduledValues(when);
      gain.setValueAtTime(Math.max(0.0001, gain.value), when);
    }
    gain.setTargetAtTime(0.0001, when, damperTime(voice.midi));
    voice.tone.frequency.cancelScheduledValues(when);
    voice.endsAt = when + damperTime(voice.midi) * 5;
  }

  /* ------------------------------------------------------------ the keys */

  /** A key goes down. Held notes ring until `noteOff` — or for 12 seconds. */
  async noteOn(midi: number, vel = 0.8) {
    const ctx = await this.ensure();
    const previous = this.held.get(midi);
    if (previous) this.release(previous, ctx.currentTime);
    const voice = this.voice(midi, ctx.currentTime + 0.005, 0, clamp(vel, 0.05, 1));
    this.held.set(midi, voice);
    this.emit({ midi, velocity: vel });
  }

  /** The key comes up. */
  noteOff(midi: number) {
    const voice = this.held.get(midi);
    if (!voice || !this.ctx) return;
    this.held.delete(midi);
    this.release(voice, this.ctx.currentTime + 0.01);
  }

  /** One tap on the keyboard: down, and up again a moment later. */
  async playNow(midi: number, vel = 0.9, hold = 1.3) {
    await this.noteOn(midi, vel);
    window.setTimeout(() => this.noteOff(midi), hold * 1000);
  }

  /* ----------------------------------------------------------- the track */

  async start(spec: TrackSpec) {
    const ctx = await this.ensure();
    this.stopScheduler();
    this.spec = spec;
    this.rand = rng(spec.seed * 2654435761);
    this.step = 0;
    this.startAt = ctx.currentTime;
    this.pausedAt = null;
    this.nextTime = ctx.currentTime + 0.08;
    const bus = this.musicBus!.gain;
    bus.cancelScheduledValues(ctx.currentTime);
    bus.setValueAtTime(Math.max(0.0001, bus.value), ctx.currentTime);
    bus.linearRampToValueAtTime(0.95, ctx.currentTime + 0.5);
    this.scheduleLoop();
  }

  async resume() {
    if (!this.ctx || !this.spec) return;
    await this.ctx.resume();
    this.pausedAt = null;
    this.nextTime = this.ctx.currentTime + 0.06;
    const bus = this.musicBus!.gain;
    bus.cancelScheduledValues(this.ctx.currentTime);
    bus.setValueAtTime(Math.max(0.0001, bus.value), this.ctx.currentTime);
    bus.linearRampToValueAtTime(0.95, this.ctx.currentTime + 0.3);
    this.scheduleLoop();
  }

  /** Pause the track — the keyboard keeps working while it is paused. */
  async pause() {
    if (!this.ctx) return;
    this.stopScheduler();
    this.pausedAt = this.ctx.currentTime;
    this.musicBus?.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.2);
  }

  stop() {
    if (!this.ctx) return;
    this.stopScheduler();
    this.spec = null;
    this.pausedAt = null;
    this.musicBus?.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicBus?.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
    this.voices.forEach((v) => this.release(v, this.ctx!.currentTime));
  }

  private stopScheduler() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this.scheduled.forEach((id) => window.clearTimeout(id));
    this.scheduled = [];
  }

  private scheduleLoop() {
    this.stopScheduler();
    const tick = () => this.schedule();
    tick();
    this.timer = window.setInterval(tick, 60);
  }

  private schedule() {
    const ctx = this.ctx;
    const spec = this.spec;
    if (!ctx || !spec) return;

    const scale = SCALES[spec.mode];
    const stepDur = 60 / spec.tempo / 2; // eighth notes
    const lookahead = 0.45;

    while (this.nextTime < ctx.currentTime + lookahead) {
      const when = this.nextTime;
      const s = this.step;
      const r = this.rand;

      const deg = (i: number) => scale[((i % scale.length) + scale.length) % scale.length];
      const oct = (i: number) => Math.floor(i / scale.length);

      /* --- harmony: a slow, four-chord cycle ------------------------------ */
      const cycle = [0, 5, 3, 4];
      const bar = Math.floor(s / 8) % cycle.length;
      const chordRootDeg = cycle[bar];

      if (s % 8 === 0) {
        const bassMidi = spec.root - 12 + deg(chordRootDeg);
        this.voice(bassMidi, when, stepDur * 7.5, 0.5, true);
        this.emitLater(bassMidi, when, 0.5);
        // chord
        [0, 2, 4].forEach((iv, k) => {
          const m = spec.root + deg(chordRootDeg + iv) + 12 * oct(chordRootDeg + iv);
          this.voice(m, when + k * 0.035, stepDur * 6.4, 0.36, true);
          this.emitLater(m, when + k * 0.035, 0.36);
        });
      }

      /* --- melody -------------------------------------------------------- */
      const density = spec.tempo > 74 ? 0.5 : 0.36;
      if (r() < density) {
        const jump = Math.floor(r() * scale.length) + (r() < 0.4 ? scale.length : 0);
        const midi = spec.root + deg(chordRootDeg + jump) + 12;
        const vel = 0.5 + r() * 0.42;
        this.voice(midi, when + r() * 0.02, stepDur * (1.6 + r() * 2), vel, true);
        this.emitLater(midi, when, vel);
      }

      /* --- high shimmer, now and then ------------------------------------ */
      if (s % 16 === 13 && r() < 0.8) {
        const midi = spec.root + 24 + deg(Math.floor(r() * scale.length));
        this.voice(midi, when, stepDur * 2.6, 0.26, true);
        this.emitLater(midi, when, 0.26);
      }

      this.nextTime += stepDur;
      this.step += 1;
    }
  }

  private emitLater(midi: number, when: number, velocity: number) {
    const ctx = this.ctx!;
    const delay = Math.max(0, (when - ctx.currentTime) * 1000);
    const id = window.setTimeout(() => {
      this.scheduled = this.scheduled.filter((x) => x !== id);
      this.emit({ midi, velocity });
    }, delay);
    this.scheduled.push(id);
  }
}

export const engine = new PianoEngine();

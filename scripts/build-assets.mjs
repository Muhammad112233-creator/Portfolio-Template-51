/**
 * build-assets.mjs
 * ---------------------------------------------------------------------------
 * Turns the raw photographs in /raw into every optimised image the site uses:
 * album sleeves, the film poster, the CD disc, press logotypes, the wordmark
 * mask, the social card and the icons.
 *
 *   node scripts/build-assets.mjs
 *
 * Requires: sharp (dev dependency) and the four Google fonts installed locally
 * (Fraunces, Karla, Caveat) so that sharp/librsvg can render the typography.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RAW = path.join(ROOT, 'raw');
const PUB = path.join(ROOT, 'public');
const OUT = path.join(PUB, 'media');

const IVORY = '#F2EEE7';
const BONE = '#EDE7DE';
const OCHRE = '#CC8B3D';
const INK = '#171512';
const DEEP = '#0A0908';

const need = (p) => {
  if (!existsSync(p)) throw new Error(`missing raw asset: ${p}`);
  return p;
};

const S = (w, h, body, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${extra}>${body}</svg>`;

async function svgToBuffer(svg, w, h) {
  return sharp(Buffer.from(svg), { density: 300 }).resize(w, h).png().toBuffer();
}

/* ------------------------------------------------------------------ covers */

const tideCurve = (y, w, h) => {
  // A hand-plotted tide line: irregular, like a notebook graph.
  const pts = [];
  const n = 46;
  for (let i = 0; i <= n; i++) {
    const x = (w / n) * i;
    const t = i / n;
    const amp =
      Math.sin(t * Math.PI * 3.1) * 0.5 +
      Math.sin(t * Math.PI * 7.7 + 1.1) * 0.22 +
      Math.sin(t * Math.PI * 1.3 + 0.4) * 0.28;
    pts.push(`${x.toFixed(1)},${(y + amp * h).toFixed(1)}`);
  }
  return pts.join(' ');
};

async function coverCaderno(size) {
  const w = size;
  const base = await sharp(need(path.join(RAW, 'texture-tide.jpg')))
    .resize(w, w, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.62, saturation: 0.62 })
    .linear(1.12, -14)
    .toBuffer();

  const k = w / 1400;
  const overlay = S(
    w,
    w,
    `
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#05080a" stop-opacity=".55"/>
        <stop offset=".45" stop-color="#05080a" stop-opacity=".05"/>
        <stop offset="1" stop-color="#05080a" stop-opacity=".86"/>
      </linearGradient>
      <radialGradient id="v" cx=".5" cy=".42" r=".78">
        <stop offset="0" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".55"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${w}" fill="url(#g)"/>
    <rect y="${w * 0.8}" width="${w}" height="${w * 0.2}" fill="#2a1e13" opacity=".14"/>
    <rect width="${w}" height="${w}" fill="url(#v)"/>
    <rect x="${44 * k}" y="${44 * k}" width="${w - 88 * k}" height="${w - 88 * k}"
      fill="none" stroke="${BONE}" stroke-opacity=".16" stroke-width="${1.2 * k}"/>
    <polyline points="${tideCurve(w * 0.605, w - 200 * k, 22 * k)}"
      fill="none" stroke="${OCHRE}" stroke-opacity=".55" stroke-width="${1.6 * k}"
      transform="translate(${100 * k},0)"/>
    <line x1="${100 * k}" y1="${w * 0.64}" x2="${w - 100 * k}" y2="${w * 0.64}"
      stroke="${BONE}" stroke-opacity=".18" stroke-width="${1 * k}"/>
    <text x="${100 * k}" y="${112 * k}" font-family="Karla" font-weight="600"
      font-size="${23 * k}" letter-spacing="${8.5 * k}" fill="${BONE}" fill-opacity=".88">NURIA ALDÁN</text>
    <text x="${100 * k}" y="${w * 0.585}" font-family="Fraunces" font-style="italic"
      font-size="${156 * k}" fill="${IVORY}" letter-spacing="${-2 * k}">Caderno</text>
    <text x="${100 * k}" y="${w * 0.735}" font-family="Fraunces" font-style="italic"
      font-size="${156 * k}" fill="${IVORY}" letter-spacing="${-2 * k}">das mareas</text>
    <line x1="${100 * k}" y1="${w * 0.795}" x2="${288 * k}" y2="${w * 0.795}"
      stroke="${OCHRE}" stroke-width="${2.4 * k}"/>
    <text x="${100 * k}" y="${w * 0.868}" font-family="Karla" font-weight="500"
      font-size="${25 * k}" letter-spacing="${4 * k}" fill="${BONE}" fill-opacity=".72">2026 · DEZASEIS TEMAS</text>
    <text x="${w - 100 * k}" y="${w * 0.868}" text-anchor="end" font-family="Karla" font-weight="500"
      font-size="${22 * k}" letter-spacing="${4 * k}" fill="${OCHRE}">NA</text>
  `,
  );
  return sharp(base).composite([{ input: Buffer.from(overlay) }]).png().toBuffer();
}

async function coverAuga(size) {
  const w = size;
  const base = await sharp(need(path.join(RAW, 'texture-sand.jpg')))
    .resize(w, w, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 1.02, saturation: 0.82 })
    .linear(1.04, 4)
    .toBuffer();

  const k = w / 1400;
  const overlay = S(
    w,
    w,
    `
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7efe1" stop-opacity=".22"/>
        <stop offset=".55" stop-color="#f7efe1" stop-opacity=".02"/>
        <stop offset="1" stop-color="#2a1e13" stop-opacity=".42"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${w}" fill="url(#g)"/>
    <rect y="${w * 0.8}" width="${w}" height="${w * 0.2}" fill="#2a1e13" opacity=".14"/>
    <rect x="${44 * k}" y="${44 * k}" width="${w - 88 * k}" height="${w - 88 * k}"
      fill="none" stroke="${INK}" stroke-opacity=".28" stroke-width="${1.2 * k}"/>
    <line x1="${100 * k}" y1="${w * 0.50}" x2="${w - 100 * k}" y2="${w * 0.50}"
      stroke="${INK}" stroke-opacity=".30" stroke-width="${1 * k}"/>
    <text x="${100 * k}" y="${112 * k}" font-family="Karla" font-weight="600"
      font-size="${23 * k}" letter-spacing="${8.5 * k}" fill="${INK}" fill-opacity=".82">NURIA ALDÁN</text>
    <text x="${w - 100 * k}" y="${112 * k}" text-anchor="end" font-family="Karla" font-weight="600"
      font-size="${23 * k}" letter-spacing="${6 * k}" fill="${INK}" fill-opacity=".55">2023</text>
    <text x="${100 * k}" y="${w * 0.465}" font-family="Fraunces" font-style="italic"
      font-size="${168 * k}" fill="#20180f" letter-spacing="${-2 * k}">Auga</text>
    <text x="${100 * k}" y="${w * 0.625}" font-family="Fraunces" font-style="italic"
      font-size="${168 * k}" fill="#20180f" letter-spacing="${-2 * k}">queda</text>
    <circle cx="${w - 190 * k}" cy="${w * 0.60}" r="${46 * k}" fill="none" stroke="#8E2A22" stroke-width="${2 * k}" stroke-opacity=".7"/>
    <circle cx="${w - 190 * k}" cy="${w * 0.60}" r="${8 * k}" fill="#8E2A22" fill-opacity=".85"/>
    <text x="${100 * k}" y="${w * 0.868}" font-family="Karla" font-weight="600"
      font-size="${25 * k}" letter-spacing="${4 * k}" fill="#1b1511" fill-opacity=".85">DOCE TEMAS</text>
    <text x="${w - 100 * k}" y="${w * 0.868}" text-anchor="end" font-family="Karla" font-weight="600"
      font-size="${22 * k}" letter-spacing="${4 * k}" fill="#8E2A22">NA</text>
  `,
  );
  return sharp(base).composite([{ input: Buffer.from(overlay) }]).png().toBuffer();
}

/* ----------------------------------------------------------------- poster */

async function filmPoster(w, h) {
  const base = await sharp(need(path.join(RAW, 'film-still.jpg')))
    .resize(w, h, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.78, saturation: 0.65 })
    .toBuffer();
  const k = w / 700;
  const overlay = S(
    w,
    h,
    `
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#04070a" stop-opacity=".72"/>
        <stop offset=".38" stop-color="#04070a" stop-opacity=".10"/>
        <stop offset=".62" stop-color="#04070a" stop-opacity=".34"/>
        <stop offset="1" stop-color="#04070a" stop-opacity=".94"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#p)"/>
    <text x="${w / 2}" y="${58 * k}" text-anchor="middle" font-family="Karla" font-weight="600"
      font-size="${13 * k}" letter-spacing="${7 * k}" fill="${BONE}" fill-opacity=".72">XURXO PENA</text>
    <line x1="${w / 2 - 26 * k}" y1="${76 * k}" x2="${w / 2 + 26 * k}" y2="${76 * k}" stroke="${OCHRE}" stroke-width="${1.6 * k}"/>
    <text x="${w / 2}" y="${h * 0.665}" text-anchor="middle" font-family="Karla" font-weight="500"
      font-size="${13 * k}" letter-spacing="${5.5 * k}" fill="${OCHRE}">UN FILME DE XURXO PENA</text>
    <text x="${w / 2}" y="${h * 0.775}" text-anchor="middle" font-family="Fraunces" font-style="italic"
      font-size="${78 * k}" fill="${IVORY}" letter-spacing="${-1 * k}">A derradeira</text>
    <text x="${w / 2}" y="${h * 0.868}" text-anchor="middle" font-family="Fraunces" font-style="italic"
      font-size="${78 * k}" fill="${IVORY}" letter-spacing="${-1 * k}">marea</text>
    <line x1="${w / 2 - 34 * k}" y1="${h * 0.905}" x2="${w / 2 + 34 * k}" y2="${h * 0.905}" stroke="${BONE}" stroke-opacity=".4" stroke-width="${1 * k}"/>
    <text x="${w / 2}" y="${h * 0.945}" text-anchor="middle" font-family="Karla" font-weight="500"
      font-size="${12.5 * k}" letter-spacing="${4 * k}" fill="${BONE}" fill-opacity=".8">MÚSICA ORIXINAL · NURIA ALDÁN</text>
  `,
  );
  return sharp(base).composite([{ input: Buffer.from(overlay) }]).png().toBuffer();
}

/* ------------------------------------------------------------------ logos */

const pressLogos = [
  {
    name: 'correo',
    label: 'O Correo do Norte',
    svg: (color, w, h) => S(w, h, `
      <text x="0" y="${h * 0.74}" font-family="Fraunces" font-style="italic" font-weight="500"
        font-size="${h * 0.82}" fill="${color}">O Correo do Norte</text>`),
    width: 420,
    height: 44,
  },
  {
    name: 'diario',
    label: 'Diario da Ría',
    svg: (color, w, h) => S(w, h, `
      <rect x="0" y="${h * 0.06}" width="${h * 0.86}" height="${h * 0.86}" fill="${color}" opacity=".92"/>
      <text x="${h * 0.14}" y="${h * 0.62}" font-family="Karla" font-weight="800" font-size="${h * 0.44}" fill="#f7f1e6">DR</text>
      <text x="${h * 1.12}" y="${h * 0.70}" font-family="Karla" font-weight="700" font-size="${h * 0.6}"
        letter-spacing="${h * 0.045}" fill="${color}">DIARIO DA RÍA</text>`),
    width: 380,
    height: 40,
  },
  {
    name: 'aturuxo',
    label: 'Revista Aturuxo',
    svg: (color, w, h) => S(w, h, `
      <text x="0" y="${h * 0.44}" font-family="Karla" font-weight="500" font-size="${h * 0.26}"
        letter-spacing="${h * 0.14}" fill="${color}" fill-opacity=".85">REVISTA</text>
      <text x="0" y="${h * 0.95}" font-family="Fraunces" font-style="italic" font-weight="500"
        font-size="${h * 0.62}" fill="${color}">Aturuxo</text>`),
    width: 230,
    height: 52,
  },
];

async function wordmark() {
  const w = 560;
  const h = 160;
  const svg = S(w, h, `
    <text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fraunces" font-style="italic"
      font-weight="500" font-size="${h * 0.72}" letter-spacing="-2" fill="#ffffff">Nuria Aldán</text>`);
  return sharp(Buffer.from(svg), { density: 300 }).png().trim().toBuffer();
}

export async function buildAssets() {
  await mkdir(OUT, { recursive: true });
  await mkdir(path.join(OUT, 'photo'), { recursive: true });
  await mkdir(path.join(OUT, 'press'), { recursive: true });
  await mkdir(PUB, { recursive: true });

  /* ------------------------------------------------------------- covers */
  const caderno = await coverCaderno(1400);
  const auga = await coverAuga(1400);
  for (const size of [240, 700, 1200, 1400]) {
    await sharp(caderno).resize(size, size).webp({ quality: 88 }).toFile(path.join(OUT, `caderno-${size}.webp`));
    await sharp(auga).resize(size, size).webp({ quality: 88 }).toFile(path.join(OUT, `auga-${size}.webp`));
  }

  /* --------------------------------------------------------- photographs */
  const photos = [
    ['hero', 'hero.jpg', [960, 1600, 2000]],
    ['piano-stage', 'piano-stage.jpg', [960, 1600, 2000]],
    ['piano-hands', 'piano-hands.jpg', [960, 1600, 2000]],
    ['piano-profile', 'piano-profile.jpg', [960, 1600, 2000]],
    ['piano-face', 'piano-face.jpg', [960, 1600, 2000]],
    ['concert', 'concert.jpg', [960, 1600, 2000]],
    ['cd-wood', 'cd-wood.jpg', [900, 1400]],
  ];
  for (const [name, file, widths] of photos) {
    const src = need(path.join(RAW, file));
    const meta = await sharp(src).metadata();
    for (const width of widths) {
      if (width > meta.width) {
        // gentle upscale, keep the grain
        await sharp(src)
          .resize(width, Math.round((width / meta.width) * meta.height), { kernel: 'lanczos3' })
          .sharpen({ sigma: 0.6 })
          .webp({ quality: 84 })
          .toFile(path.join(OUT, 'photo', `${name}-${width}.webp`));
      } else {
        await sharp(src).resize({ width }).webp({ quality: 84 })
          .toFile(path.join(OUT, 'photo', `${name}-${width}.webp`));
      }
    }
  }

  /* -------------------------------------------------------------- poster */
  const poster = await filmPoster(1000, 1400);
  await sharp(poster).resize(700, 980).webp({ quality: 88 }).toFile(path.join(OUT, 'poster-700.webp'));
  await sharp(poster).resize(1000, 1400).webp({ quality: 88 }).toFile(path.join(OUT, 'poster-1200.webp'));

  /* --------------------------------------------------------------- logos */
  const mark = await wordmark();
  await sharp(mark).resize({ height: 96 }).png().toFile(path.join(OUT, 'wordmark.png'));

  for (const logo of pressLogos) {
    for (const [tone, color] of [['ink', '#1b1511'], ['bone', '#EDE7DE']]) {
      const svg = logo.svg(color, logo.width, logo.height);
      await sharp(Buffer.from(svg), { density: 400 }).png()
        .toFile(path.join(OUT, 'press', `${logo.name}-${tone}.png`));
    }
  }

  /* --------------------------------------------------------------- icons */
  const iconSvg = S(512, 512, `
    <rect width="512" height="512" rx="96" fill="#120c08"/>
    <circle cx="256" cy="256" r="168" fill="none" stroke="#CC8B3D" stroke-opacity=".55" stroke-width="3"/>
    <text x="256" y="312" text-anchor="middle" font-family="Fraunces" font-style="italic" font-size="190"
      fill="#EDE7DE" letter-spacing="-4">na</text>`);
  await sharp(Buffer.from(iconSvg)).png().toFile(path.join(ROOT, 'app', 'icon.png'));
  await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(ROOT, 'app', 'apple-icon.png'));

  /* ------------------------------------------------------------ og image */
  const og = S(1200, 630, `
    <rect width="1200" height="630" fill="#0A0908"/>
    <text x="80" y="150" font-family="Karla" font-weight="600" font-size="22" letter-spacing="9" fill="#CC8B3D">NURIA ALDÁN</text>
    <text x="80" y="300" font-family="Fraunces" font-style="italic" font-size="112" fill="#F2EEE7">Caderno das mareas</text>
    <text x="80" y="380" font-family="Karla" font-weight="400" font-size="30" fill="#EDE7DE" fill-opacity=".62">Novo álbum · 20.11.2026 · dezasete temas</text>
    <line x1="80" y1="450" x2="420" y2="450" stroke="#CC8B3D" stroke-width="3"/>
    <text x="80" y="520" font-family="Karla" font-weight="500" font-size="24" letter-spacing="4" fill="#EDE7DE" fill-opacity=".45">PIANO · CORDA · VENTO</text>`);
  const ogCover = await sharp(caderno).resize(630, 630).toBuffer();
  await sharp(Buffer.from(og))
    .composite([{ input: ogCover, left: 620, top: 0 }])
    .jpeg({ quality: 90 })
    .toFile(path.join(PUB, 'og.jpg'));

  console.log('assets built →', path.relative(ROOT, OUT));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await buildAssets();
}

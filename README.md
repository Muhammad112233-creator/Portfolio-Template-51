<div align="center">

<img src="docs/banner.svg" alt="Música — a one-page portfolio template for a musician, composer or band" width="100%">

<br>

[![Next.js](https://img.shields.io/badge/Next.js-15.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-2a9fd6?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

[![License](https://img.shields.io/badge/Licence-MIT-9a5f1c?style=for-the-badge)](#licence)
[![Static export](https://img.shields.io/badge/Export-static-7ce8a4?style=for-the-badge)](#deploy-it)
[![No audio files](https://img.shields.io/badge/Sound-generated_in_the_browser-cc8b3d?style=for-the-badge)](#the-sound-of-it)

<br>

<img src="docs/typing.svg" alt="Now playing: a minute of every track plays in the browser." width="100%">

</div>

<h2 align="center"><samp>Música</samp> — one page, built like a record sleeve</h2>

A complete, production-ready **portfolio template for a musician, a composer, a film scorer or a band**: a single scrolling page that opens on a full-screen photograph of the piano room, keeps a playable keyboard along the bottom, and then tells the story of two albums, a film score, a bundle, the press, and a letter you can actually write and post.

Everything in this repository is **original work**: the layout, the copy, the photography, the album art and the music. The artist in the demo — *Nuria Aldán*, from Cedeira in Galicia — is a fiction written for the template. No templates, no stock libraries, no placeholder lorem ipsum.

- 🎹 **A piano you can play** — a real canvas keyboard. Hold a key and the string rings; let go and the damper falls on it. Arrow keys and space work too.
- 🎧 **A piano with no samples** — every note is a struck string modelled in the browser: stretched partials, three detuned strings, a hammer, a damper. There is not a single `.mp3` in the repository.
- 🎞️ **Scroll as film** — a 420 vh slideshow, sticky album spreads, covers that rise, discs that turn, a paragraph that types itself.
- ✉️ **A working letter** — ruled paper, handwriting inputs, a stamp, then the letter folds itself into an envelope and gets a wax seal.
- 🛒 **A cart that ends in your inbox** — no backend, no database: the order opens a pre-filled email.

<img src="docs/divider.svg" alt="" width="100%">

## Table of contents

| | |
|---|---|
| [What you get](#what-you-get) | [Screens](#screens) |
| [Quick start](#quick-start) | [Project structure](#project-structure) |
| [Making it yours](#making-it-yours) | [The content file](#the-content-file) |
| [The imagery pipeline](#the-imagery-pipeline) | [The sound of it](#the-sound-of-it) |
| [Motion and scroll](#motion-and-scroll) | [Sections and anchors](#sections-and-anchors) |
| [Accessibility and performance](#accessibility-and-performance) | [Deploy it](#deploy-it) |
| [Licence](#licence) | [Credits](#credits) |

<img src="docs/divider.svg" alt="" width="100%">

## What you get

| | Piece | What it does |
|---|---|---|
| 🎬 | **Hero** | Full-bleed 100 svh photograph, oversized Fraunces title, the album on a sleeve with a disc peeking out, two "listen" chips, a cinema line, and the keyboard strip. |
| 🎹 | **Keyboard** | `components/PianoCanvas.tsx` — hairline ivory keys, raised black keys, amber glow that decays; press and hold to ring a string, drag for a glissando, arrow keys and space for the same without a mouse; resizes with the window and respects the device pixel ratio. |
| 💿 | **Platform row** | Six streaming pills, left-aligned, with a "More platforms →" link. |
| 🗂️ | **Three ways in** | Three tall cards (4:5) — buy the record, listen, or write — each with an italic overlay title and a circular arrow. |
| 🎵 | **Listen** | Album tabs, a sixteen-row tracklist with numbers, preview play buttons, waveform bars and `CD only` / `Single` / `Vocals` badges, then a streaming block. |
| 🎞️ | **Film** | 420 vh of sticky slideshow: four photographs, a crossfading caption, progress ticks, an amber call to action. |
| 📀 | **Album spread ×2** | Sticky 230 vh blocks; the cover rises, the disc behind it turns 540°; price, signed-copy button, "listen", and the bundle line. |
| 🎁 | **Bundle** | Both covers converge towards each other as you scroll, a save badge and a struck-through price. |
| 📰 | **Press** | Three quotes on a warm cream band with the mastheads drawn as SVG. |
| ✉️ | **Letter** | A ruled page with a stamp and a postmark; type your name, choose a reason, tick the box — the page folds into an envelope and comes back stamped *Recibida*. |
| 📮 | **Newsletter** | Cream card, consent checkbox, and a "you're on the list" state. |
| 🧾 | **Cart drawer** | Quantities, removal, subtotal and an email checkout. |
| 📱 | **Mobile buy bar** | A fixed bar that appears after the hero with the album and a one-tap buy. |

<img src="docs/divider.svg" alt="" width="100%">

## Screens

<div align="center">

<img src="docs/hero.webp" alt="Hero: the album on a sleeve, a disc peeking out, and the keyboard strip" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/listen.webp" alt="Listen: tracklist with numbered rows, preview buttons and waveform bars"></td>
<td width="50%"><img src="docs/album.webp" alt="Album spread: the cover with the disc turning behind it"></td>
</tr>
<tr>
<td width="50%"><img src="docs/film.webp" alt="Film: full-screen slideshow slide with an italic caption and two buttons"></td>
<td width="50%"><img src="docs/letter.webp" alt="The letter: ruled paper, handwriting inputs, stamp and postmark"></td>
</tr>
</table>

<img src="docs/mobile.webp" alt="The same page on a phone" width="300">

</div>

<img src="docs/divider.svg" alt="" width="100%">

## Quick start

```bash
# 1 — get the code
git clone https://github.com/<your-user>/musica-portfolio-template.git
cd musica-portfolio-template

# 2 — install
npm install

# 3 — look at it
npm run dev          # → http://localhost:3000

# 4 — build the static site
npm run build        # writes ./out — upload it anywhere
```

**Requirements:** Node 18.18 or newer (Node 20 recommended), npm 9+. Nothing else — no database, no API keys, no paid services.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on `0.0.0.0:3000` (reachable from a phone on the same network). |
| `npm run build` | Static export to `./out`, ready for any host. |
| `npm run assets` | Re-renders every image in `public/media` from `raw/` (`node scripts/build-assets.mjs`). |

<img src="docs/divider.svg" alt="" width="100%">

## Project structure

```text
.
├── app/
│   ├── globals.css          · design tokens, grain, all the keyframes
│   ├── layout.tsx           · fonts, metadata, Open Graph, icons
│   ├── page.tsx             · the page, assembled in reading order
│   ├── icon.png             · favicon
│   └── apple-icon.png
├── components/
│   ├── providers.tsx        · audio state, cart state, scroll & in-view hooks
│   ├── SiteHeader.tsx       · fixed bar, album dropdown, mobile menu
│   ├── Hero.tsx             · the first screen
│   ├── PianoCanvas.tsx      · the keyboard
│   ├── CinemaSection.tsx    · poster + sleeve + "in cinemas"
│   ├── ThreeWays.tsx        · the three cards
│   ├── ListenSection.tsx    · tabs, tracklist, streaming block
│   ├── FilmSection.tsx      · 420 vh sticky slideshow
│   ├── AlbumScroller.tsx    · sticky album spread (used twice)
│   ├── BundleSection.tsx    · both records
│   ├── PressSection.tsx     · three quotes
│   ├── LetterSection.tsx    · the letter, envelope and seal
│   ├── Newsletter.tsx       · email sign-up
│   ├── CartDrawer.tsx       · the order drawer
│   ├── MobileBuyBar.tsx     · the phone bar
│   ├── SiteFooter.tsx       · three columns on near-black
│   ├── CdDisc.tsx           · a disc made of an album cover
│   ├── Reveal.tsx           · "reveal when in view"
│   └── icons.tsx            · every icon, drawn as SVG
├── content/
│   └── site.ts              · ALL the words, prices, links and tracks
├── lib/
│   └── audio.ts             · the synthesiser and the scheduler
├── public/
│   ├── media/               · album art, photographs, poster, logos
│   └── og.jpg               · social card
├── raw/                     · the ten source photographs
├── scripts/
│   └── build-assets.mjs     · Sharp + librsvg: raw → every size we need
├── docs/                    · the images used by this README
├── next.config.mjs          · static export
├── tailwind.config.ts       · colours, fonts, easings
└── tsconfig.json
```

<img src="docs/divider.svg" alt="" width="100%">

## Making it yours

| I want to… | Change |
|---|---|
| Rename the artist, rewrite the copy | `content/site.ts` — one file, typed, no markup |
| Change prices, the bundle, the saving | `content/site.ts` → `albums[].price`, `bundle` |
| Swap the photographs | drop new files in `raw/`, run `node scripts/build-assets.mjs` |
| Change the amber accent | `tailwind.config.ts` → `hilo`, and `--hilo` in `globals.css` |
| Change the paper / ink colours | `app/globals.css` → `--papel`, `--sala`, `--hilo`, `.mundo-calido` |
| Use different typefaces | `app/layout.tsx` → the three `next/font` calls |
| Add a third album | add an entry to `site.albums` **and** `site.tracks`, then render one more `<AlbumScroller>` in `app/page.tsx` |
| Point the buttons somewhere real | `site.links` (Spotify, Apple Music, socials, legal pages) |
| Use real masters instead of the model | `lib/audio.ts` — keep the `start/pause/resume/stop` and `noteOn/noteOff` surface, and drive an `<audio>` element or an `AudioBufferSourceNode` behind it |

The page is assembled in `app/page.tsx` in plain reading order, so removing a section is a one-line deletion — nothing depends on anything it does not import.

<img src="docs/divider.svg" alt="" width="100%">

## The content file

Everything a client would ever want to edit lives in `content/site.ts`. A track looks like this:

```ts
{ n: 3, title: 'Noite de garda', tag: 'Single', len: '3:41', sec: 60,
  root: 55, mode: 'minor', tempo: 58, preview: true }
```

`root`, `mode`, `tempo` and the track number seed the synthesiser, so a track always previews the same way. `preview: true` gives the row a play button; the rest get a plain number and go to the streaming service — the same logic a real release uses, where only some tracks are cleared for preview.

The visible copy is deliberately written like a person wrote it: Galician titles, a named harbour, a grandfather's notebook, one small joke about the wind. Keep that tone when you change it.

<img src="docs/divider.svg" alt="" width="100%">

## The imagery pipeline

`raw/` holds ten photographs and the album-art sources. `scripts/build-assets.mjs` renders, from those:

- four sizes per album cover (`240 / 700 / 1200 / 1400` wide, WebP),
- five photographic sizes, a poster, a social card,
- the three press mastheads as ink and bone variants.

It uses **Sharp** (libvips) to rasterise the SVG artwork, so the covers stay sharp and the repository stays small — the whole `public/` folder is about 3.5 MB. Run it again after replacing a photograph; nothing else needs rebuilding.

<img src="docs/divider.svg" alt="" width="100%">

## The sound of it

`lib/audio.ts` is a small physical model of an upright piano, not a sample player:

- **The string.** Forty partials per note follow the stretched series `f(n) = n·f₀·√(1 + B·n²)`, so the bass is noticeably inharmonic while the treble is close to true. Amplitudes fall as `n^-1.32` and are comb-filtered by the hammer's striking point — the reason a piano sounds hollow at the octave.
- **The unisons.** Two or three strings per note, detuned by fractions of a cent and spread slightly across the stereo field, so every note beats gently against itself.
- **The hammer.** A short burst of filtered noise at the attack, plus a sub-octave thump under C3 where the wound bass strings live.
- **The damper.** Let go of a key and the felt falls: a fast exponential to silence whose speed depends on the register. Hold the key and the note rings for its full `t60`, between 0.75 s at the top and 14 s at the bottom.
- **The room.** A convolution reverb built from a generated impulse response — a stone house with a wooden floor. No sample file.
- **The clock.** A 60 ms look-ahead scheduler keeps the timing off `setTimeout`, and a seeded xorshift generator means the same track always plays the same phrase.

The keyboard and the previews play through separate buses, so pausing a track never silences the keys. Everything starts on a real gesture, so no browser ever blocks it.

<img src="docs/divider.svg" alt="" width="100%">

## Motion and scroll

| Effect | Where | Notes |
|---|---|---|
| `mm-escribe` | hero title | clip-path reveal, 2.2 s |
| `mm-kenburns` | hero and film slides | 22 s alternate slow zoom |
| `mm-gira` / `discTurn` | discs | 18 s loop, and a scroll-linked 540° turn |
| `revelar` | most sections | intersection-observer reveal, staggered |
| `respira`, `pulso-play` | badges, play button | 6 s and 2.6 s breathing loops |
| `ensobrando` | the letter | fold → flap → seal → fly off, 2.45 s |
| `acuse-*` | after sending | the reply card and its rubber stamp |

Every one of them has a `prefers-reduced-motion` fallback: animations stop, transforms reset, the letter appears already open.

<img src="docs/divider.svg" alt="" width="100%">

## Sections and anchors

| Anchor | Section |
|---|---|
| — | hero, platform row |
| `#tres-formas` | three ways in |
| `#escuchar` | listen |
| `#cine` | film |
| `#discos` | both album spreads |
| `#pack` | bundle |
| `#prensa` | press |
| `#carta` | the letter |
| `#avisos` | newsletter |

The header, the menu, the mobile bar and the in-page links all use these, so renaming one in `site.links` is enough.

<img src="docs/divider.svg" alt="" width="100%">

## Accessibility and performance

- Semantic landmarks, one `h1`, labelled sections; the menu and the drawer trap focus and close on `Esc`.
- Every control is a real `button`, `a`, `input` or `select` — the keyboard, the tracklist and the letter work with a keyboard alone.
- All imagery has `alt` text or is explicitly decorative; the canvases carry `role="img"` and a description.
- Fonts are self-hosted through `next/font`, so there is no layout shift and no request to Google.
- Zero third-party scripts, zero trackers, zero cookie banners. First load is about 128 kB of JS, gzipped by your host.

<img src="docs/divider.svg" alt="" width="100%">

## Deploy it

**Vercel / Netlify / Cloudflare Pages** — connect the repository, keep the defaults (`npm run build`, output `out`). Done.

**GitHub Pages** — the export needs a base path when it is served from `/<repo>/`:

```js
// next.config.mjs
output: 'export',
basePath: '/your-repo-name',
assetPrefix: '/your-repo-name/',
```

then build and publish `out/` (or let an Action do it).

**Anywhere else** — `out/` is a folder of HTML, CSS, fonts and images. Drag it onto any static host.

<img src="docs/divider.svg" alt="" width="100%">

## Licence

**MIT** — use it for a client, for yourself, for a friend's band. Attribution is welcome, not required. The photographs, album art and copy are original to this template and carry the same licence; replace them with your own before you ship, and the site becomes yours.

## Credits

- Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Karla](https://fonts.google.com/specimen/Karla), [Caveat](https://fonts.google.com/specimen/Caveat) — SIL Open Font License.
- Built with [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com).
- Imagery rendered with [Sharp](https://sharp.pixelplumbing.com).
- Design and code: **Estudio Aldán** — a workshop name, a fiction, a good excuse.

<div align="center">

<img src="docs/divider.svg" alt="" width="100%">

<sub>If this template saves you a fortnight, put a record on. That is the whole licence fee.</sub>

</div>

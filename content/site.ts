/**
 * site.ts — every word, price and link on the page lives here.
 * Edit this file and the whole site follows. No searching through components.
 */

export const site = {
  lang: 'en',
  artist: {
    name: 'Nuria Aldán',
    shortName: 'Nuria',
    place: 'Cedeira',
    region: 'A Coruña, Galicia',
    email: 'hola@nurialdan.com',
    replyTime: 'She answers herself · 24–48 h',
    line: 'Piano, strings and wind — from a harbour on the north coast.',
  },

  nav: {
    section: 'Music',
    cinema: 'In cinemas',
    albums: 'Albums',
    listen: 'Listen',
    concerts: 'Concerts',
    film: 'Film',
    buy: 'Buy',
    buyShort: 'Buy',
    language: { code: 'ES', title: 'Ver en español' },
  },

  links: {
    home: '/',
    albums: '#discos',
    listen: '#escuchar',
    bundle: '#pack',
    film: '#cine',
    concerts: '#conciertos',
    press: '#prensa',
    letter: '#carta',
    newsletter: '#avisos',
    language: '/',
    label: 'More platforms',
    labelHref: 'https://album.link',
    privacy: '#carta',
    legal: '#carta',
    credits: { label: 'Developed by', name: 'Estudio Aldán', href: 'https://example.com' },
  },

  hero: {
    eyebrow: 'Nuria Aldán · New album · 20.11.2026',
    title: 'Caderno das mareas',
    subtitle:
      'Her grandfather’s tide notebook, a harbour at dawn, and sixteen pieces for piano and strings.',
    cd: { label: 'Signed and dedicated CD', note: 'Out now · signed and dedicated' },
    buy: 'Buy signed · €20',
    themeChips: [
      { id: 'caderno-1', label: 'Caderno das mareas' },
      { id: 'caderno-3', label: 'Noite de garda' },
    ],
    cinema: { label: 'In cinemas:', theme: '‘Noite de garda’', film: 'in ‘A derradeira marea’', href: '#cine' },
    listenInFull: 'Listen in full',
  },

  cinema: {
    eyebrow: 'Now in cinemas',
    title: 'Her theme in ‘A derradeira marea’',
    body:
      '‘Noite de garda’ is the piece Nuria wrote for Xurxo Pena’s first feature — three minutes of piano over a harbour at dawn. It closes the new album: signed and dedicated, if you like.',
    cta: 'Discover the story →',
    pressLabel: 'In the press',
  },

  ways: {
    eyebrow: 'Her music',
    title: 'Three ways to experience it',
    cards: [
      {
        kicker: 'Listen',
        text: 'A minute of every track, here. The whole album, wherever you listen.',
        href: '#escuchar',
      },
      {
        kicker: 'Gift it',
        text: 'Signed and dedicated to whoever you choose. Both albums, €30.',
        href: '#pack',
      },
      {
        kicker: 'In concert',
        text: 'Piano, string quartet and wind, in halls, churches and festivals.',
        href: '#conciertos',
      },
    ],
  },

  listen: {
    eyebrow: 'Listen',
    title: 'Two albums. One tide.',
    body:
      'Press play and the lights go down. A minute of every track here; the whole album on your platform.',
    note:
      'A few tracks play their first minute here; the whole album is on Spotify, where your listen counts. ‘Preamar’, ‘Caderno I’ and ‘Caderno II’ are only on the CD — you can hear them in full here.',
    nowPlaying: 'Now playing',
    spotifyCta: 'Listen to it in full on',
    albumOne: 'Caderno das mareas',
    albumTwo: 'Auga queda',
  },

  film: {
    eyebrow: 'Film composer',
    lines: [
      'She writes for film, short films and documentaries.',
      '‘Noite de garda’, for Xurxo Pena’s ‘A derradeira marea’.',
      'Piano, strings and wind — recorded live, against the picture.',
      'If you have a story, write to her.',
    ],
    cta: 'Write to her',
    secondary: 'Her theme in ‘A derradeira marea’',
  },

  albums: [
    {
      id: 'caderno',
      slug: 'caderno-das-mareas',
      eyebrow: 'New album · Out now',
      title: 'Caderno das mareas',
      year: 2026,
      tracks: 16,
      price: 20,
      accent: '204, 139, 61',
      cover: '/media/caderno',
      description:
        'The notebook her grandfather Xosé kept through thirty years of tides, read out loud and turned into music. Sixteen pieces recorded in a stone house above the harbour, with piano, string quartet and wind.',
      features: [
        'Signed and dedicated by Nuria',
        'Booklet with the notebook pages and the credits',
        'With ‘Preamar’ and the two ‘Caderno’ pieces, only on the CD',
      ],
      buy: 'Buy signed',
      see: 'See the album',
      bundleLine: 'both for €30',
    },
    {
      id: 'auga',
      slug: 'auga-queda',
      eyebrow: 'First album · 2023',
      title: 'Auga queda',
      year: 2023,
      tracks: 12,
      price: 20,
      accent: '222, 160, 172',
      cover: '/media/auga',
      description:
        'Twelve pieces about the river she grew up beside: a mill wheel, a stone bridge, the sound of a valley in February. Her first record, and still the one people ask for at concerts.',
      features: ['Digipack CD with booklet', 'In a bundle with ‘Caderno das mareas’ for €30'],
      buy: 'Buy',
      see: 'See the album',
      bundleLine: 'both for €30',
    },
  ],

  bundle: {
    eyebrow: 'The bundle · both albums',
    title: 'Take both home',
    body:
      '‘Caderno das mareas’ and ‘Auga queda’, signed by Nuria. Two albums about water: her grandfather’s notebook and the river of her childhood. A gift with a story in it.',
    price: 30,
    was: 40,
    save: 10,
    cta: 'Buy the signed bundle',
    note: 'Each album on its own: €20',
    fine: 'Both signed and dedicated by Nuria.',
  },

  press: {
    eyebrow: 'In the press',
    title: 'Her music in the press',
    read: 'Read the article (in Galician)',
    items: [
      {
        outlet: 'correo',
        name: 'O Correo do Norte',
        quote:
          'Nuria Aldán converte o caderno de mareas do seu avó nun disco que abraia: piano, corda e vento cunha verdade que non se aprende',
        href: 'https://example.com/correo',
        date: '13.10.2026',
      },
      {
        outlet: 'diario',
        name: 'Diario da Ría',
        quote:
          '‘Caderno das mareas’, o segundo traballo de Nuria Aldán, gravouse entre Cedeira e Santiago cun cuarteto de corda e un vello piano de cola',
        href: 'https://example.com/diario',
        date: '14.10.2026',
      },
      {
        outlet: 'aturuxo',
        name: 'Revista Aturuxo',
        quote:
          'A pianista de Cedeira estrea en Madrid ‘A derradeira marea’, o primeiro filme de Xurxo Pena, cun tema que xa soa en todos os faladoiros',
        href: 'https://example.com/aturuxo',
        date: '06.10.2026',
      },
    ],
  },

  letter: {
    eyebrow: 'Write to her',
    title: 'Let’s talk',
    body:
      'A concert, music for a film, an idea, a question… Tell her about it and she will answer herself.',
    body2: 'Like the letters in the notebook, but the other way round: this time, you write to her.',
    greeting: 'Dear Nuria,',
    about: [
      { value: 'concierto', label: 'a concert' },
      { value: 'cine', label: 'music for film or advertising' },
      { value: 'otro', label: 'something else' },
    ],
    signOff: 'All the best,',
    sealInitials: 'NA',
    send: 'Send the letter',
    directEmail: 'Prefer to email her directly?',
    controller:
      'Data controller: Nuria Aldán. Purpose: to answer your letter. Your details are not shared with third parties. You can access, correct or ask for them to be deleted by writing to hola@nurialdan.com.',
    stampPlace: 'CEDEIRA · 2026 · A CORUÑA ·',
    thanks: 'Thank you — the letter is on its way. She answers within a day or two.',
    envelopeNote: 'Sealing the letter…',
  },

  newsletter: {
    eyebrow: 'Updates',
    title: 'Hear about concerts and new music',
    body: 'And on 20 November, when ‘Caderno das mareas’ comes out. A few emails a year, only about music.',
    placeholder: 'Your email',
    cta: 'Keep me posted',
    consent:
      'I’d like to hear about Nuria Aldán’s concerts and new music. You can unsubscribe in every email.',
    more: 'More information in the',
    privacy: 'privacy policy',
    done: 'You’re on the list. See you in November.',
  },

  cart: {
    title: 'Your order',
    empty: 'Your basket is empty.',
    keepListening: 'Keep listening',
    subtotal: 'Subtotal',
    checkout: 'Send the order by email',
    remove: 'Remove',
    shipping: 'Signed by hand and posted from Cedeira. Shipping calculated by email.',
    added: 'Added to your order',
  },

  footer: {
    logoAlt: 'Nuria Aldán',
    title: 'Shall we talk about music?',
    body: 'Concerts, music for film and advertising, albums and events. She answers herself.',
    write: 'Write to me',
    direct: 'or directly:',
    explore: 'Explore',
    follow: 'Follow',
    legal: 'Legal',
    exploreLinks: [
      { label: 'Music', href: '#escuchar' },
      { label: 'Film music', href: '#cine' },
      { label: 'Concerts', href: '#conciertos' },
      { label: 'Shop', href: '#pack' },
      { label: 'Commissions', href: '#carta' },
      { label: 'Teaching', href: '#carta' },
      { label: 'Press', href: '#prensa' },
      { label: 'About', href: '#carta' },
      { label: 'Notebook', href: '#carta' },
      { label: 'Contact', href: '#carta' },
    ],
    legalLinks: [
      { label: 'Legal notice', href: '#carta' },
      { label: 'Terms of sale', href: '#carta' },
      { label: 'Privacy', href: '#carta' },
      { label: 'Cookies', href: '#carta' },
    ],
    rights: 'All rights reserved.',
    place: 'Cedeira · Galicia',
  },

  /* ---------------------------------------------------------------- audio */
  /* All previews are generated live in the browser (Web Audio), so the
     template ships no audio files. Swap `demo` for real files if you like. */
  tracks: {
    caderno: [
      { preview: true, n: 1, title: 'Preamar', tag: 'CD only', len: '0:58', sec: 58, root: 57, mode: 'minor', tempo: 62 },
      { n: 2, title: 'Corda de rede', len: '3:12', sec: 60, root: 60, mode: 'dorian', tempo: 70 },
      { preview: true, n: 3, title: 'Noite de garda', tag: 'Single', len: '3:41', sec: 60, root: 55, mode: 'minor', tempo: 58 },
      { n: 4, title: 'Sal na boca', len: '2:48', sec: 60, root: 62, mode: 'major', tempo: 76 },
      { n: 5, title: 'O oficio', len: '4:06', sec: 60, root: 53, mode: 'dorian', tempo: 64 },
      { n: 6, title: 'Marexada', len: '2:33', sec: 60, root: 59, mode: 'minor', tempo: 84 },
      { preview: true, n: 7, title: 'Caderno I', tag: 'CD only', len: '1:04', sec: 64, root: 52, mode: 'major', tempo: 52 },
      { n: 8, title: 'Auga de devalo', len: '3:26', sec: 60, root: 57, mode: 'dorian', tempo: 72 },
      { n: 9, title: 'Corda de rede (reprise)', len: '1:18', sec: 60, root: 60, mode: 'dorian', tempo: 56 },
      { preview: true, n: 10, title: 'Lúa de marzo', tag: 'Voz', len: '3:58', sec: 60, root: 50, mode: 'minor', tempo: 60 },
      { n: 11, title: 'Sete mareas', len: '2:51', sec: 60, root: 58, mode: 'major', tempo: 78 },
      { n: 12, title: 'Berce de area', len: '3:07', sec: 60, root: 55, mode: 'minor', tempo: 54 },
      { n: 13, title: 'Baixamar', len: '2:24', sec: 60, root: 63, mode: 'dorian', tempo: 74 },
      { preview: true, n: 14, title: 'Caderno II', tag: 'CD only', len: '0:47', sec: 47, root: 52, mode: 'major', tempo: 50 },
      { n: 15, title: 'A casa do redeiro', len: '3:33', sec: 60, root: 56, mode: 'minor', tempo: 66 },
      { preview: true, n: 16, title: 'Derradeira marea', len: '4:52', sec: 60, root: 53, mode: 'minor', tempo: 52 },
    ],
    auga: [
      { n: 1, title: 'Nace un río', len: '2:14', sec: 60, root: 60, mode: 'major', tempo: 72 },
      { n: 2, title: 'O muíño', len: '3:02', sec: 60, root: 57, mode: 'dorian', tempo: 80 },
      { preview: true, n: 3, title: 'Auga queda', tag: 'Single', len: '3:24', sec: 60, root: 55, mode: 'minor', tempo: 62 },
      { n: 4, title: 'Ponte vella', len: '2:41', sec: 60, root: 62, mode: 'major', tempo: 70 },
      { n: 5, title: 'Neve no alto', len: '3:55', sec: 60, root: 52, mode: 'minor', tempo: 56 },
      { preview: true, n: 6, title: 'Voz de abaixo', tag: 'Voz', len: '4:12', sec: 60, root: 50, mode: 'minor', tempo: 58 },
      { n: 7, title: 'Canle', len: '2:08', sec: 60, root: 59, mode: 'dorian', tempo: 78 },
      { n: 8, title: 'Pracer de auga', len: '3:37', sec: 60, root: 56, mode: 'major', tempo: 66 },
      { n: 9, title: 'A presa', len: '2:56', sec: 60, root: 54, mode: 'minor', tempo: 74 },
      { n: 10, title: 'Cuncas', len: '3:18', sec: 60, root: 61, mode: 'dorian', tempo: 68 },
      { n: 11, title: 'Río abaixo', len: '4:03', sec: 60, root: 57, mode: 'minor', tempo: 76 },
      { preview: true, n: 12, title: 'Mar de fondo', len: '5:11', sec: 60, root: 48, mode: 'minor', tempo: 48 },
    ],
  },

  platforms: {
    album: {
      spotify: 'https://open.spotify.com',
      apple: 'https://music.apple.com',
      youtube: 'https://music.youtube.com',
      amazon: 'https://music.amazon.com',
      deezer: 'https://www.deezer.com',
      tidal: 'https://listen.tidal.com',
    },
    social: {
      instagram: 'https://www.instagram.com',
      youtube: 'https://www.youtube.com',
      tiktok: 'https://www.tiktok.com',
      facebook: 'https://www.facebook.com',
      linkedin: 'https://www.linkedin.com',
    },
  },
} as const;

export type AlbumId = keyof typeof site.tracks;
export type Track = (typeof site.tracks)[AlbumId][number];

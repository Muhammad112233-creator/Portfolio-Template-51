import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ivory — text on dark */
        hueso: '#EDE7DE',
        /* the dark room, tinted warm by .mundo-calido */
        sala: 'rgb(var(--sala) / <alpha-value>)',
        /* the ochre thread */
        hilo: 'rgb(var(--hilo) / <alpha-value>)',
        /* ink on paper */
        tinta: '#171512',
        humo: '#6B655C',
        papel: 'rgb(var(--papel) / <alpha-value>)',
      },
      fontFamily: {
        titular: ['var(--f-titular)', 'Georgia', 'serif'],
        texto: ['var(--f-texto)', 'system-ui', 'sans-serif'],
        mano: ['var(--f-mano)', 'Segoe Script', 'cursive'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      transitionTimingFunction: {
        suave: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;

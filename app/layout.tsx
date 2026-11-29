import type { Metadata, Viewport } from 'next';
import { Fraunces, Karla, Caveat } from 'next/font/google';
import './globals.css';

const titular = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--f-titular',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
});

const texto = Karla({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--f-texto',
  display: 'swap',
});

const mano = Caveat({
  subsets: ['latin'],
  variable: '--f-mano',
  display: 'swap',
});

const title = 'Music — “Caderno das mareas” and “Auga queda”, by Nuria Aldán';
const description =
  'The music of Nuria Aldán: her new album “Caderno das mareas” (20 November 2026), signed and dedicated, and the instrumental album “Auga queda” (2023).';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title,
  description,
  applicationName: 'Nuria Aldán',
  authors: [{ name: 'Nuria Aldán' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Music — Nuria Aldán',
    description,
    url: '/',
    siteName: 'Nuria Aldán',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Music — Nuria Aldán' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Music — Nuria Aldán',
    description,
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F2EEE7' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0908' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${titular.variable} ${texto.variable} ${mano.variable}`}>
      <body className="font-texto antialiased">{children}</body>
    </html>
  );
}

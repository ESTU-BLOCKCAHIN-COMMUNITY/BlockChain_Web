import { Archivo, Instrument_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// Self-hosted via next/font: no render-blocking request to Google, fonts are
// preloaded and size-adjusted fallbacks avoid layout shift.
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});
const instrumentSans = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'ESTÜ Blockchain',
  description: 'ESTÜ Blockchain: Eskişehir Teknik Üniversitesi blokzincir ve yazılım geliştirici topluluğu.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${archivo.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

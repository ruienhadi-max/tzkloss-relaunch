import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { fontVars } from '@/lib/fonts';
import Footer from '@/components/layout/Footer';
import ActionBar from '@/components/layout/ActionBar';
import JsonLd from '@/components/JsonLd';
import { praxisSchema } from '@/lib/schema';
import { SITE } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Therapiezentrum Uta Kloss — Physio- und Ergotherapie in Mühlhausen',
    template: '%s | Therapiezentrum Kloss Mühlhausen',
  },
  applicationName: 'Therapiezentrum Uta Kloss GbR',
  authors: [{ name: 'Therapiezentrum Uta Kloss GbR' }],
  formatDetection: { telephone: true, address: false, email: false },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#12332A',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`no-js ${fontVars}`}>
      <head>
        {/* Entfernt die no-js-Klasse, bevor die Seite malt. Verhindert, dass
            Reveal-Elemente kurz sichtbar sind und dann verschwinden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.remove('no-js')`,
          }}
        />
      </head>
      <body className="has-actionbar">
        <a className="skip" href="#inhalt">Zum Inhalt springen</a>
        {children}
        <Footer />
        <ActionBar />
        <JsonLd data={praxisSchema} />
        <script src="/js/site.js" defer />
      </body>
    </html>
  );
}

import { ViewTransition } from 'react';
import { Plus_Jakarta_Sans, Figtree } from 'next/font/google';
import Masthead from '@/components/Masthead';
import Colophon from '@/components/Colophon';
import FloatChat from '@/components/FloatChat';
import { site } from '@/config/site';
import './globals.css';

const head = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap', variable: '--f-head' });
const text = Figtree({ subsets: ['latin'], display: 'swap', variable: '--f-text' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#1E1626' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${text.variable}`}>
      <body>
        <a className="bz-skip" href="#main">Skip to the content</a>
        <Masthead />
        <main id="main">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Colophon />
        <FloatChat />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Lato, Open_Sans } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-lato',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Actus Verto – Management Consulting',
  description:
    'Specialists in business transformation for professional services firms. We navigate complexity so you can build what matters most.',
  openGraph: {
    title: 'Actus Verto – Management Consulting',
    description:
      'Specialists in business transformation for professional services firms.',
    url: 'https://www.actusverto.com',
    siteName: 'Actus Verto',
    locale: 'en_GB',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lato.variable} ${openSans.variable}`}>
      <body style={{ fontFamily: 'var(--font-open-sans, Open Sans), sans-serif' }}>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <Script
          type="text/javascript"
          id="hs-script-loader"
          async
          defer
          src="//js-eu1.hs-scripts.com/145180573.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

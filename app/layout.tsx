import type { Metadata, Viewport } from 'next';
import { Open_Sans, Michroma, Syncopate, Cormorant_Garamond, Lora, EB_Garamond } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-opensans',
});

const michroma = Michroma({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-michroma',
});

const syncopate = Syncopate({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-syncopate',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

// Matches the merchant brand's own type system (Axiom One Research): Lora for display
// headings, EB Garamond as the body/default face. Michroma is kept, but only for the giant
// low-opacity background watermark treatment — never for running headings.
const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lora',
});

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-ebgaramond',
});

export const viewport: Viewport = {
  themeColor: '#060b18',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

const description =
  'Axiomone Payments is a secure hosted payment page for independent research-supply and specialty businesses. Every checkout names who you are paying before you pay.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Axiomone Payments — Secure payment pages for verified businesses',
    template: '%s | Axiomone Payments',
  },
  description,
  applicationName: 'Axiomone Payments',
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: 'finance',
  // Email addresses, phone numbers and street addresses in the copy are left as plain text.
  formatDetection: { email: false, telephone: false, address: false },
  // The payment page's address carries a payment reference, so it must not leak in a Referer header.
  referrer: 'strict-origin-when-cross-origin',
  // The whole site is kept out of search results: a noindex tag here, the same directive as an
  // X-Robots-Tag header on every response (next.config.mjs), and no sitemap.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
  },
  openGraph: {
    type: 'website',
    siteName: 'Axiomone Payments',
    title: 'Axiomone Payments — Secure payment pages for verified businesses',
    description,
    url: SITE.url,
    locale: 'en_US',
  },
  // The preview image comes from app/opengraph-image.tsx and is reused for the card below.
  twitter: {
    card: 'summary_large_image',
    title: 'Axiomone Payments — Secure payment pages for verified businesses',
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.legalName,
        url: SITE.url,
        email: SITE.supportEmail,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description,
        publisher: { '@id': `${SITE.url}/#organization` },
        inLanguage: 'en-US',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${openSans.variable} ${michroma.variable} ${syncopate.variable} ${cormorant.variable} ${lora.variable} ${ebGaramond.variable}`}
    >
      <body className="min-h-screen font-sans text-ivory bg-ink selection:bg-bronze selection:text-ivory">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ivory"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

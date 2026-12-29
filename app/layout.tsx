import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import { SITE_CONFIG } from '@/lib/config';
import { getOrganizationSchema, getWebsiteSchema } from '@/lib/schema';
import { LanguageProvider } from '@/lib/i18n/context';
import { CookieConsentProvider } from '@/components/CookieConsentProvider';
import CookieConsentBanner from '@/components/CookieConsentBanner';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — #1 Rated Premium USA & Global IPTV Streaming | 4K UHD & Anti-Freeze`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    'Experience uncompressed 4K UHD streaming with iptvltd. Over 25,000+ live USA and worldwide channels, NFL, NBA, MLB, Premier League, live PPV, and 120,000+ VOD movies & series. Instant setup in under 5 minutes.',
  keywords: [
    'iptvltd',
    'iptvltd.com',
    'www.iptvltd.com',
    'best iptv service usa',
    'usa iptv provider',
    'iptv streaming 4k',
    'anti freeze iptv',
    'live sports iptv',
    'nfl streaming iptv',
    'firestick iptv',
    'smart tv iptv',
    'tivimate iptv',
    'ibo player iptv',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} — Premium USA & Worldwide 4K IPTV Streaming`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: `${SITE_CONFIG.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Premium 4K IPTV Streaming`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Premium USA & Worldwide 4K IPTV Streaming`,
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en" dir="ltr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#EDEDED" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen bg-[#ededed] text-slate-900 flex flex-col selection:bg-[#6e3da291] selection:text-white" suppressHydrationWarning>
        <LanguageProvider>
          <CookieConsentProvider>
            <Header />
            <main className="flex-1 w-full min-w-0 overflow-x-clip pb-16 md:pb-0">{children}</main>
            <MobileBottomNav />
            <WhatsAppFloatingButton />
            <CookieConsentBanner />
            <Footer />
          </CookieConsentProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

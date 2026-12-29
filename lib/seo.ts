import { Metadata } from 'next';
import { SITE_CONFIG } from './config';

const APP_URL = SITE_CONFIG.url;

function clampMetaDescription(raw?: string): string {
  const text = (raw || SITE_CONFIG.description).replace(/\s+/g, ' ').trim();
  if (text.length <= 158) return text;
  const cut = text.slice(0, 155);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:!?-]+$/, '')}...`;
}

export function constructMetadata({
  title,
  description,
  canonical,
  ogImage = '/og-image.png',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
} = {}): Metadata {
  const cleanTitle = title
    ? title.replace(new RegExp(`\\s*\\|\\s*${SITE_CONFIG.name}.*`, 'i'), '').trim()
    : `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
  const fullDescription = clampMetaDescription(description);
  const canonicalUrl = canonical
    ? `${APP_URL}${canonical.startsWith('/') ? canonical : `/${canonical}`}`
    : APP_URL;

  const ogTitle = `${cleanTitle} | ${SITE_CONFIG.name}`;

  return {
    title: cleanTitle,
    description: fullDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-US': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: {
      title: ogTitle,
      description: fullDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: ogImage.startsWith('http') ? ogImage : `${APP_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: fullDescription,
      images: [ogImage.startsWith('http') ? ogImage : `${APP_URL}${ogImage}`],
    },
  };
}

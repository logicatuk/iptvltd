import React from 'react';
import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { constructMetadata } from '@/lib/seo';
import { getFaqSchema, getProductSchema } from '@/lib/schema';
import { getCatalogMovies, getCatalogSeries } from '@/lib/tmdb';
import { TRANSLATIONS } from '@/lib/i18n/translations';

export const metadata: Metadata = constructMetadata({
  title: 'iptvltd — Premium USA, UK & Global 4K IPTV Streaming Service',
  description:
    'Cut cable bills by 85%. Stream 25,000+ live channels and 120,000+ 4K VOD movies & series across Fire TV, Smart TVs, Apple TV, Android, and mobile. 24-hour free trial & plans from $10.99.',
  canonical: '/',
});

export default async function HomePage() {
  const productSchema = getProductSchema();
  const homeFaqSchema = getFaqSchema(
    TRANSLATIONS.en.homeConversion.faqs.map((item, idx) => ({
      id: `home-faq-${idx}`,
      question: item.q,
      answer: item.a,
      category: 'General',
    }))
  );
  const [movies, series] = await Promise.all([getCatalogMovies(), getCatalogSeries()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HomeClient initialMovies={movies} initialSeries={series} />
    </>
  );
}

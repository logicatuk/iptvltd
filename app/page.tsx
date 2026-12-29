import React from 'react';
import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { constructMetadata } from '@/lib/seo';
import { getProductSchema } from '@/lib/schema';
import { getCatalogMovies, getCatalogSeries } from '@/lib/tmdb';

export const metadata: Metadata = constructMetadata({
  title: 'iptvltd — Premium USA, UK & Global 4K IPTV Streaming Service',
  description:
    'Cut cable bills by 85%. Stream 47,000+ live 4K channels and 120,000+ movies & series on any TV. Try our 24-hour free trial or 1-Year Best Offer at $67/yr.',
  canonical: '/',
});

export default async function HomePage() {
  const productSchema = getProductSchema();
  const [movies, series] = await Promise.all([getCatalogMovies(), getCatalogSeries()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <HomeClient initialMovies={movies} initialSeries={series} />
    </>
  );
}

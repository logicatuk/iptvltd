import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getCatalogSeries } from '@/lib/tmdb';
import SeriesClient from './SeriesClient';

export const metadata: Metadata = constructMetadata({
  title: 'TV Series | Stream Trending Shows, Full Seasons & Drama',
  description:
    'Binge complete TV series from HBO, Netflix, AMC, FX and more. Enjoy uncompressed HD and 4K streams with real-time episode synchronization.',
  canonical: '/series',
});

export default async function SeriesCatalogPage() {
  const series = await getCatalogSeries();
  return <SeriesClient initialSeries={series} />;
}

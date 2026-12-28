import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getCatalogMovies } from '@/lib/tmdb';
import MoviesClient from './MoviesClient';

export const metadata: Metadata = constructMetadata({
  title: 'Movies Catalog — Watch Latest Blockbusters & 4K Cinema',
  description:
    'Explore an extensive movie catalog featuring 4K UHD streaming, official trailers, full cast credits, and top-rated cinema across all genres.',
  canonical: '/movies',
});

export default async function MoviesPage() {
  const movies = await getCatalogMovies();
  return <MoviesClient initialMovies={movies} />;
}

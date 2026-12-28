import React from 'react';
import type { Metadata } from 'next';
import FootballClient from './FootballClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Live Football & Sports Center — Schedules, Channels & 4K Streams',
  description:
    'Watch live Premier League, Champions League, La Liga, Serie A, NBA, NFL, and UFC events in uncompressed 4K UHD with zero-buffer sports streams and full match schedules.',
  canonical: '/football',
});

export default function FootballPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Live Sports', url: `${SITE_CONFIG.url}/football` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FootballClient />
    </>
  );
}

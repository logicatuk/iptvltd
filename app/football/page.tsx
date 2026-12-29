import React from 'react';
import type { Metadata } from 'next';
import FootballClient from './FootballClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Live Football & Sports Center — Schedules, Channels & 4K Streams',
  description:
    'Stream live NFL, NBA, Premier League, Champions League, La Liga, Serie A & UFC PPV in 4K 60FPS with full live schedules and anti-freeze CDN routing.',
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

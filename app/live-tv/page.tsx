import React from 'react';
import type { Metadata } from 'next';
import LiveTvClient from './LiveTvClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Live TV & EPG Schedule — 25,000+ UK, USA & Global HD/4K Channels',
  description:
    'Browse the real-time EPG TV guide and 25,000+ live international channels across Sports, Movies, News, Entertainment, Kids, and Documentaries in 4K & FHD.',
  canonical: '/live-tv',
});

export default function LiveTVPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Live TV & EPG', url: `${SITE_CONFIG.url}/live-tv` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LiveTvClient />
    </>
  );
}

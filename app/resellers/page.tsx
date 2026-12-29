import React from 'react';
import type { Metadata } from 'next';
import ResellersClient from './ResellersClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'IPTV Reseller Program & Partner Panel — Credit Packages',
  description:
    'Start your IPTV reseller business with iptvltd. Instant credit panel, 24H trial generator, multi-screen lines, and 24/7 partner engineering support.',
  canonical: '/resellers',
});

export default function ResellersPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Resellers', url: `${SITE_CONFIG.url}/resellers` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ResellersClient />
    </>
  );
}

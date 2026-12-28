import React from 'react';
import type { Metadata } from 'next';
import ResellersClient from './ResellersClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'IPTV Reseller Program & Partner Panel — Credit Packages',
  description:
    'Launch your own IPTV streaming business with iptvltd. Dedicated reseller control panel, instant credit top-ups, trial line generator, and 24/7 partner engineering support.',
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

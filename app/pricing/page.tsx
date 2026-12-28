import React from 'react';
import type { Metadata } from 'next';
import PricingClient from './PricingClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getProductSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'IPTV Pricing Plans (1 to 5 Connections) — Transparent USD Plans',
  description:
    'Compare iptvltd 1-month, 3-month, 6-month, and 12-month IPTV plans for 1 to 5 simultaneous connections starting at $10.99. Instant activation, 4K UHD & anti-freeze servers.',
  canonical: '/pricing',
});

export default function PricingPage() {
  const productSchema = getProductSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Pricing', url: `${SITE_CONFIG.url}/pricing` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PricingClient />
    </>
  );
}

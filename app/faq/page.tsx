import React from 'react';
import type { Metadata } from 'next';
import FaqClient from './FaqClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema } from '@/lib/schema';
import { FAQ_ITEMS } from '@/lib/faq';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Frequently Asked Questions (FAQ) & Help Center',
  description:
    'Answers to common questions about iptvltd subscriptions, multi-connection plans, Fire TV & Smart TV installation, payments, troubleshooting, and reseller panels.',
  canonical: '/faq',
});

export default function FAQPage() {
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'FAQ', url: `${SITE_CONFIG.url}/faq` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FaqClient />
    </>
  );
}

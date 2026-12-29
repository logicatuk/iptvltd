import React from 'react';
import type { Metadata } from 'next';
import PromotionClient from './PromotionClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'End-of-Year & New Year IPTV Promotion — Up to +3 Months Free',
  description:
    'Claim our limited End-of-Year & New Year 4K IPTV promotion: get 1 Year + 2 Bonus Months FREE (14 months total) for $67 ($4.79/mo) across Firestick, Smart TV, and Apple TV.',
  canonical: '/promotion',
});

export default function PromotionPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'End-of-Year Promotion', url: `${SITE_CONFIG.url}/promotion` },
  ]);

  const promoOfferSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'iptvltd End-of-Year 14-Month VIP 4K IPTV Bundle',
    description:
      'Limited End-of-Year & New Year offer: 1 Year subscription + 2 Bonus Months FREE (14 months total) with 25,000+ live channels and 120,000+ 4K VOD.',
    image: `${SITE_CONFIG.url}/og-image.png`,
    brand: {
      '@type': 'Brand',
      name: SITE_CONFIG.name,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: '67.00',
      availability: 'https://schema.org/InStock',
      url: `${SITE_CONFIG.url}/promotion`,
    },
  };

  const promoFaqSchema = getFaqSchema([
    {
      id: 'promo-1',
      category: 'Subscriptions',
      question: 'How do the End-of-Year bonus free months work?',
      answer:
        'When you claim a 6-month (+1 month free), 1-year (+2 months free), or 2-year (+3 months free) promotional bundle on /promotion, our provisioning team adds the extra bonus months directly to your account expiration date at zero extra charge.',
    },
    {
      id: 'promo-2',
      category: 'Subscriptions',
      question: 'Can I test the quality before claiming the New Year deal?',
      answer:
        'Yes. Click Test 24-Hour Free Trial First on the promotion page to evaluate 4K sports, local channels, and VOD on your own device before locking in the discounted bundle.',
    },
    {
      id: 'promo-3',
      category: 'Devices',
      question: 'Can I use the End-of-Year bundle on multiple TVs at home?',
      answer:
        'Yes — select 1, 2, 3, 4, or 5 simultaneous connections at the top of the /promotion page to cover every TV and phone in your household.',
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(promoOfferSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(promoFaqSchema) }}
      />
      <PromotionClient />
    </>
  );
}

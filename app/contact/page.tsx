import React from 'react';
import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Contact Support — 24/7 WhatsApp & Email Assistance',
  description:
    'Contact iptvltd customer support by email (Support@iptvltd.com), phone (+1-689-256-4737), or WhatsApp for instant activation, setup help, billing, and technical support.',
  canonical: '/contact',
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Contact', url: `${SITE_CONFIG.url}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient />
    </>
  );
}

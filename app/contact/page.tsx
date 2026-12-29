import React from 'react';
import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = constructMetadata({
  title: 'Contact Support — 24/7 WhatsApp & Email Assistance',
  description:
    'Contact iptvltd 24/7 support by WhatsApp (+1-689-256-4737), email (Support@iptvltd.com), or ticket for activation, Smart TV setup, and billing help.',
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

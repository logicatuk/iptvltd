import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import PrivacyClient from '@/components/PrivacyClient';

export const metadata: Metadata = constructMetadata({
  title: 'Privacy Policy | iptvltd',
  description: 'How iptvltd protects subscriber data, personal information, and ensures complete privacy and security.',
  canonical: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return <PrivacyClient />;
}

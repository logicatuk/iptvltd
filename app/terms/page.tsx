import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import TermsClient from '@/components/TermsClient';

export const metadata: Metadata = constructMetadata({
  title: 'CGV / Terms of Online Sale | iptvltd',
  description:
    'Terms and conditions of online sale (CGV) governing iptvltd subscriptions, free trials, pricing, refunds, and services.',
  canonical: '/terms',
});

export default function TermsPage() {
  return <TermsClient />;
}

import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import DisclaimerClient from '@/components/DisclaimerClient';

export const metadata: Metadata = constructMetadata({
  title: 'Disclaimer & Legal Compliance | iptvltd',
  description: 'Legal disclaimer, trademark notices, and third-party metadata compliance at iptvltd.',
  canonical: '/disclaimer',
});

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}

import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import DmcaClient from '@/components/DmcaClient';

export const metadata: Metadata = constructMetadata({
  title: 'DMCA Notice | iptvltd',
  description:
    'Digital Millennium Copyright Act (DMCA) takedown notice, designated compliance agent, and counter-notification procedures for iptvltd.',
  canonical: '/dmca',
});

export default function DmcaPage() {
  return <DmcaClient />;
}

import React from 'react';
import { Metadata } from 'next';
import InstallationGuidesClient from '@/components/InstallationGuidesClient';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Device Setup & Installation Guides | iptvltd IPTV',
  description:
    'Step-by-step setup guides for iptvltd on Amazon Firestick, Samsung & LG Smart TVs, Apple TV, Android TV, Windows, and Mac. Instant setup in under 2 minutes.',
  canonical: '/installation-guides',
});

export default function InstallationGuidesIndexPage() {
  return <InstallationGuidesClient />;
}

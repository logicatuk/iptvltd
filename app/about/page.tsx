import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = constructMetadata({
  title: 'About Us | iptvltd — Next-Gen 4K Live TV & Premium Streaming',
  description:
    'Learn about iptvltd: our dedicated 10Gbps North American edge infrastructure, anti-buffer streaming technology, and 24/7 dedicated customer support across the USA and worldwide.',
  canonical: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}

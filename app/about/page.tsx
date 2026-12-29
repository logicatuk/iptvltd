import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = constructMetadata({
  title: 'About Us | iptvltd — Next-Gen 4K Live TV & Premium Streaming',
  description:
    'About iptvltd: 10Gbps North American & European 4K streaming infrastructure, anti-freeze technology, and 24/7 live technical support worldwide.',
  canonical: '/about',
});

export default function AboutPage() {
  return <AboutClient />;
}

import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import CookieSettingsClient from '@/components/CookieSettingsClient';

export const metadata: Metadata = constructMetadata({
  title: 'Cookie Settings | iptvltd',
  description:
    'Manage your iptvltd cookie preferences and optional analytics consent settings.',
  canonical: '/cookie-policy',
});

export default function CookieSettingsPage() {
  return <CookieSettingsClient />;
}

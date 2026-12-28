import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import CookieSettingsClient from '@/components/CookieSettingsClient';

export const metadata: Metadata = constructMetadata({
  title: 'Cookie Policy & Cookie Settings | iptvltd',
  description:
    'Manage your iptvltd cookie preferences, Google Analytics consent, and browser storage settings.',
  canonical: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return <CookieSettingsClient />;
}

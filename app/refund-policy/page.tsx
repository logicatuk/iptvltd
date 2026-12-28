import React from 'react';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { constructMetadata } from '@/lib/seo';
import RefundClient from '@/components/RefundClient';

export const metadata: Metadata = constructMetadata({
  title: 'Refund & Satisfaction Guarantee Policy | iptvltd',
  description: 'Learn about iptvltd 7-day money-back guarantee, refund eligibility, and customer satisfaction pledge.',
  canonical: '/refund-policy',
});

export default function RefundPolicyPage() {
  return <RefundClient />;
}

import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import FreeTrialClient from './FreeTrialClient';

export const metadata: Metadata = constructMetadata({
  title: 'Free IPTV Trial 24-Hour: Instant Test on Firestick, Smart TV & Android',
  description:
    'Claim your instant 24-hour IPTV free trial. Test 25,000+ live 4K channels, NFL Sunday Ticket, NBA, and 120,000+ VOD movies with zero commitment. No credit card required.',
  canonical: '/free-trial',
  ogImage: '/logo-transparent.png',
});

export default function FreeTrialPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is the 24-hour IPTV trial really 100% free with no credit card?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Our 24-hour trial is completely free. We never ask for credit card numbers, billing information, or recurring contracts. You simply test our live channels and 4K stability risk-free.',
        },
      },
      {
        '@type': 'Question',
        name: 'How quickly will I receive my trial credentials?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Credentials are delivered within 2 to 5 minutes via WhatsApp or email. Our human technical support desk is online 24/7 to provision your Xtream Codes API credentials and guide your player setup.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I watch live sports, NFL, and PPV events during the trial?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. The 24-hour test line includes 100% unrestricted access to all 25,000+ channels, including NFL Sunday Ticket, NBA League Pass, Premier League, UEFA Champions League, and Pay-Per-View feeds in native 4K 60FPS.',
        },
      },
      {
        '@type': 'Question',
        name: 'What devices are compatible with the trial line?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The test line works seamlessly on Amazon Firestick 4K, Samsung Smart TV (Tizen), LG Smart TV (webOS), Apple TV 4K, iPhone, iPad, Android TV boxes (Nvidia Shield, Chromecast), and Windows/Mac computers.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FreeTrialClient />
    </>
  );
}

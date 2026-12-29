import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ChannelsClient from './ChannelsClient';

export const metadata: Metadata = constructMetadata({
  title: 'International IPTV Channels List — 20 Countries & 47,000+ Live Channels',
  description:
    'Browse 47,000+ live 4K international & local TV channels across 20 countries: USA (9,800), UK (4,100), Canada (3,800), India (3,600), Germany (3,000), France, Spain, Italy, Arab nations & LATAM.',
  canonical: '/channels',
  ogImage: '/og-image.png',
});

export default function ChannelsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Which countries are included in the iptvltd international channels list?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'iptvltd covers 20 flagship countries and regions: United States (9,800 channels), United Kingdom (4,100), Canada (3,800), India (3,600), Germany (3,000), France (2,600), Mexico (2,500), Brazil (2,400), Spain (2,200), Italy (2,000), Saudi Arabia (1,900), Turkey (1,900), UAE (1,500), Argentina (1,500), Egypt (1,450), Netherlands (1,400), Pakistan (1,400), Portugal (1,200), Sweden (1,000), and Morocco (1,000).',
        },
      },
      {
        '@type': 'Question',
        name: 'Are local US, UK, and home-country broadcast stations included?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. You get local broadcast networks (ABC, CBS, NBC, FOX, BBC, ITV, TF1, RAI, 2M Maroc, MBC, Globo, Telefe) alongside live 60FPS sports (NFL, NBA, Premier League, Champions League, UFC PPV) in 4K & FHD.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I test my home country channels with a free trial first?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Request a 24-hour free test line with zero commitment and no credit card required to test your local channels on Firestick, Smart TV, Apple TV, or mobile.',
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
      <ChannelsClient />
    </>
  );
}

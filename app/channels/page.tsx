import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ChannelsClient from './ChannelsClient';

export const metadata: Metadata = constructMetadata({
  title: 'Complete 25,000+ Live TV Channels & EPG Directory',
  description:
    'Search over 25,000+ live 4K channels across USA, UK, Canada, and global networks. Stream ESPN, Sky Sports, HBO, NFL RedZone, and local broadcast TV with zero buffering.',
  canonical: '/channels',
  ogImage: '/logo-transparent.png',
});

export default function ChannelsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What channels are included with a iptvltd IPTV subscription?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'iptvltd includes over 25,000+ live TV channels, including all major US broadcast networks (ABC, CBS, NBC, FOX, CW), complete live sports passes (NFL Sunday Ticket, NBA League Pass, MLB, NHL, Formula 1), UK channels (Sky Sports, TNT Sports, BBC, ITV), and premium movie networks (HBO, Showtime, Cinemax, Starz).',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you offer live sports in 4K 60FPS?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Major sporting events, Premier League, UEFA Champions League, NFL, and UFC Pay-Per-View feeds are broadcast in native 4K UHD and FHD at 60 frames per second to eliminate motion blur and ghosting.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I test the channels with a free trial before purchasing?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely. We offer a full 24-hour free test line with zero commitment and no credit card required. You can test all 25,000+ channels on your Firestick, Smart TV, or phone by requesting instant activation on WhatsApp.',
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

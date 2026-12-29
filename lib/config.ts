import { PricingPlan } from './types';

const getAppUrl = (): string => {
  const envUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL;
  if (!envUrl || envUrl.includes('fileName') || !envUrl.startsWith('http')) {
    return 'https://www.iptvltd.com';
  }
  return envUrl.replace(/\/+$/, '');
};

export const SITE_CONFIG = {
  name: 'iptvltd',
  legalName: 'iptvltd Media Services LLC',
  tagline: 'Premium Live TV & Streaming, Made Simple Across the USA & Worldwide',
  description:
    'Enjoy premium live TV, latest blockbuster movies, and top-rated series on your favorite compatible devices with flexible subscription plans, 4K quality, and instant setup.',
  url: getAppUrl(),
  address: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212',
  phone: '+1(689) 256-4737',
  phoneRaw: '+16892564737',
  whatsapp: '+1-689-256-4737',
  whatsappNumber: '16892564737',
  whatsappUrl: 'https://wa.me/16892564737',
  contactEmail: 'Support@iptvltd.com',
  salesEmail: 'Support@iptvltd.com',
  businessHours: '24/7 US & Global Technical Desk & Automated Provisioning',
  averageActivationTime: '5 – 15 Minutes',
  supportedDevices: [
    {
      name: 'Amazon Fire TV / Stick',
      icon: 'Tv',
      popularity: 'Downloader: 481220',
      url: 'https://iboplayer.com',
      downloaderCode: '481220',
    },
    {
      name: 'Android TV & Google TV',
      icon: 'Smartphone',
      popularity: 'Google Play Store',
      url: 'https://play.google.com/store/apps/details?id=com.ibpro.player',
    },
    {
      name: 'Apple TV (tvOS) & iOS',
      icon: 'Apple',
      popularity: 'Apple App Store',
      url: 'https://apps.apple.com/app/ibo-pro-player/id6449647925',
    },
    {
      name: 'Samsung & LG Smart TVs',
      icon: 'MonitorPlay',
      popularity: 'Samsung Store',
      url: 'https://www.samsung.com/es/tvs/smart-tv/',
    },
    {
      name: 'Windows & macOS',
      icon: 'Laptop',
      popularity: 'PC & Mac Web Player',
      url: 'https://iboplayer.com',
    },
    {
      name: 'MAG & Formuler Boxes',
      icon: 'HardDrive',
      popularity: 'Stalker Portal & M3U',
      url: 'https://iboplayer.com',
    },
  ],
  supportedPlayers: [
    { name: 'IBO Player', status: 'Official Recommended Partner', tier: 'Top Tier' },
    { name: 'TiviMate IPTV', status: 'Fully Supported', tier: 'Top Tier' },
    { name: 'IPTV Smarters Pro', status: 'Fully Supported', tier: 'Popular' },
    { name: 'XCIPTV Player', status: 'Fully Supported', tier: 'Popular' },
    { name: 'GSE Smart IPTV', status: 'Supported', tier: 'Legacy' },
  ],
  tmdbAttribution:
    'This product uses the TMDB API but is not endorsed or certified by TMDB. Film and television metadata and imagery are provided by The Movie Database.',
  guarantees: [
    {
      title: 'Rapid Automated Activation',
      desc: 'Get your M3U playlist & Xtream Codes credentials via email within 5 to 15 minutes of checkout.',
    },
    {
      title: 'Broad Device Compatibility',
      desc: 'Stream effortlessly across Firestick, Android TV, Apple TV, Smart TVs, and PC without extra hardware.',
    },
    {
      title: 'Anti-Freeze Technology',
      desc: 'Robust high-bandwidth content delivery network with multi-server failover for smooth streaming.',
    },
    {
      title: '24/7 Dedicated Support',
      desc: 'Our real technical support engineers are available day and night to assist with setup and inquiries.',
    },
  ],
};

export interface ConnectionTierOption {
  count: number;
  label: string;
}

export const CONNECTION_OPTIONS: ConnectionTierOption[] = [
  { count: 1, label: '1 Connection' },
  { count: 2, label: '2 Connections' },
  { count: 3, label: '3 Connections' },
  { count: 4, label: '4 Connections' },
  { count: 5, label: '5 Connections' },
];

export const CONNECTION_PRICING_MATRIX: Record<
  string,
  Record<number, { priceUsd: number; monthlyUsd: number; badge?: string }>
> = {
  'plan-1m': {
    1: { priceUsd: 10.99, monthlyUsd: 10.99, badge: 'Flexible Access' },
    2: { priceUsd: 19.99, monthlyUsd: 19.99, badge: 'Flexible Access' },
    3: { priceUsd: 26.99, monthlyUsd: 26.99, badge: 'Flexible Access' },
    4: { priceUsd: 33.99, monthlyUsd: 33.99, badge: 'Flexible Access' },
    5: { priceUsd: 40.99, monthlyUsd: 40.99, badge: 'Flexible Access' },
  },
  'plan-3m': {
    1: { priceUsd: 24.95, monthlyUsd: 8.32, badge: 'Popular Starter' },
    2: { priceUsd: 45.9, monthlyUsd: 15.3, badge: 'Popular Starter' },
    3: { priceUsd: 62.85, monthlyUsd: 20.95, badge: 'Popular Starter' },
    4: { priceUsd: 79.8, monthlyUsd: 26.6, badge: 'Popular Starter' },
    5: { priceUsd: 96.75, monthlyUsd: 32.25, badge: 'Popular Starter' },
  },
  'plan-6m': {
    1: { priceUsd: 39.93, monthlyUsd: 6.66, badge: 'Save 20%' },
    2: { priceUsd: 72.86, monthlyUsd: 12.14, badge: 'Save 21%' },
    3: { priceUsd: 98.79, monthlyUsd: 16.47, badge: 'Save 21%' },
    4: { priceUsd: 124.72, monthlyUsd: 20.79, badge: 'Save 22%' },
    5: { priceUsd: 150.65, monthlyUsd: 25.11, badge: 'Save 22%' },
  },
  'plan-12m': {
    1: { priceUsd: 67, monthlyUsd: 5.58, badge: 'Best Offer • Save 49%' },
    2: { priceUsd: 117.78, monthlyUsd: 9.82, badge: 'Best Offer • Save 50%' },
    3: { priceUsd: 161.67, monthlyUsd: 13.47, badge: 'Best Offer • Save 50%' },
    4: { priceUsd: 205.56, monthlyUsd: 17.13, badge: 'Best Offer • Save 50%' },
    5: { priceUsd: 249.45, monthlyUsd: 20.79, badge: 'Best Offer • Save 50%' },
  },
};

export function getPlanForConnections(plan: PricingPlan, connections: number): PricingPlan {
  const safeCount = Math.min(5, Math.max(1, connections));
  const tier = CONNECTION_PRICING_MATRIX[plan.id]?.[safeCount];
  if (!tier) return plan;

  const usd = tier.priceUsd;
  const connLabel = `${safeCount} ${safeCount === 1 ? 'Concurrent Connection' : 'Concurrent Connections'}`;

  return {
    ...plan,
    priceUsd: usd,
    priceEur: Number((usd * 0.92).toFixed(2)),
    priceGbp: Number((usd * 0.79).toFixed(2)),
    priceMad: Math.round(usd * 10),
    monthlyEquivalentUsd: tier.monthlyUsd,
    devicesCount: safeCount,
    badge: tier.badge || plan.badge,
    features: plan.features.map((feat) =>
      /Concurrent Connection|Simultaneous Active Connection/i.test(feat) ? connLabel : feat
    ),
  };
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-1m',
    name: '1 Month',
    periodMonths: 1,
    billingPeriodLabel: 'per month',
    priceMad: 110,
    priceUsd: 10.99,
    priceEur: 10.11,
    priceGbp: 8.68,
    monthlyEquivalentUsd: 10.99,
    devicesCount: 1,
    isPopular: false,
    badge: 'Flexible Access',
    features: [
      'Full Live TV Channel Lineup',
      'Extensive VOD Movies & Series Catalog',
      '4K, FHD & HD Stream Quality',
      'Electronic Program Guide (EPG)',
      '1 Concurrent Connection',
      '7-Day Catch-up TV (Selected Channels)',
      'Fast 15-Minute Activation',
      '24/7 Customer Support',
    ],
    ctaLabel: 'Get 1 Month Plan',
  },
  {
    id: 'plan-3m',
    name: '3 Months',
    periodMonths: 3,
    billingPeriodLabel: 'billed every 3 months',
    priceMad: 250,
    priceUsd: 24.95,
    priceEur: 22.95,
    priceGbp: 19.71,
    monthlyEquivalentUsd: 8.32,
    devicesCount: 1,
    isPopular: false,
    badge: 'Popular Starter',
    features: [
      'All 1-Month Plan Features',
      'Save 24% over Monthly Plan',
      'Full 4K / UHD Available Streams',
      'Fast Anti-Freeze Load Times',
      '1 Concurrent Connection',
      'M3U Playlist & Xtream Codes API',
      'Fast Activation & Full Setup Guides',
      'Priority Email Support',
    ],
    ctaLabel: 'Get 3 Months Plan',
  },
  {
    id: 'plan-6m',
    name: '6 Months',
    periodMonths: 6,
    billingPeriodLabel: 'billed every 6 months',
    priceMad: 400,
    priceUsd: 39.93,
    priceEur: 36.74,
    priceGbp: 31.54,
    monthlyEquivalentUsd: 6.66,
    devicesCount: 1,
    isPopular: false,
    badge: 'Save 20%',
    features: [
      'All 3-Month Plan Features',
      '1 Concurrent Connection',
      'Multi-Device Setup (Install anywhere)',
      'Complete Live TV + VOD Archive',
      'Real-time Dynamic EPG Guide',
      'Zero Throttling Server Nodes',
      'Express VIP Provisioning',
      'Priority 24/7 Live Desk Support',
    ],
    ctaLabel: 'Get 6 Months Plan',
  },
  {
    id: 'plan-12m',
    name: '1 Year',
    periodMonths: 12,
    billingPeriodLabel: 'billed annually',
    priceMad: 670,
    priceUsd: 67,
    priceEur: 61.64,
    priceGbp: 52.93,
    monthlyEquivalentUsd: 5.58,
    devicesCount: 1,
    isPopular: true,
    badge: 'Best Offer • Save 49%',
    features: [
      'All 1-Month Features Included',
      'Best Annual Offer ($5.58/mo • Save 49%)',
      '1 Concurrent Connection',
      'Premium 4K HDR & Dolby Audio Streams',
      'Dedicated High-Bandwidth Node',
      'Full Free Player Setup Assistance',
      'Free Playlist Migration & Updates',
      'VIP Priority Support & Instant Activation',
    ],
    ctaLabel: 'Get 1 Year Best Offer',
  },
];

export const COMPARISON_FEATURES = [
  { feature: 'Live TV Channels', m1: 'Included', m3: 'Included', m6: 'Included', m12: 'Included' },
  { feature: 'VOD Movies & TV Series', m1: 'Included', m3: 'Included', m6: 'Included', m12: 'Included' },
  { feature: 'Stream Quality (HD & FHD)', m1: 'Included', m3: 'Included', m6: 'Included', m12: 'Included' },
  { feature: 'True 4K UHD Streams', m1: 'Selected', m3: 'Included', m6: 'Included', m12: 'Included' },
  { feature: 'Simultaneous Devices', m1: '1 Device', m3: '1 Device', m6: '1 Device', m12: '1 Device' },
  { feature: 'Electronic Program Guide (EPG)', m1: 'Standard', m3: 'Real-time', m6: 'Real-time', m12: 'Real-time' },
  { feature: 'Catch-up TV', m1: '3 Days', m3: '7 Days', m6: '7 Days', m12: '14 Days' },
  { feature: 'Anti-Freeze Technology', m1: 'Standard', m3: 'Enhanced', m6: 'High-speed', m12: 'Dedicated Tier' },
  { feature: 'Setup Assistance', m1: 'Guides', m3: 'Guides + Email', m6: 'Priority Email', m12: 'VIP 1-on-1 Help' },
  { feature: 'Activation Time', m1: '< 15 mins', m3: '< 15 mins', m6: '< 10 mins', m12: 'Instant (< 5 mins)' },
];

export const TESTIMONIALS = [
  {
    name: 'David K.',
    country: 'United Kingdom',
    rating: 5,
    date: 'September 2026',
    comment:
      'Setup on IBO Player on my Samsung TV was completed in under 10 minutes following their tutorial. Crystal clear sports and zero buffering during peak weekend games.',
  },
  {
    name: 'Marc Lefebvre',
    country: 'Canada',
    rating: 5,
    date: 'August 2026',
    comment:
      'The movie library is updated constantly and the 4K stream quality looks brilliant on Apple TV 4K. By far the cleanest streaming experience I have tested.',
  },
  {
    name: 'Liam S.',
    country: 'Australia',
    rating: 5,
    date: 'September 2026',
    comment:
      'Great customer support. I had an issue locating my device MAC address on Fire TV Stick and their help desk resolved it immediately. Highly recommend the 12-month tier.',
  },
];

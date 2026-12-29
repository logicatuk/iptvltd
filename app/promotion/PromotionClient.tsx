'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Gift,
  Clock,
  Check,
  ShieldCheck,
  Zap,
  MessageSquare,
  Tv,
  Trophy,
  Film,
  CreditCard,
  Smartphone,
  Building2,
  Coins,
  ArrowRight,
  Flame,
} from 'lucide-react';
import ConnectionTabs from '@/components/ConnectionTabs';
import CheckoutModal from '@/components/CheckoutModal';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG, CONNECTION_PRICING_MATRIX } from '@/lib/config';
import { PricingPlan } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';

interface PromoOffer {
  id: string;
  basePlanId: 'plan-6m' | 'plan-12m';
  title: string;
  subtitle: string;
  bonusTag: string;
  ribbon?: string;
  isFeatured?: boolean;
  totalMonths: number;
  priceMultiplier?: number;
  features: string[];
  ctaText: string;
}

const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'promo-6m-bonus',
    basePlanId: 'plan-6m',
    title: '6 Months + 1 Month FREE',
    subtitle: '7 Months Total • New Year Starter',
    bonusTag: '+1 Month Free',
    totalMonths: 7,
    features: [
      '7 Full Months for the price of 6',
      '25,000+ Live US, UK & Global Channels',
      '120,000+ 4K UHD Movies & TV Series',
      'Full NFL, NBA, Premier League & UFC PPV',
      'Real-Time EPG + Catch-up TV',
      '5–15 Min Instant Activation',
    ],
    ctaText: 'Claim 7-Month Deal',
  },
  {
    id: 'promo-12m-bonus',
    basePlanId: 'plan-12m',
    title: '1 Year + 2 Months FREE',
    subtitle: '14 Months Total • #1 Year-End Best Offer',
    bonusTag: 'BEST OFFER • +2 Months Free',
    ribbon: 'END-OF-YEAR BEST OFFER • SAVE 56%',
    isFeatured: true,
    totalMonths: 14,
    features: [
      '14 Full Months for just $67 ($4.79/mo effective)',
      'Priority 10Gbps Anti-Freeze Sports Nodes',
      '25,000+ Live Channels + 120,000+ 4K VOD',
      'Full NFL RedZone, NBA, Champions League & PPV',
      'Free Setup Help on Firestick, Smart TV & Apple TV',
      '7-Day Money-Back Guarantee • Zero Auto-Renewal',
    ],
    ctaText: 'Claim Best Offer ($67 / 14 Mos)',
  },
  {
    id: 'promo-24m-bonus',
    basePlanId: 'plan-12m',
    title: '2 Years + 3 Months FREE',
    subtitle: '27 Months Total • Lock 2027–2029 Rate',
    bonusTag: '+3 Months Free',
    totalMonths: 27,
    priceMultiplier: 1.7,
    features: [
      '27 Full Months (~$4.22/mo effective)',
      'Price-Lock Protection Against 2027–2028 Hikes',
      'Dedicated VIP High-Bandwidth CDN Routing',
      'Works on Fire TV, Onn 4K, Samsung, LG & Apple TV',
      'Instant M3U & Xtream Codes Delivery',
      'VIP 24/7 Priority WhatsApp Desk',
    ],
    ctaText: 'Claim 27-Month VIP Deal',
  },
];

function getTimeLeft() {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  const diff = Math.max(0, endOfDay.getTime() - now.getTime());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { hours, minutes, seconds };
}

export default function PromotionClient() {
  const { currency, formatPrice } = useLanguage();
  const [connections, setConnections] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [countdown, setCountdown] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 11,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const initial = setTimeout(() => setCountdown(getTimeLeft()), 0);
    const timer = setInterval(() => {
      setCountdown(getTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
    };
  }, []);

  const buildPromoPlan = (offer: PromoOffer): PricingPlan => {
    const safeConn = Math.min(5, Math.max(1, connections));
    const tier = CONNECTION_PRICING_MATRIX[offer.basePlanId][safeConn];
    const baseUsd = tier.priceUsd;
    const finalUsd = offer.priceMultiplier
      ? Math.round(baseUsd * offer.priceMultiplier * 100) / 100
      : baseUsd;
    const monthlyEq = Number((finalUsd / offer.totalMonths).toFixed(2));

    return {
      id: `${offer.id}-${safeConn}`,
      name: `${offer.title} (End-of-Year Promo)`,
      periodMonths: offer.totalMonths,
      billingPeriodLabel: `${offer.totalMonths} months total coverage`,
      priceUsd: finalUsd,
      priceEur: Number((finalUsd * 0.92).toFixed(2)),
      priceGbp: Number((finalUsd * 0.79).toFixed(2)),
      priceMad: Math.round(finalUsd * 10),
      monthlyEquivalentUsd: monthlyEq,
      devicesCount: safeConn,
      isPopular: Boolean(offer.isFeatured),
      badge: offer.bonusTag,
      features: [
        `${safeConn} ${safeConn === 1 ? 'Concurrent Connection' : 'Concurrent Connections'}`,
        ...offer.features,
      ],
      ctaLabel: offer.ctaText,
    };
  };

  const payments = [
    { name: 'Credit / Debit Card', icon: CreditCard },
    { name: 'PayPal / Venmo', icon: Smartphone },
    { name: 'Apple & Google Pay', icon: Zap },
    { name: 'Cash App & Zelle', icon: Building2 },
    { name: 'Crypto USDT', icon: Coins },
    { name: '256-Bit SSL', icon: ShieldCheck },
  ];

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="min-h-screen pb-16">
      {/* 1. END-OF-YEAR VIP PROMO HERO */}
      <section className="relative bg-gradient-to-br from-[#0B0F19] via-[#1c1033] to-[#551e90] text-white pt-8 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(192,132,252,0.22),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto space-y-6">
          <div className="[&_nav]:text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumbs items={[{ label: 'Year-End Promotion' }]} />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-5 pt-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-extrabold tracking-wide text-[#f3e8ff] shadow-lg">
              <Gift className="w-4 h-4 text-[#c084fc]" />
              <span>END OF YEAR &amp; NEW YEAR VIP EVENT • LIMITED TIME BONUS MONTHS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12]">
              Lock In Your Best 4K Rate —{' '}
              <span className="bg-gradient-to-r from-[#c084fc] via-[#e9d5ff] to-white bg-clip-text text-transparent">
                Get Up to +3 Months FREE
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Celebrate the New Year with bonus months included free on multi-month plans. Enjoy 25,000+ live US &amp; global channels, NFL/NBA/UFC PPV, and 120,000+ 4K VOD starting at just <strong>$4.22/mo effective</strong>.
            </p>

            {/* Live Urgency Countdown */}
            <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-black/35 border border-white/20 backdrop-blur-md">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#e9d5ff]">
                <Clock className="w-4 h-4 text-[#c084fc] animate-pulse" />
                <span>Year-End Bonus Window Closes In:</span>
              </span>
              <div className="flex items-center gap-1.5 font-mono font-black text-sm sm:text-base text-white">
                <span className="px-2.5 py-1 rounded-lg bg-[#551e90] border border-white/20">
                  {pad(countdown.hours)}h
                </span>
                <span>:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#551e90] border border-white/20">
                  {pad(countdown.minutes)}m
                </span>
                <span>:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#551e90] border border-white/20">
                  {pad(countdown.seconds)}s
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href="#deals"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#551e90] hover:bg-[#f3e8ff] font-black text-sm sm:text-base shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Claim 14 Months for $67 ($4.79/mo)</span>
              </a>
              <Link
                href="/free-trial"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-[#c084fc]" />
                <span>Test 24-Hour Free Trial First</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROMOTIONAL BUNDLE CARDS */}
      <section id="deals" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xl flex flex-col items-center gap-4 text-center">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#551e90]">
              <Flame className="w-4 h-4" /> Step 1: Select Simultaneous Screens for Your Household
            </span>
            <p className="text-xs text-slate-600">
              Bonus months apply automatically across 1 to 5 simultaneous devices.
            </p>
          </div>
          <ConnectionTabs value={connections} onChange={setConnections} />
        </div>

        {/* 3 Deal Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch pt-2">
          {PROMO_OFFERS.map((offer) => {
            const promoPlan = buildPromoPlan(offer);
            const formatted = formatPrice(promoPlan);
            const isBest = Boolean(offer.isFeatured);

            return (
              <div
                key={offer.id}
                className={`relative flex flex-col rounded-2xl bg-white transition-all duration-300 p-6 sm:p-7 ${
                  isBest
                    ? 'border-2 border-[#551e90] shadow-2xl shadow-[#551e90]/20 lg:-translate-y-2'
                    : 'border border-slate-200 shadow-lg hover:border-[#6a3ba2]/50'
                }`}
              >
                {offer.ribbon && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#551e90] to-[#7c4dbd] text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider py-1 px-4 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{offer.ribbon}</span>
                  </div>
                )}

                <div className="mb-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#551e90]/10 text-[#551e90]">
                      <Gift className="w-3 h-3" /> {offer.bonusTag}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {connections} {connections === 1 ? 'Screen' : 'Screens'}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {offer.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 font-medium">{offer.subtitle}</p>
                </div>

                <div className="mb-6 pb-5 border-b border-slate-200">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-[#551e90]">
                      {formatted.symbol}
                    </span>
                    <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                      {formatted.amount}
                    </span>
                    <span className="ml-1.5 text-xs font-bold text-slate-500">
                      / {offer.totalMonths} months
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#551e90] mt-1.5">
                    Only ${promoPlan.monthlyEquivalentUsd?.toFixed(2)}/mo effective • Bonus Months Included Free
                  </p>
                </div>

                <ul className="space-y-3 mb-7 flex-1 text-xs sm:text-sm">
                  {promoPlan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-800">
                      <Check className="w-4 h-4 text-[#551e90] flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(promoPlan)}
                  className={`w-full py-3.5 px-4 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                    isBest
                      ? 'bg-gradient-to-r from-[#551e90] to-[#7c4dbd] hover:from-[#6a3ba2] hover:to-[#8d5cc9] text-white shadow-[#551e90]/35 hover:scale-[1.02]'
                      : 'bg-[#ededed] hover:bg-[#551e90] text-slate-900 hover:text-white border border-slate-300 hover:border-[#551e90]'
                  }`}
                >
                  <span>{offer.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-600 mt-3 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#551e90]" />
                  <span>Instant 5-Min Delivery • 7-Day Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Accepted Payments & Instant WhatsApp Help */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {payments.map((p, idx) => {
              const Icon = p.icon;
              return (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <Icon className="w-3.5 h-3.5 text-[#551e90]" />
                  <span>{p.name}</span>
                </span>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="text-base font-black text-slate-900">
                Want a Custom Multi-TV Family Quote or Extra Reseller Credits?
              </h3>
              <p className="text-xs text-slate-600">
                Message our 24/7 WhatsApp desk and mention code <strong>NEWYEAR2027</strong> for instant assistance.
              </p>
            </div>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hello iptvltd, I want to claim the End-of-Year Promotion (NEWYEAR2027) — 1 Year + 2 Months Free!')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Claim Promo on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* What Is Included Value Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
            <Trophy className="w-6 h-6 text-[#551e90]" />
            <h3 className="text-base font-black text-slate-900">All Live Sports &amp; PPV 60FPS</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              NFL Sunday Ticket &amp; RedZone, NBA Playoffs, Premier League, Champions League, UFC PPV &amp; Formula 1 included with zero blackouts.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
            <Film className="w-6 h-6 text-[#551e90]" />
            <h3 className="text-base font-black text-slate-900">120,000+ 4K Movies &amp; Series</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Updated daily with 2026 blockbuster cinema, complete series box sets, multi-language subtitles, and full US/UK/global channels.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
            <Tv className="w-6 h-6 text-[#551e90]" />
            <h3 className="text-base font-black text-slate-900">Every TV &amp; Player Supported</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Stream cleanly on Firestick 4K, Onn 4K Box, Samsung/LG Smart TV, Apple TV, Windows, Mac, and mobile via IBO Player, TiviMate, or Yestream.
            </p>
          </div>
        </div>
      </section>

      {selectedPlan && (
        <CheckoutModal
          plan={selectedPlan}
          currency={currency}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </div>
  );
}

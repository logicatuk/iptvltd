'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  CheckCircle2,
  Tv,
  Film,
  PlaySquare,
  ShieldCheck,
  Zap,
  ArrowRight,
  Headphones,
  Smartphone,
  Laptop,
  MonitorPlay,
  HardDrive,
  Apple,
  Star,
  ChevronRight,
  Flame,
  Trophy,
  MessageSquare,
  Building2,
  Receipt,
  CreditCard,
  Coins,
  Download,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import SeriesCard from '@/components/SeriesCard';
import ContentRow from '@/components/ContentRow';
import PricingCard from '@/components/PricingCard';
import CheckoutModal from '@/components/CheckoutModal';
import ConnectionTabs from '@/components/ConnectionTabs';
import { SITE_CONFIG, PRICING_PLANS, getPlanForConnections } from '@/lib/config';
import { CURATED_MOVIES, CURATED_SERIES } from '@/lib/catalog-data';
import { Movie, PricingPlan, Series } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';
import SportsCenter from '@/components/SportsCenter';

export default function HomePage({
  initialMovies = CURATED_MOVIES,
  initialSeries = CURATED_SERIES,
}: {
  initialMovies?: Movie[];
  initialSeries?: Series[];
}) {
  const moviesList = initialMovies.length > 0 ? initialMovies : CURATED_MOVIES;
  const seriesList = initialSeries.length > 0 ? initialSeries : CURATED_SERIES;
  const { lang, currency, isRTL, t } = useLanguage();
  const [connections, setConnections] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const featuredSports = [
    {
      id: 'nfl',
      name: 'NFL & Super Bowl',
      subtitle: 'Live 4K Ultra HD • All Games & RedZone',
      image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800&auto=format&fit=crop&q=80',
      badge: 'Live & Exclusive',
      href: '/live-tv',
    },
    {
      id: 'ucl',
      name: t.sports.ucl,
      subtitle: t.sports.uclSub,
      image: '/10009.webp',
      badge: t.sports.liveBadge,
      href: '/live-tv',
    },
    {
      id: 'nba',
      name: 'NBA League Pass & Playoffs',
      subtitle: 'Every Game Live in 60FPS 4K & FHD',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=80',
      badge: '4K Ultra HD',
      href: '/live-tv',
    },
    {
      id: 'epl',
      name: t.sports.epl,
      subtitle: t.sports.eplSub,
      image: '/10001.webp',
      badge: 'FHD & 4K',
      href: '/live-tv',
    },
  ];

  const usPayments = [
    { name: 'Credit / Debit Card', desc: 'Visa, MasterCard, Amex', icon: CreditCard },
    { name: 'PayPal / Venmo', desc: '1-Click Buyer Protection', icon: Smartphone },
    { name: 'Apple & Google Pay', desc: 'Instant Biometric Checkout', icon: Zap },
    { name: 'Cash App & Zelle', desc: 'Fast USD Transfers', icon: Building2 },
    { name: 'Crypto USDT', desc: 'TRC-20 & ERC-20 Instant', icon: Coins },
    { name: '256-Bit SSL', desc: 'Bank-Grade Security', icon: ShieldCheck },
  ];

  // Verified testimonials localized per selected language
  const testimonialsList = [
    {
      text: t.testimonials.rev1Text,
      author: t.testimonials.rev1Author,
      location: t.testimonials.rev1Loc,
      rating: 5,
    },
    {
      text: t.testimonials.rev2Text,
      author: t.testimonials.rev2Author,
      location: t.testimonials.rev2Loc,
      rating: 5,
    },
    {
      text: t.testimonials.rev3Text,
      author: t.testimonials.rev3Author,
      location: t.testimonials.rev3Loc,
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. HERO SECTION & HERO SEARCH */}
      <section className="relative w-full min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center pt-8 sm:pt-14 pb-16 px-4 sm:px-6 lg:px-8 bg-[#0B0F19] overflow-hidden">
        {/* Cinematic Backdrop Image (hiroweb.jpg) with Dark Gradients */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hiroweb.jpg"
            alt="iptvltd IPTV — Premium 4K Live TV, Sports & Streaming Showcase"
            fill
            priority
            className="object-cover object-center opacity-50 sm:opacity-55"
          />
          {/* Radial & linear overlays for clear background visibility + crisp text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/85 via-[#0B0F19]/65 to-[#0B0F19]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(85,30,144,0.28),transparent_75%)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Live Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c084fc] animate-pulse" />
            <span className="font-bold text-white">{t.hero.badge}</span>
          </div>

          {/* H1 Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.2] sm:leading-[1.15] drop-shadow-md">
            {t.hero.titleLine1}{' '}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#a875e6] to-white bg-clip-text text-transparent">
              {t.hero.titleGradient}
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            {t.hero.description}
          </p>

          {/* Hero Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#551e90] to-[#6a3ba2] hover:from-[#6a3ba2] hover:to-[#7b49b8] text-white font-black text-base transition-all shadow-xl shadow-[#551e90]/40 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-white" />
              <span>{t.hero.primaryCta}</span>
            </a>

            <Link
              href="/free-trial"
              className="group w-full sm:w-auto px-7 py-4 rounded-xl bg-white/95 hover:bg-[#551e90] text-slate-900 hover:text-white font-bold text-base transition-all border border-white/30 hover:border-[#6a3ba2] flex items-center justify-center gap-2 shadow-lg"
            >
              <Zap className="w-5 h-5 text-[#551e90] group-hover:text-white transition-colors" />
              <span>{t.homeConversion.freeTrialCta}</span>
            </Link>
          </div>

          <div className="pt-1">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white underline underline-offset-4 decoration-[#c084fc]/70 hover:decoration-white transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#c084fc]" />
              <span>{t.homeConversion.whatsappHelp}</span>
            </a>
          </div>

          {/* Trust Checklist below CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-4 text-xs sm:text-sm text-slate-200 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#c084fc]" /> {t.hero.trust1}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#c084fc]" /> {t.hero.trust2}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#c084fc]" /> {t.hero.trust3}
            </span>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 text-center">
            <div className="p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/20 shadow-lg">
              <p className="text-xl sm:text-2xl font-black text-[#551e90]">{t.hero.statChannels}</p>
              <p className="text-[11px] text-slate-600 mt-0.5">{t.hero.statChannelsLabel}</p>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/20 shadow-lg">
              <p className="text-xl sm:text-2xl font-black text-slate-900">{t.hero.statVod}</p>
              <p className="text-[11px] text-slate-600 mt-0.5">{t.hero.statVodLabel}</p>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/20 shadow-lg">
              <p className="text-xl sm:text-2xl font-black text-amber-600">{t.hero.statUptime}</p>
              <p className="text-[11px] text-slate-600 mt-0.5">{t.hero.statUptimeLabel}</p>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/20 shadow-lg">
              <p className="text-xl sm:text-2xl font-black text-[#6a3ba2]">{t.hero.statActivation}</p>
              <p className="text-[11px] text-slate-600 mt-0.5">{t.hero.statActivationLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REGIONAL HIGHLIGHT & GLOBAL PAYMENT METHODS */}
      <section className="py-12 bg-gradient-to-b from-slate-50 to-white border-y border-[#551e90]/15 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-xs text-[#551e90] font-bold">
                <span>{t.homeConversion.networkBadge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                {t.homeConversion.networkTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.homeConversion.networkDesc}
              </p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-[#551e90] font-semibold">
                <Trophy className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>{t.homeConversion.networkSports}</span>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#551e90]" />
                <span>{t.homeConversion.paymentsTitle}</span>
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {usPayments.map((p, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-xs">
                    <p className="font-bold text-slate-900">{p.name}</p>
                    <p className="text-[10px] text-slate-600">{p.desc}</p>
                  </div>
                ))}
              </div>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-xs font-black text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.homeConversion.paymentsCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SPORTS & TOURNAMENTS */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#551e90] mb-1">
                <Flame className="w-4 h-4" /> {t.sports.liveBadge}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t.sports.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {t.sports.subtitle}
              </p>
            </div>

            <Link
              href="/live-tv"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-[#5b318d] px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 transition-all"
            >
              <span>{t.sports.viewSchedule}</span>
              <ChevronRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {featuredSports.map((sport) => (
              <Link
                key={sport.id}
                href="/live-tv"
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={sport.image}
                    alt={`${sport.name} Live 4K Sports Streaming on iptvltd IPTV`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-black/80 text-[#FFB800] border border-slate-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {sport.badge}
                  </span>
                </div>

                <div className="p-3.5 flex flex-col justify-between flex-1 bg-gradient-to-b from-slate-50 to-white">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-400 transition-colors line-clamp-1">
                      {sport.name}
                    </h3>
                    <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-1">
                      {sport.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 group-hover:underline flex items-center gap-1">
                      <span>{t.sports.watchLive}</span>
                      <ChevronRight className={`w-3 h-3 ${isRTL ? 'rotate-180' : ''}`} />
                    </span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      4K UHD
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 LIVE SPORTS CENTER (Football-Data.org v4 Widget) */}
      <SportsCenter />

      {/* 4. TRENDING MOVIES SECTION */}
      <ContentRow
        title={t.nav.movies}
        subtitle={t.catalog.moviesSubtitle}
        viewAllLink="/movies"
      >
        {moviesList.map((movie) => (
          <div key={movie.id} className="w-[160px] sm:w-[200px] md:w-[220px] flex-shrink-0 snap-start">
            <MovieCard movie={movie} />
          </div>
        ))}
      </ContentRow>

      {/* 6. POPULAR SERIES SECTION */}
      <ContentRow
        title={t.nav.series}
        subtitle={t.catalog.seriesSubtitle}
        viewAllLink="/series"
      >
        {seriesList.map((series) => (
          <div key={series.id} className="w-[160px] sm:w-[200px] md:w-[220px] flex-shrink-0 snap-start">
            <SeriesCard series={series} />
          </div>
        ))}
      </ContentRow>

      {/* 6.5 HOW IT WORKS + CABLE SAVINGS ANCHOR */}
      <section className="py-14 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 3-Step Onboarding */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-xs font-bold text-[#551e90]">
                <Zap className="w-3.5 h-3.5" />
                <span>{t.homeConversion.howItWorksBadge}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t.homeConversion.howItWorksTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {t.homeConversion.howItWorksSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: t.homeConversion.step1Title,
                  desc: t.homeConversion.step1Desc,
                  icon: Sparkles,
                },
                {
                  title: t.homeConversion.step2Title,
                  desc: t.homeConversion.step2Desc,
                  icon: Zap,
                },
                {
                  title: t.homeConversion.step3Title,
                  desc: t.homeConversion.step3Desc,
                  icon: Tv,
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-[#ededed]/60 border border-slate-200 space-y-3 hover:border-[#551e90]/35 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#551e90] text-white flex items-center justify-center shadow-md shadow-[#551e90]/25">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cable Savings Value Anchor */}
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0B0F19] via-[#1c1033] to-[#551e90] p-6 sm:p-8 lg:p-10 text-white shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-2 text-center lg:text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider text-[#e9d5ff]">
                  {t.homeConversion.cableBadge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                  {t.homeConversion.cableTitle}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#c084fc]">
                  {t.homeConversion.cableSavings}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-center flex flex-col justify-center">
                  <p className="text-xs text-slate-300">{t.homeConversion.cableOldLabel}</p>
                  <p className="text-xl sm:text-2xl font-black text-rose-300 line-through mt-1">
                    {t.homeConversion.cableOldPrice}
                  </p>
                </div>
                <a
                  href="#pricing"
                  className="p-4 rounded-2xl bg-white text-slate-900 border-2 border-[#c084fc] text-center flex flex-col justify-center hover:scale-[1.02] transition-transform shadow-xl"
                >
                  <p className="text-xs font-bold text-[#551e90]">{t.homeConversion.cableNewLabel}</p>
                  <p className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {t.homeConversion.cableNewPrice}
                  </p>
                  <span className="text-[11px] font-bold text-[#551e90] mt-1 underline">
                    {t.homeConversion.cableCta} &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section id="pricing" className="py-16 sm:py-20 bg-[#ededed] border-t border-slate-300/70 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#551e90]">
                {t.pricing.badge}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                {t.pricing.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                {t.pricing.subtitle}
              </p>
            </div>
            <div className="pt-2 flex justify-center">
              <ConnectionTabs value={connections} onChange={setConnections} />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-[11px] sm:text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-[#551e90] flex-shrink-0" />
              <span>{t.homeConversion.guaranteeBadge}</span>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_PLANS.map((basePlan) => {
              const plan = getPlanForConnections(basePlan, connections);
              return (
                <PricingCard
                  key={`${plan.id}-${connections}`}
                  plan={plan}
                  currency={currency}
                  onSelectPlan={(p) => setSelectedPlan(p)}
                />
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="text-xs sm:text-sm font-bold text-[#551e90] hover:text-[#6a3ba2] hover:underline"
            >
              {t.pricing.compareTitle} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 8. STREAM ON ANY DEVICE YOU OWN (DIRECT DOWNLOAD & STORE LINKS) */}
      <section className="py-14 sm:py-18 bg-[#ededed] border-t border-slate-300/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.devices.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {t.devices.subtitle}
            </p>
          </div>

          {/* Device & App Store Logos Bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mb-10 px-4 py-4 rounded-2xl bg-slate-50 border border-slate-200">
            {[
              { src: '/fire-tv.svg', alt: 'Amazon Fire TV', w: 56, h: 30 },
              { src: '/samsung.svg', alt: 'Samsung Smart TV', w: 80, h: 24 },
              { src: '/lg.svg', alt: 'LG Smart TV', w: 58, h: 26 },
              { src: '/google-tv.svg', alt: 'Google TV', w: 32, h: 26 },
              { src: '/apple-tv.svg', alt: 'Apple TV', w: 62, h: 28 },
              { src: '/roku.svg', alt: 'Roku TV', w: 62, h: 24 },
              { src: '/google-play.svg', alt: 'Google Play', w: 26, h: 26 },
              { src: '/app-store.svg', alt: 'Apple App Store', w: 26, h: 26 },
              { src: '/microsoft.svg', alt: 'Microsoft Windows', w: 26, h: 26 },
            ].map((logo) => (
              <div
                key={logo.src}
                className="flex items-center justify-center h-9 px-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs"
                title={logo.alt}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.w}
                  height={logo.h}
                  className="h-5 sm:h-6 w-auto object-contain"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SITE_CONFIG.supportedDevices.map((dev, idx) => {
              const isFireTV = dev.downloaderCode !== undefined;
              const deviceName =
                idx === 0
                  ? t.devices.firestick
                  : idx === 1
                    ? t.devices.androidTv
                    : idx === 2
                      ? t.devices.appleTv
                      : idx === 3
                        ? t.devices.smartTv
                        : idx === 4
                          ? t.devices.pcMac
                          : idx === 5
                            ? t.devices.magBox
                            : dev.name;

              const deviceLogos: { src: string; alt: string }[] =
                idx === 0
                  ? [{ src: '/fire-tv.svg', alt: 'Fire TV' }]
                  : idx === 1
                    ? [
                      { src: '/google-tv.svg', alt: 'Google TV' },
                      { src: '/google-play.svg', alt: 'Google Play' },
                    ]
                    : idx === 2
                      ? [
                        { src: '/apple-tv.svg', alt: 'Apple TV' },
                        { src: '/app-store.svg', alt: 'App Store' },
                      ]
                      : idx === 3
                        ? [
                          { src: '/samsung.svg', alt: 'Samsung' },
                          { src: '/lg.svg', alt: 'LG' },
                        ]
                        : idx === 4
                          ? [{ src: '/microsoft.svg', alt: 'Windows & Mac' }]
                          : [{ src: '/roku.svg', alt: 'Roku & Streaming Boxes' }];

              return (
                <Link
                  key={idx}
                  href="/installation-guides/ibo-player"
                  className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#6a3ba2] hover:bg-[#6e3da291] transition-all flex flex-col justify-between space-y-4 hover:-translate-y-1 shadow-sm hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className="h-12 px-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 group-hover:scale-105 transition-transform shadow-xs">
                      {deviceLogos.map((logo) => (
                        <Image
                          key={logo.src}
                          src={logo.src}
                          alt={logo.alt}
                          width={64}
                          height={28}
                          className="h-6 w-auto object-contain"
                        />
                      ))}
                    </div>
                    <span className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 group-hover:text-[#6a3ba2] transition-colors">
                      <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-white transition-colors">
                      {deviceName}
                    </h3>
                    {isFireTV ? (
                      <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#6a3ba2]/10 group-hover:bg-white/20 border border-[#6a3ba2]/30 group-hover:border-white/30 text-[#6a3ba2] group-hover:text-white font-mono font-bold text-xs transition-colors">
                        <span>{t.devices.codeLabel}</span>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600 group-hover:text-white/90 mt-1 transition-colors">
                        {dev.popularity}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-200 group-hover:border-white/25 flex items-center justify-between text-xs font-bold text-[#6a3ba2] group-hover:text-white transition-colors">
                    <span className="flex items-center gap-1.5">
                      <Download className="w-3.5 h-3.5" />
                      {isFireTV ? (lang === 'ar' ? 'تطبيق Downloader' : 'Downloader App') : t.devices.installApp}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. REAL CUSTOMER TESTIMONIALS */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.testimonials.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsList.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-600">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFB800]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic">
                    &quot;{item.text}&quot;
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-bold text-slate-900">{item.author}</span>
                  <span className="text-[#551e90] font-semibold">{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9.5 QUICK FAQ OBJECTION HANDLER */}
      <section className="py-14 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-xs font-bold text-[#551e90]">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.homeConversion.faqBadge}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.homeConversion.faqTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {t.homeConversion.faqSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {t.homeConversion.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#ededed]/50 border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-bold text-sm sm:text-base text-slate-900 hover:text-[#551e90] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#551e90] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/faq"
              className="text-xs sm:text-sm font-bold text-[#551e90] hover:text-[#6a3ba2] hover:underline"
            >
              {t.homeConversion.faqViewAll} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERTING CTA */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white text-center px-4 relative overflow-hidden border-t border-[#551e90]/20">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06] bg-repeat z-0"
          style={{
            backgroundImage: `url('/backrond.png')`,
            backgroundSize: '400px auto',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(85,30,144,0.10),transparent_70%)] z-0"
          aria-hidden="true"
        />
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-[#551e90]/15 text-[#551e90] flex items-center justify-center mx-auto shadow-lg shadow-[#551e90]/20">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            {t.cta.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#551e90] to-[#6a3ba2] text-white font-black text-base shadow-xl shadow-[#551e90]/30 hover:scale-[1.02] transition-all"
            >
              <span>{t.cta.button}</span>
              <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </a>

            <Link
              href="/free-trial"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border border-slate-300 hover:border-[#551e90] text-slate-900 hover:text-[#551e90] font-bold text-base transition-colors"
            >
              <Zap className="w-4 h-4 text-[#551e90]" />
              <span>{t.homeConversion.freeTrialCta}</span>
            </Link>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#551e90]/10 border border-[#551e90]/25 text-[#551e90] font-bold text-base hover:bg-[#551e90]/20 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.common.whatsappChat}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Checkout Modal */}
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

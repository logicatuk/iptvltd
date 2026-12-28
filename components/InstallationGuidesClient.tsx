'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Tv, Smartphone, Apple, MonitorPlay, ChevronRight, Clock, ShieldCheck, Zap, MessageSquare } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/lib/i18n/context';
import { GUIDES_PAGE_I18N, getTranslatedGuides } from '@/lib/i18n/guides-translations';
import { SITE_CONFIG } from '@/lib/config';

export default function InstallationGuidesClient() {
  const { lang, isRTL } = useLanguage();
  const texts = GUIDES_PAGE_I18N[lang] || GUIDES_PAGE_I18N.ar;
  const guides = getTranslatedGuides(lang);

  const getDeviceIcon = (slug: string) => {
    switch (slug) {
      case 'ibo-player':
      case 'smart-tv':
        return <Tv className="w-5 h-5 text-emerald-400" />;
      case 'firestick':
        return <MonitorPlay className="w-5 h-5 text-emerald-400" />;
      case 'android':
        return <Smartphone className="w-5 h-5 text-emerald-400" />;
      case 'apple-tv':
        return <Apple className="w-5 h-5 text-emerald-400" />;
      default:
        return <Tv className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: texts.breadcrumbsGuides }]} />

        {/* Page Header */}
        <div className="mt-6 mb-12 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-400 font-bold">
            <BookOpen className="w-4 h-4" />
            <span>{texts.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {texts.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {texts.description}
          </p>
        </div>

        {/* IBO Player Featured Guide Box */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-50 to-white border-2 border-emerald-500/30 mb-14 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-500 text-white shadow-lg">
              <Zap className="w-3.5 h-3.5" />
              <span>{texts.featuredBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
              {texts.featuredTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {texts.featuredDesc}
            </p>
            <div className="pt-2">
              <Link
                href="/installation-guides/ibo-player"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white text-xs sm:text-sm font-black shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
              >
                <span>{texts.featuredCta}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="mb-6 space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {texts.allGuidesHeading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {texts.allGuidesSubtitle}
          </p>
        </div>

        {/* All Device Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/installation-guides/${guide.slug}`}
              className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500/40 transition-all hover:-translate-y-1 flex flex-col justify-between space-y-4 shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-2 font-bold text-slate-900">
                    {getDeviceIcon(guide.slug)}
                    <span>{guide.category}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    <span>{guide.durationMinutes} {texts.durationMins}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-400 transition-colors leading-snug">
                  {guide.shortTitle || guide.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {guide.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-emerald-400">
                <span>{texts.readGuide}</span>
                <ChevronRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
              </div>
            </Link>
          ))}
        </div>

        {/* Help & WhatsApp Activation Banner */}
        <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#6a3ba2]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#f6f1fc]/60 via-white to-white z-0"
            aria-hidden="true"
          />
          <div className="relative z-10 flex-1 space-y-2 text-center lg:text-left rtl:lg:text-right">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {texts.needHelpTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {texts.needHelpDesc}
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-shrink-0">
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#6a3ba2] to-[#8d5cc9] hover:from-[#5b318d] hover:to-[#7c4dbd] text-white font-black text-xs sm:text-sm text-center shadow-lg shadow-[#6a3ba2]/25 transition-transform hover:scale-[1.02] whitespace-nowrap"
            >
              {texts.subscribeCta}
            </Link>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hello iptvltd, I need help with installation')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-[#ededed] hover:bg-[#6e3da291] text-slate-900 hover:text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 transition-colors border border-slate-300 hover:border-[#6a3ba2] whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span>{texts.whatsappCta}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

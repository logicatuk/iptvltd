'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Server, Globe2, Sparkles, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';
import { ABOUT_I18N } from '@/lib/i18n/pages-translations';

export default function AboutClient() {
  const { lang, isRTL } = useLanguage();
  const texts = ABOUT_I18N[lang] || ABOUT_I18N.ar;

  return (
    <div className="min-h-screen py-6 sm:py-10 relative overflow-hidden">
      {/* Moroccan Islamic Geometric Pattern Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.09] bg-repeat z-0"
        style={{
          backgroundImage: `url('/backrond.png')`,
          backgroundSize: '400px auto',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(16,185,129,0.12),transparent_70%)] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs items={[{ label: texts.breadcrumbs }]} />

        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-400 font-bold">
            <Globe2 className="w-3.5 h-3.5 text-amber-600" />
            <span>{texts.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {texts.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {texts.subtitle}
          </p>
        </div>

        {/* Mission & Values */}
        <section className="p-8 rounded-3xl bg-white border border-slate-200 space-y-4 backdrop-blur-sm shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">{texts.whoWeAreTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {texts.whoWeAreP1}
          </p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {texts.whoWeAreP2}
          </p>
        </section>

        {/* Infrastructure & Anti-Freeze Commitment */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {texts.infraTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 backdrop-blur-sm hover:border-emerald-500/30 transition-colors">
              <Server className="w-8 h-8 text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-900">{texts.infra1Title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {texts.infra1Desc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 backdrop-blur-sm hover:border-teal-400/30 transition-colors">
              <ShieldCheck className="w-8 h-8 text-teal-400" />
              <h3 className="text-lg font-bold text-slate-900">{texts.infra2Title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {texts.infra2Desc}
              </p>
            </div>
          </div>
        </section>

        {/* Content Licensing & Responsibility */}
        <section className="p-8 rounded-3xl bg-white border border-slate-200 space-y-4 backdrop-blur-sm shadow-xl">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <span>{texts.licensingTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {texts.licensingP1}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {texts.licensingP2}{' '}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-emerald-400 hover:underline">
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </section>

        {/* TMDB Notice */}
        <section className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600 backdrop-blur-sm">
          <h4 className="font-bold text-slate-900">{texts.tmdbTitle}</h4>
          <p className="leading-relaxed">
            {texts.tmdbDesc}
          </p>
        </section>

        {/* CTA */}
        <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-50 to-white border-2 border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left rtl:sm:text-right">
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>iptvltd</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {texts.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg">
              {texts.ctaDesc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-shrink-0">
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-xs sm:text-sm text-center shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
            >
              {texts.ctaButton}
            </Link>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 transition-colors border border-emerald-500/30"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{texts.ctaWhatsApp}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

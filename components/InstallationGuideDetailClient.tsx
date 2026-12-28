'use client';

import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Clock,
  Sparkles,
  ChevronRight,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Zap,
  ArrowLeft,
  MessageSquare,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useLanguage } from '@/lib/i18n/context';
import { GUIDES_PAGE_I18N, getTranslatedGuide } from '@/lib/i18n/guides-translations';
import { GuideItem } from '@/lib/types';
import { SITE_CONFIG } from '@/lib/config';

interface GuideDetailClientProps {
  slug: string;
  initialGuide: GuideItem;
}

export default function InstallationGuideDetailClient({ slug, initialGuide }: GuideDetailClientProps) {
  const { lang, isRTL } = useLanguage();
  const texts = GUIDES_PAGE_I18N[lang] || GUIDES_PAGE_I18N.ar;
  const guide = getTranslatedGuide(slug, lang) || initialGuide;

  const difficultyTranslations: Record<string, Record<string, string>> = {
    Quick: { ar: 'سريع وسهل', fr: 'Rapide & Simple', en: 'Quick & Easy', es: 'Rápido y Fácil', it: 'Rapido e Semplice' },
    Easy: { ar: 'سهل للمبتدئين', fr: 'Facile', en: 'Easy for Beginners', es: 'Fácil para principiantes', it: 'Facile per principianti' },
    Intermediate: { ar: 'متوسط', fr: 'Intermédiaire', en: 'Intermediate', es: 'Intermedio', it: 'Intermedio' },
  };

  const difficultyText =
    difficultyTranslations[guide.difficulty]?.[lang] || guide.difficulty;

  return (
    <article className="min-h-screen py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: texts.breadcrumbsGuides, href: '/installation-guides' },
            { label: guide.shortTitle || guide.title },
          ]}
        />

        {/* Header Block */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 font-bold">
              {guide.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-900 flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{guide.durationMinutes} {texts.durationMins}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
              {texts.difficultyLabel}: {difficultyText}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {guide.description}
          </p>
        </header>

        {/* Prerequisites Card */}
        {guide.requirements && guide.requirements.length > 0 && (
          <section className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>{texts.requirementsTitle}</span>
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              {guide.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-800">{req}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Step-by-Step Instructions */}
        <section className="space-y-6">
          <h2 className="text-2xl font-black text-slate-900">
            {texts.stepsTitle}
          </h2>

          <div className="space-y-5">
            {guide.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-11 rtl:pl-0 rtl:pr-11">
                  {step.description}
                </p>

                {step.tip && (
                  <div className="ml-11 rtl:ml-0 rtl:mr-11 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 leading-relaxed">
                    <strong className="text-emerald-400">
                      {lang === 'ar' ? '💡 نصيحة تقنية:' : lang === 'fr' ? '💡 Conseil technique :' : '💡 Pro Tip:'}{' '}
                    </strong>
                    {step.tip}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Troubleshooting Section */}
        {guide.troubleshooting && guide.troubleshooting.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-emerald-400" />
              <span>{texts.troubleshootingTitle}</span>
            </h2>

            <div className="space-y-3">
              {guide.troubleshooting.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-2"
                >
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="text-amber-400">⚠️</span>
                    <span>{item.issue}</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-emerald-400">
                      {lang === 'ar' ? 'الحل:' : lang === 'fr' ? 'Solution :' : 'Solution:'}{' '}
                    </strong>
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-emerald-400" />
              <span>{texts.faqTitle}</span>
            </h2>

            <div className="space-y-3">
              {guide.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-white border border-slate-200 space-y-2"
                >
                  <h4 className="text-sm font-bold text-slate-900">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Support & Instant Activation Banner */}
        <section className="relative overflow-hidden p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#6a3ba2]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#f6f1fc]/60 via-white to-white z-0"
            aria-hidden="true"
          />
          <div className="relative z-10 flex-1 space-y-2.5 text-center lg:text-left rtl:lg:text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6a3ba2]/10 border border-[#6a3ba2]/25 text-[11px] text-[#6a3ba2] font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>{texts.badge}</span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 leading-tight">
              {texts.needHelpTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {texts.needHelpDesc}
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-shrink-0">
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#6a3ba2] to-[#8d5cc9] hover:from-[#5b318d] hover:to-[#7c4dbd] text-white font-black text-xs sm:text-sm text-center shadow-lg shadow-[#6a3ba2]/25 transition-transform hover:scale-[1.02] whitespace-nowrap"
            >
              {texts.subscribeCta}
            </Link>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(`Hello iptvltd, I am following the ${slug} guide and need assistance`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-[#ededed] hover:bg-[#6e3da291] text-slate-900 hover:text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 transition-colors border border-slate-300 hover:border-[#6a3ba2] whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span>{texts.whatsappCta}</span>
            </a>
          </div>
        </section>

        {/* Back Link */}
        <div className="pt-2">
          <Link
            href="/installation-guides"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{texts.backToGuides}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

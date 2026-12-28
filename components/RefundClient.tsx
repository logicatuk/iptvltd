'use client';

import React from 'react';
import Link from 'next/link';
import { RefreshCw, ShieldCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';
import { REFUND_I18N } from '@/lib/i18n/pages-translations';

export default function RefundClient() {
  const { lang, isRTL } = useLanguage();
  const texts = REFUND_I18N[lang] || REFUND_I18N.ar;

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
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(106,59,162,0.18),transparent_70%)] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: texts.breadcrumbs }]} />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-400 font-bold">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Satisfaction Guarantee</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {texts.title}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-400 font-medium">
            {texts.lastUpdated}
          </p>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 space-y-8 text-xs sm:text-sm text-slate-600 leading-relaxed backdrop-blur-sm shadow-2xl">
          {texts.sections.map((sec, idx) => (
            <section key={idx} className="space-y-2.5 pb-6 border-b border-slate-200 last:border-0 last:pb-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{sec.title}</span>
              </h2>
              <p className="leading-relaxed text-slate-600 sm:text-sm text-xs">
                {sec.content}
              </p>
            </section>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span className="text-slate-600">
            {isRTL
              ? 'هل تواجه مشكلة تقنية وتحتاج إلى مساعدة فورية أو استرداد؟'
              : 'Experiencing technical issues or need direct assistance/refund?'}
          </span>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 text-emerald-400 font-bold transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}

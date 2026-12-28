'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  HelpCircle,
  CheckCircle2,
  Lock,
  CreditCard,
  Tv,
  Coins,
  Building2,
  Receipt,
  Smartphone,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import PricingCard from '@/components/PricingCard';
import PricingComparison from '@/components/PricingComparison';
import CheckoutModal from '@/components/CheckoutModal';
import ConnectionTabs from '@/components/ConnectionTabs';
import { PRICING_PLANS, getPlanForConnections } from '@/lib/config';
import { FAQ_ITEMS } from '@/lib/faq';
import { PricingPlan } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';

export default function PricingPage() {
  const { currency, t } = useLanguage();
  const [connections, setConnections] = useState<number>(1);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

  const usPayments = [
    {
      name: 'Credit & Debit Cards',
      desc: 'Visa, MasterCard, Amex & Discover',
      icon: CreditCard,
    },
    {
      name: 'PayPal & Venmo',
      desc: 'Instant buyer protection & 1-click',
      icon: Smartphone,
    },
    {
      name: 'Apple Pay & Google Pay',
      desc: 'One-touch biometric checkout',
      icon: Zap,
    },
    {
      name: 'Cash App & Zelle',
      desc: 'Fast USD peer-to-peer transfers',
      icon: Building2,
    },
    {
      name: 'USDT & Crypto',
      desc: 'TRC-20, ERC-20 & Bitcoin instant',
      icon: Coins,
    },
    {
      name: '256-Bit SSL Protection',
      desc: 'Bank-grade encrypted payments',
      icon: Lock,
    },
  ];

  return (
    <div className="min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: t.common.pricing }]} />

        {/* Page Headline */}
        <div className="text-center max-w-3xl mx-auto mt-6 mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#551e90]/10 border border-[#551e90]/25 text-xs text-[#551e90] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.pricing.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {t.pricing.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.pricing.subtitle}
          </p>

          {/* Connections Tabs */}
          <div className="pt-3 flex justify-center">
            <ConnectionTabs value={connections} onChange={setConnections} />
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 sm:mb-20">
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

        {/* Payment Methods Showcase */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-[#551e90]/20 mb-16 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#551e90] uppercase tracking-wider">
              Instant &amp; Secure Checkout
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Accepted Payment Methods
            </h3>
            <p className="text-xs text-slate-600">
              Encrypted checkout with instant activation. Credentials delivered immediately via WhatsApp &amp; Email.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {usPayments.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 hover:border-[#551e90]/30 text-center space-y-1.5 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
                  <p className="text-[10px] text-slate-600 leading-tight">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust & Guarantee Banner */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 mb-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{t.features.f1Title}</h4>
              <p className="text-xs text-slate-600 mt-1">{t.features.f1Desc}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Tv className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{t.features.f2Title}</h4>
              <p className="text-xs text-slate-600 mt-1">{t.features.f2Desc}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFB800]/15 text-amber-600 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{t.features.f3Title}</h4>
              <p className="text-xs text-slate-600 mt-1">{t.features.f3Desc}</p>
            </div>
          </div>
        </div>

        {/* Feature Comparison Section */}
        <section className="mb-16 sm:mb-20 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.pricing.compareTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              {t.pricing.compareSubtitle}
            </p>
          </div>

          <PricingComparison connections={connections} />
        </section>

        {/* How It Works (3 Steps) */}
        <section className="mb-16 sm:mb-20 p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {t.pricing.stepsTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {t.pricing.stepsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="w-8 h-8 rounded-full bg-[#6a3ba2] text-white font-bold inline-flex items-center justify-center text-sm">
                1
              </span>
              <h4 className="text-sm font-bold text-slate-900">{t.pricing.step1Title}</h4>
              <p className="text-xs text-slate-600">{t.pricing.step1Desc}</p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="w-8 h-8 rounded-full bg-[#FFB800] text-black font-bold inline-flex items-center justify-center text-sm">
                2
              </span>
              <h4 className="text-sm font-bold text-slate-900">{t.pricing.step2Title}</h4>
              <p className="text-xs text-slate-600">{t.pricing.step2Desc}</p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="w-8 h-8 rounded-full bg-[#8d5cc9] text-white font-bold inline-flex items-center justify-center text-sm">
                3
              </span>
              <h4 className="text-sm font-bold text-slate-900">{t.pricing.step3Title}</h4>
              <p className="text-xs text-slate-600">{t.pricing.step3Desc}</p>
            </div>
          </div>
        </section>

        {/* Pricing FAQs */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              {t.nav.faq} — iptvltd
            </h3>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.filter((f) => f.category === 'Subscriptions' || f.category === 'Payments').map((faq) => (
              <details
                key={faq.id}
                className="group p-4 sm:p-5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm"
              >
                <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-slate-600 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="text-slate-600 mt-3 leading-relaxed pt-2 border-t border-slate-200">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      {/* Checkout Modal */}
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

'use client';

import React from 'react';
import { Check, Sparkles, Tv, ShieldCheck, Zap } from 'lucide-react';
import { PricingPlan } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';
import { SupportedCurrency } from '@/lib/i18n/types';

interface PricingCardProps {
  plan: PricingPlan;
  currency?: SupportedCurrency;
  onSelectPlan: (plan: PricingPlan) => void;
}

export default function PricingCard({ plan, onSelectPlan }: PricingCardProps) {
  const { formatPrice, t, isRTL, lang } = useLanguage();
  const price = formatPrice(plan);

  // Localized billing cycle
  const getBillingLabel = () => {
    switch (plan.periodMonths) {
      case 1:
        return t.pricing.perMonth;
      case 3:
        return t.pricing.billedQuarterly;
      case 6:
        return t.pricing.billedBiannually;
      case 12:
      default:
        return t.pricing.billedAnnually;
    }
  };

  // Localized plan name
  const getPlanName = () => {
    switch (plan.periodMonths) {
      case 1:
        return t.pricing.month1;
      case 3:
        return t.pricing.month3;
      case 6:
        return t.pricing.month6;
      case 12:
      default:
        return t.pricing.month12;
    }
  };

  // Localized features list
  const getFeatures = () => {
    if (lang === 'ar') {
      return [
        'أكثر من 25,000 قناة تلفزيونية حية بدقة 4K و FHD',
        'باقة القنوات الرياضية العالمية (beIN، Premier League، NFL و NBA)',
        'مكتبة VOD ضخمة تضم أكثر من 120,000 فيلم ومسلسل مترجم',
        'دليل البرامج التلفزيوني الإلكتروني (EPG)',
        `${plan.devicesCount} ${plan.devicesCount === 1 ? 'جهاز في نفس الوقت' : 'أجهزة متزامنة في نفس الوقت'}`,
        'خاصية إعادة البث Catch-up لمتابعة ما فاتك',
        'خوادم فائقة السرعة مضادة للتقطيع (Anti-Freeze)',
        'تفعيل فوري خلال 5 دقائق ودعم فني 24/7',
      ];
    }
    if (lang === 'fr') {
      return [
        'Plus de 25 000 chaînes directes en 4K & Full HD',
        'Toutes les chaînes sportives (beIN, Premier League, NFL & NBA)',
        'VOD complète (+120 000 films et séries en VF/VOST/AR)',
        'Guide électronique des programmes (EPG)',
        `${plan.devicesCount} ${plan.devicesCount === 1 ? 'connexion simultanée' : 'connexions simultanées'}`,
        'Replay / Catch-up TV disponible',
        'Serveurs CDN anti-coupure haute vitesse (US, UK & Europe)',
        'Activation en 5-15 min & Support client 24/7',
      ];
    }
    if (lang === 'es') {
      return [
        'Más de 25.000 canales en directo en 4K y Full HD',
        'Todos los canales deportivos (beIN Sports, Premier League, NFL y NBA)',
        'Catálogo VOD con más de 120.000 películas y series',
        'Guía electrónica de programas (EPG)',
        `${plan.devicesCount} ${plan.devicesCount === 1 ? 'conexión simultánea' : 'conexiones simultáneas'}`,
        'Función Replay / Catch-up TV disponible',
        'Servidores de alta velocidad con tecnología Anti-Cortes',
        'Activación en 5-15 min y soporte técnico 24/7',
      ];
    }
    if (lang === 'it') {
      return [
        'Oltre 25.000 canali in diretta in 4K e Full HD',
        'Tutti i canali sportivi (beIN Sports, Premier League, NFL e NBA)',
        'Archivio VOD con oltre 120.000 film e serie TV',
        'Guida elettronica ai programmi (EPG)',
        `${plan.devicesCount} ${plan.devicesCount === 1 ? 'connessione simultanea' : 'connessioni simultanee'}`,
        'Funzione Catch-up TV inclusa',
        'Server ad alta velocità con tecnologia Anti-Freeze',
        'Attivazione rapida e supporto clienti 24/7',
      ];
    }
    return plan.features;
  };

  const getBadgeLabel = () => {
    if (plan.periodMonths === 12) {
      if (lang === 'ar') return 'أفضل عرض';
      if (lang === 'fr') return 'Meilleure Offre';
      if (lang === 'es') return 'Mejor Oferta';
      if (lang === 'it') return 'Migliore Offerta';
      return 'Best Offer';
    }
    if (lang === 'ar') return plan.periodMonths === 1 ? 'وصول مرن' : 'قيمة رائعة';
    if (lang === 'fr') return plan.periodMonths === 1 ? 'Accès Flexible' : 'Économie';
    if (lang === 'es') return plan.periodMonths === 1 ? 'Acceso Flexible' : 'Ahorro';
    if (lang === 'it') return plan.periodMonths === 1 ? 'Accesso Flessibile' : 'Risparmio';
    return plan.badge;
  };

  const getPopularBanner = () => {
    if (lang === 'ar') return 'أفضل عرض • وفر 49%';
    if (lang === 'fr') return 'MEILLEURE OFFRE • -49%';
    if (lang === 'es') return 'MEJOR OFERTA • AHORRA 49%';
    if (lang === 'it') return 'MIGLIORE OFFERTA • -49%';
    return 'BEST OFFER • SAVE 49%';
  };

  const features = getFeatures();

  return (
    <div
      className={`relative flex flex-col rounded-2xl bg-white transition-all duration-300 ${
        plan.isPopular
          ? 'border-2 border-[#6a3ba2] shadow-2xl shadow-[#6a3ba2]/20 lg:-translate-y-2'
          : 'border border-slate-200 hover:border-[#6a3ba2]/45 hover:shadow-lg hover:shadow-[#6a3ba2]/10'
      } p-6 sm:p-7`}
    >
      {/* Best Offer Ribbon */}
      {plan.isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#551e90] to-[#7c4dbd] text-white text-[11px] font-black uppercase tracking-wider py-1 px-4 rounded-full shadow-lg shadow-[#551e90]/40 flex items-center gap-1.5 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{getPopularBanner()}</span>
        </div>
      )}

      {/* Plan Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">{getPlanName()}</h3>
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              plan.isPopular
                ? 'bg-[#551e90]/10 text-[#551e90]'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {getBadgeLabel()}
          </span>
        </div>
        <p className="text-xs text-slate-600">
          {isRTL
            ? `يدعم ${plan.devicesCount} ${plan.devicesCount === 1 ? 'جهاز في نفس الوقت' : 'أجهزة في نفس الوقت'}`
            : `Supports ${plan.devicesCount} simultaneous ${plan.devicesCount === 1 ? 'connection' : 'connections'}`}
        </p>
      </div>

      {/* Price Block */}
      <div className="mb-6 pb-6 border-b border-slate-200">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl sm:text-3xl font-black text-[#551e90]">{price.symbol}</span>
          <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">{price.amount}</span>
          {plan.periodMonths === 12 && (
            <span className="ml-1.5 text-xs font-bold text-slate-500">/ {lang === 'ar' ? 'سنة' : lang === 'fr' ? 'an' : lang === 'es' ? 'año' : lang === 'it' ? 'anno' : 'year'}</span>
          )}
        </div>
        <p className="text-xs text-slate-600 mt-1.5 font-medium">
          {plan.monthlyEquivalentUsd && plan.periodMonths > 1 ? (
            <>
              <span className="font-extrabold text-[#551e90]">
                Only ${plan.monthlyEquivalentUsd.toFixed(2)}/mo
              </span>{' '}
              • {getBillingLabel()}
            </>
          ) : (
            getBillingLabel()
          )}
        </p>
      </div>

      {/* Features Checklist */}
      <ul className="space-y-3 mb-8 flex-1 text-xs sm:text-sm">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-slate-800">
            <Check className="w-4 h-4 text-[#551e90] flex-shrink-0 mt-0.5" />
            <span className="leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Action Button */}
      <button
        onClick={() => onSelectPlan(plan)}
        className={`w-full py-3.5 px-4 rounded-xl font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
          plan.isPopular
            ? 'bg-gradient-to-r from-[#551e90] to-[#7c4dbd] hover:from-[#6a3ba2] hover:to-[#8d5cc9] text-white shadow-[#551e90]/35 hover:scale-[1.02]'
            : 'bg-[#ededed] hover:bg-[#551e90] text-slate-900 hover:text-white border border-slate-300 hover:border-[#551e90]'
        }`}
      >
        <span>{t.pricing.selectPlan}</span>
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-600 mt-3 font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-[#551e90]" />
        <span>{t.common.instantActivation}</span>
      </div>
    </div>
  );
}

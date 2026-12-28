'use client';

import React from 'react';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_FEATURES } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';

export default function PricingComparison({ connections = 1 }: { connections?: number }) {
  const { lang, t, isRTL } = useLanguage();

  const getTranslatedFeature = (feature: string) => {
    if (lang === 'ar') {
      switch (feature) {
        case 'Live TV Channels':
          return 'قنوات البث الحي (أمريكا، بريطانيا، أوروبا والعالم)';
        case 'VOD Movies & TV Series':
          return 'مكتبة الأفلام والمسلسلات VOD المترجمة';
        case 'Stream Quality (HD & FHD)':
          return 'جودة البث (FHD و HD)';
        case 'True 4K UHD Streams':
          return 'بث فائق الجودة True 4K UHD';
        case 'Simultaneous Devices':
          return 'عدد الأجهزة المتزامنة';
        case 'Electronic Program Guide (EPG)':
          return 'دليل البرامج التلفزيونية الإلكتروني (EPG)';
        case 'Catch-up TV':
          return 'إعادة البث لمتابعة ما فاتك (Catch-up)';
        case 'Anti-Freeze Technology':
          return 'تقنية مقاومة التقطيع (Anti-Freeze CDN)';
        case 'Setup Assistance':
          return 'مساعدة الإعداد والتثبيت على التطبيقات';
        case 'Activation Time':
          return 'سرعة التفعيل الآلي';
        default:
          return feature;
      }
    }
    if (lang === 'fr') {
      switch (feature) {
        case 'Live TV Channels':
          return 'Chaînes TV en direct (US, UK, Europe & Monde)';
        case 'VOD Movies & TV Series':
          return 'Catalogue VOD Films & Séries VF/VOST';
        case 'Stream Quality (HD & FHD)':
          return 'Qualité de flux (FHD & HD)';
        case 'True 4K UHD Streams':
          return 'Flux 4K UHD sans compression';
        case 'Simultaneous Devices':
          return 'Connexions simultanées';
        case 'Electronic Program Guide (EPG)':
          return 'Guide électronique des programmes (EPG)';
        case 'Catch-up TV':
          return 'Replay & Catch-up';
        case 'Anti-Freeze Technology':
          return 'Technologie Anti-Coupure Multi-CDN';
        case 'Setup Assistance':
          return 'Assistance d’installation pas à pas';
        case 'Activation Time':
          return 'Délai d’activation';
        default:
          return feature;
      }
    }
    if (lang === 'es') {
      switch (feature) {
        case 'Live TV Channels':
          return 'Canales en Directo (EE. UU., Reino Unido y Mundo)';
        case 'VOD Movies & TV Series':
          return 'Catálogo VOD Películas y Series';
        case 'Stream Quality (HD & FHD)':
          return 'Calidad de Streaming (FHD y HD)';
        case 'True 4K UHD Streams':
          return 'Emisiones True 4K UHD';
        case 'Simultaneous Devices':
          return 'Dispositivos Simultáneos';
        case 'Electronic Program Guide (EPG)':
          return 'Guía Electrónica de Programas (EPG)';
        case 'Catch-up TV':
          return 'Función Replay / Catch-up';
        case 'Anti-Freeze Technology':
          return 'Tecnología Anti-Cortes (Anti-Freeze)';
        case 'Setup Assistance':
          return 'Asistencia de Configuración Paso a Paso';
        case 'Activation Time':
          return 'Tiempo de Activación';
        default:
          return feature;
      }
    }
    if (lang === 'it') {
      switch (feature) {
        case 'Live TV Channels':
          return 'Canali Live TV (USA, UK, Europa e Mondo)';
        case 'VOD Movies & TV Series':
          return 'Catalogo VOD Film e Serie TV';
        case 'Stream Quality (HD & FHD)':
          return 'Qualità dello Streaming (FHD & HD)';
        case 'True 4K UHD Streams':
          return 'Flussi True 4K UHD';
        case 'Simultaneous Devices':
          return 'Connessioni Simultanee';
        case 'Electronic Program Guide (EPG)':
          return 'Guida Elettronica ai Programmi (EPG)';
        case 'Catch-up TV':
          return 'Funzione Replay / Catch-up TV';
        case 'Anti-Freeze Technology':
          return 'Tecnologia Anti-Freeze';
        case 'Setup Assistance':
          return 'Assistenza per la Configurazione';
        case 'Activation Time':
          return 'Tempo di Attivazione';
        default:
          return feature;
      }
    }
    return feature;
  };

  const getTranslatedValue = (val: string) => {
    if (val === 'Included' || val === '—') return val;
    if (lang === 'ar') {
      switch (val) {
        case '1 Device': return 'جهاز واحد';
        case '2 Devices': return 'جهازان متزامنان';
        case 'Standard': return 'قياسي';
        case 'Real-time': return 'فوري محدث';
        case '3 Days': return '3 أيام';
        case '7 Days': return '7 أيام';
        case '14 Days': return '14 يوماً';
        case 'Selected': return 'محدد';
        case 'Enhanced': return 'مطور';
        case 'High-speed': return 'فائق السرعة';
        case 'Dedicated Tier': return 'سيرفر خاص VIP';
        case 'Guides': return 'أدلة مصورة';
        case 'Guides + Email': return 'أدلة + بريد';
        case 'Priority Email': return 'بريد فوري ذو أولوية';
        case 'VIP 1-on-1 Help': return 'مساعدة 1 على 1 VIP';
        case '< 15 mins': return 'أقل من 15 دقيقة';
        case '< 10 mins': return 'أقل من 10 دقائق';
        case 'Instant (< 5 mins)': return 'فوري (< 5 دقائق)';
        default: return val;
      }
    }
    if (lang === 'fr') {
      switch (val) {
        case '1 Device': return '1 appareil';
        case '2 Devices': return '2 appareils';
        case 'Standard': return 'Standard';
        case 'Real-time': return 'Temps réel';
        case '3 Days': return '3 Jours';
        case '7 Days': return '7 Jours';
        case '14 Days': return '14 Jours';
        case 'Selected': return 'Sélectionné';
        case 'Enhanced': return 'Amélioré';
        case 'High-speed': return 'Haute vitesse';
        case 'Dedicated Tier': return 'Nœud dédié';
        case 'Guides': return 'Guides';
        case 'Guides + Email': return 'Guides + Email';
        case 'Priority Email': return 'Email prioritaire';
        case 'VIP 1-on-1 Help': return 'Aide VIP 1-sur-1';
        case '< 15 mins': return '< 15 min';
        case '< 10 mins': return '< 10 min';
        case 'Instant (< 5 mins)': return 'Instantané (< 5 min)';
        default: return val;
      }
    }
    return val;
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
      <table className="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className={`p-4 sm:p-5 font-bold text-slate-900 uppercase tracking-wider text-[11px] sm:text-xs ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.pricing.compareTitle}
            </th>
            <th className="p-4 sm:p-5 font-bold text-center text-slate-900">{t.pricing.month1}</th>
            <th className="p-4 sm:p-5 font-bold text-center text-slate-900">{t.pricing.month3}</th>
            <th className="p-4 sm:p-5 font-bold text-center text-slate-900">{t.pricing.month6}</th>
            <th className="p-4 sm:p-5 font-bold text-center text-emerald-400 bg-emerald-500/10">
              {t.pricing.month12}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {COMPARISON_FEATURES.map((item, idx) => {
            const connVal =
              item.feature === 'Simultaneous Devices'
                ? `${connections} ${connections === 1 ? 'Connection' : 'Connections'}`
                : null;
            const m1 = connVal || item.m1;
            const m3 = connVal || item.m3;
            const m6 = connVal || item.m6;
            const m12 = connVal || item.m12;
            return (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              <td className={`p-4 sm:p-5 text-slate-800 font-medium ${isRTL ? 'text-right' : 'text-left'}`}>
                {getTranslatedFeature(item.feature)}
              </td>
              <td className="p-4 sm:p-5 text-center text-slate-600">
                {m1 === 'Included' ? (
                  <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                ) : m1 === '—' ? (
                  <Minus className="w-4 h-4 text-slate-600/40 mx-auto" />
                ) : (
                  <span>{getTranslatedValue(m1)}</span>
                )}
              </td>
              <td className="p-4 sm:p-5 text-center text-slate-600">
                {m3 === 'Included' ? (
                  <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                ) : m3 === '—' ? (
                  <Minus className="w-4 h-4 text-slate-600/40 mx-auto" />
                ) : (
                  <span>{getTranslatedValue(m3)}</span>
                )}
              </td>
              <td className="p-4 sm:p-5 text-center text-slate-600">
                {m6 === 'Included' ? (
                  <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                ) : m6 === '—' ? (
                  <Minus className="w-4 h-4 text-slate-600/40 mx-auto" />
                ) : (
                  <span>{getTranslatedValue(m6)}</span>
                )}
              </td>
              <td className="p-4 sm:p-5 text-center font-semibold text-slate-900 bg-emerald-500/5">
                {m12 === 'Included' ? (
                  <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                ) : m12 === '—' ? (
                  <Minus className="w-4 h-4 text-slate-600/40 mx-auto" />
                ) : (
                  <span className="text-emerald-400">{getTranslatedValue(m12)}</span>
                )}
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

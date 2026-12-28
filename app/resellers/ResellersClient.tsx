'use client';

import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Server,
  Layers,
  HelpCircle,
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Zap,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';
import { RESELLERS_I18N, ResellerPackageI18n } from '@/lib/i18n/pages-translations';

export default function ResellersPage() {
  const { lang, isRTL } = useLanguage();
  const texts = RESELLERS_I18N[lang] || RESELLERS_I18N.en;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    selectedPackage: texts.packages[2]?.name || 'Premium Package (600 Credits)',
    businessName: '',
    country: '',
    expectedCustomers: '10 - 50',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelectPackage = (pkg: ResellerPackageI18n) => {
    const price = pkg.priceUSD;
    setFormData((prev) => ({
      ...prev,
      selectedPackage: `${pkg.name} | ${pkg.credits} (${price})`,
    }));
    const el = document.getElementById('apply-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickWhatsApp = (pkg: ResellerPackageI18n) => {
    const price = pkg.priceUSD;
    const text = isRTL
      ? `مرحباً فريق iptvltd، أريد طلب باقة الموزعين: *${pkg.name}* (${pkg.credits} بسعر ${price}). يرجى تزويدي بطرق الدفع وتفعيل لوحة التحكم.`
      : `Hello iptvltd Team, I want to purchase the *${pkg.name}* (${pkg.credits} for ${price}). Please provide payment details and panel setup instructions.`;
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = `*${isRTL ? 'طلب اشتراك موزع جديد — iptvltd' : 'New Reseller Application — iptvltd'}*
━━━━━━━━━━━━━━━━━━
👤 *${texts.formName}:* ${formData.name}
📱 *${texts.formPhone}:* ${formData.phone}
📧 *${texts.formEmail}:* ${formData.email}
📦 *${texts.formPackage}:* ${formData.selectedPackage}
🌍 *${texts.formCountry}:* ${formData.country}
${formData.businessName ? `🏢 *${texts.formBusiness}:* ${formData.businessName}\n` : ''}${formData.expectedCustomers ? `👥 *${texts.formCustomers}:* ${formData.expectedCustomers}\n` : ''}${formData.message ? `💬 *${texts.formMessage}:* ${formData.message}\n` : ''}━━━━━━━━━━━━━━━━━━
${isRTL ? 'يرجى مراجعة طلبي وتفعيل لوحة التحكم الخاصة بي.' : 'Please activate my reseller management panel.'}`;

    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }
    }, 600);
  };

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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: texts.badge }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mt-6 mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-400 font-bold">
            <Users className="w-3.5 h-3.5" />
            <span>{texts.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {texts.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {texts.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#pricing-tiers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white text-xs sm:text-sm font-black shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
            >
              <span>{texts.viewPackages}</span>
              {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                isRTL
                  ? 'مرحباً iptvltd، أود الاستفسار حول شروط وباقات الموزعين.'
                  : 'Hello iptvltd, I would like to inquire about becoming a reseller.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-bold transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{texts.chatWhatsApp}</span>
            </a>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-3 backdrop-blur-sm hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{texts.feature1Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {texts.feature1Desc}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-3 backdrop-blur-sm hover:border-[#FFB800]/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-[#FFB800]/15 text-amber-600 flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{texts.feature2Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {texts.feature2Desc}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 space-y-3 backdrop-blur-sm hover:border-teal-400/30 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-teal-400/15 text-teal-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{texts.feature3Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {texts.feature3Desc}
            </p>
          </div>
        </div>

        {/* Wholesale Tiers Overview */}
        <section id="pricing-tiers" className="mb-16 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 space-y-8 backdrop-blur-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{texts.packagesBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{texts.packagesTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {texts.packagesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {texts.packages.map((pkg) => {
              const displayPrice = pkg.priceUSD;
              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-2xl bg-white p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${pkg.popular
                    ? 'border-2 border-emerald-500 shadow-2xl shadow-emerald-500/20 ring-1 ring-emerald-500/50'
                    : 'border border-slate-200 hover:border-slate-200'
                    }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-400 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-lg">
                      {pkg.badge}
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase font-bold text-slate-600 tracking-wider">
                        {pkg.name}
                      </span>
                      {!pkg.popular && pkg.badge && (
                        <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                        {pkg.credits}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl sm:text-4xl font-black text-emerald-400">
                          {displayPrice}
                        </span>
                        <span className="text-xs text-slate-600">{texts.perPack}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 space-y-2">
                      {pkg.features.map((feat, i) => (
                        <div key={i} className="text-xs text-slate-800 flex items-start gap-2 leading-relaxed">
                          {feat.startsWith('✅') ? (
                            <span className="font-semibold text-emerald-400">{feat}</span>
                          ) : (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 space-y-2 mt-4">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${pkg.popular
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white shadow-lg shadow-emerald-500/25'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                        }`}
                    >
                      <span>{texts.chooseBtn}</span>
                      {isRTL ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickWhatsApp(pkg)}
                      className="w-full py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{texts.whatsappBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-slate-600">
              {texts.customInquiry}{' '}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  isRTL
                    ? 'مرحباً iptvltd، أحتاج باقة مخصصة لكميات كبيرة تفوق 2000 كريديت.'
                    : 'Hello iptvltd, I need custom pricing for high volume credits.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline font-semibold hover:text-[#5b318d]"
              >
                {texts.vipDeskLink}
              </a>
            </p>
          </div>
        </section>

        {/* Application Form */}
        <div id="apply-form" className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-400 font-bold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>{texts.applyBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{texts.applyTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              {texts.applySubtitle}
            </p>
          </div>

          {isSuccess ? (
            <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 animate-in fade-in zoom-in-95">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">{texts.successTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {texts.successDesc(formData.name, formData.selectedPackage)}
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello iptvltd, my name is ${formData.name}. I just submitted my reseller application for ${formData.selectedPackage}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-lg shadow-emerald-500/30 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{texts.reopenWhatsApp}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formName} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Said Alami"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formPhone} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+212 6XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formEmail} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="contact@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formCountry} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="United States / United Kingdom"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                  {texts.formPackage} <span className="text-emerald-400">*</span>
                </label>
                <select
                  value={formData.selectedPackage}
                  onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                >
                  {texts.packages.map((p) => {
                    const price = p.priceUSD;
                    return (
                      <option key={p.id} value={`${p.name} | ${p.credits} (${price})`}>
                        {p.name} — {p.credits} ({price})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formBusiness}
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder={texts.formBusinessPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    {texts.formCustomers}
                  </label>
                  <input
                    type="text"
                    value={formData.expectedCustomers}
                    onChange={(e) => setFormData({ ...formData, expectedCustomers: e.target.value })}
                    placeholder="10 - 50"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                  {texts.formMessage}
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={texts.formMessagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-sm transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>{texts.submittingBtn}</span>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    <span>{texts.submitBtn}</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-600 text-center pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{texts.dispatchNote}: {SITE_CONFIG.phone}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

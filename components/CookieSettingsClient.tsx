'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Lock, Sliders, BarChart3, RefreshCw } from 'lucide-react';
import LegalDocLayout, { LegalTocItem } from '@/components/LegalDocLayout';
import { SITE_CONFIG } from '@/lib/config';
import { useCookieConsent } from '@/components/CookieConsentProvider';

const COOKIE_TOC: LegalTocItem[] = [
  { id: 'overview', label: '1. How Cookies Work' },
  { id: 'essential-cookies', label: '2. Strictly Necessary Cookies' },
  { id: 'analytics-cookies', label: '3. Analytics Cookies' },
  { id: 'manage-settings', label: '4. Interactive Cookie Settings' },
  { id: 'browser-controls', label: '5. Browser Controls & Retention' },
  { id: 'contact', label: '6. Contact Privacy Desk' },
];

export default function CookieSettingsClient() {
  const {
    analyticsConsent,
    preferencesConsent,
    isHydrated,
    acceptAnalytics,
    rejectAnalytics,
    setPreferencesConsent,
    reopenBanner,
  } = useCookieConsent();
  const [savedNotice, setSavedNotice] = useState<string>('');

  const showSaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <LegalDocLayout
      breadcrumbLabel="Cookie Settings"
      badgeText="Cookie Policy & Preferences"
      title="Cookie Policy & Settings"
      lastUpdated="December 17, 2026"
      subtitle={`Manage how ${SITE_CONFIG.name} (${SITE_CONFIG.legalName}) uses strictly necessary browser storage and optional Google Analytics on ${SITE_CONFIG.url}.`}
      icon="cookies"
      toc={COOKIE_TOC}
    >
      <section id="overview" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>1. How Cookies &amp; Local Storage Work</span>
        </h2>
        <p>
          Cookies and local browser storage are small pieces of data stored on your device to keep websites reliable, remember
          your selected language and currency, and—only with your explicit consent—measure aggregated visitor traffic.{' '}
          {SITE_CONFIG.name} never uses invasive advertising surveillance pixels or cross-site tracking networks.
        </p>
      </section>

      <section id="essential-cookies" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>2. Strictly Necessary Cookies</span>
        </h2>
        <p>
          Essential storage items are required for core site security, checkout preparation, language routing (English, Arabic,
          French, Spanish, Italian), and currency display (USD, EUR, GBP). Because the site cannot operate reliably without
          them, strictly necessary cookies are always active.
        </p>
      </section>

      <section id="analytics-cookies" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>3. Optional Google Analytics Cookies</span>
        </h2>
        <p>
          When enabled, Google Analytics helps us understand aggregated traffic trends, popular device setup guides, and site
          performance so we can improve our tutorials and server capacity. Analytics remain{' '}
          <strong className="text-slate-900">disabled by default</strong> until you click <strong className="text-slate-900">Accept</strong>.
        </p>
      </section>

      <section id="manage-settings" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>4. Interactive Cookie Settings</span>
        </h2>

        <div className="space-y-3">
          {/* Category 1: Strictly Necessary */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#6a3ba2]/20 border border-[#6a3ba2]/40 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900">Strictly Necessary</h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#6a3ba2]/25 text-[#6a3ba2] text-[10px] font-bold">
                    Always Active
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Required for session security, consent state, and checkout routing.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#6a3ba2] sm:text-right">Enabled</span>
          </div>

          {/* Category 2: Functional Preferences */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#6a3ba2]/20 border border-[#6a3ba2]/40 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Language, Currency &amp; Favorites</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Remembers your chosen currency (USD/EUR/GBP), interface language, and starred live channels.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !preferencesConsent;
                setPreferencesConsent(next);
                showSaved(`Preference storage ${next ? 'enabled' : 'disabled'}.`);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer self-start sm:self-center ${
                preferencesConsent
                  ? 'bg-[#6a3ba2] border-[#6a3ba2] text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {preferencesConsent ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          {/* Category 3: Google Analytics */}
          <div className="rounded-2xl bg-slate-50 border border-[#6a3ba2]/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#6a3ba2]/20 border border-[#6a3ba2]/40 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900">Google Analytics</h3>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                    {!isHydrated
                      ? 'Loading...'
                      : analyticsConsent === 'accepted'
                      ? 'Accepted'
                      : analyticsConsent === 'rejected'
                      ? 'Rejected'
                      : 'Not Set'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Measures aggregated page views only when accepted. Managed by {SITE_CONFIG.legalName}.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  rejectAnalytics();
                  showSaved('Analytics cookies rejected.');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  analyticsConsent === 'rejected'
                    ? 'bg-slate-200 border-white/30 text-slate-900'
                    : 'bg-slate-100 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => {
                  acceptAnalytics();
                  showSaved('Analytics cookies accepted.');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  analyticsConsent === 'accepted'
                    ? 'bg-[#6a3ba2] text-white ring-2 ring-[#9b6fd1]/50'
                    : 'bg-[#6a3ba2] hover:bg-[#7c4dbd] text-white'
                }`}
              >
                Accept Analytics
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={reopenBanner}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6a3ba2] hover:text-slate-900 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reopen floating consent banner</span>
          </button>

          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6a3ba2]/20 border border-[#6a3ba2]/45 text-xs font-semibold text-[#6a3ba2]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{savedNotice}</span>
            </span>
          )}
        </div>
      </section>

      <section id="browser-controls" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>5. Browser-Level Controls &amp; Retention</span>
        </h2>
        <p>
          In addition to the controls above, you can clear or block cookies anytime via your browser settings (Chrome,
          Safari, Firefox, Edge). Clearing site data resets your saved consent choices and favorites.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>6. Contact Privacy Desk</span>
        </h2>
        <p>
          Questions about cookies or data protection? Read our full{' '}
          <Link href="/privacy-policy" className="text-[#6a3ba2] hover:underline font-semibold">
            Privacy Policy
          </Link>{' '}
          or email{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </LegalDocLayout>
  );
}

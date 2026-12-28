'use client';

import React from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { useCookieConsent } from './CookieConsentProvider';

export default function CookieConsentBanner() {
  const { analyticsConsent, bannerDismissed, isHydrated, acceptAnalytics, rejectAnalytics } =
    useCookieConsent();

  if (!isHydrated || bannerDismissed || analyticsConsent !== 'unset') {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-20 md:bottom-5 left-3 right-3 sm:left-5 sm:right-auto sm:max-w-xl z-40 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-4 py-3 sm:px-5 sm:py-3 rounded-2xl sm:rounded-full bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl shadow-slate-900/15">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-[#6a3ba2]/10 border border-[#6a3ba2]/30 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
            <Cookie className="w-4 h-4" />
          </div>
          <p className="text-xs text-slate-600 leading-snug">
            <strong className="text-slate-900">{SITE_CONFIG.name}</strong> uses Google Analytics to measure visits, only if you accept.{' '}
            <Link
              href="/cookie-policy"
              className="text-[#6a3ba2] hover:text-[#5b318d] font-semibold underline underline-offset-2 whitespace-nowrap"
            >
              Learn more
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={rejectAnalytics}
            className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={acceptAnalytics}
            className="px-4 py-2 rounded-full bg-[#6a3ba2] hover:bg-[#5b318d] text-white text-xs font-bold shadow-md shadow-[#6a3ba2]/25 transition-colors cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

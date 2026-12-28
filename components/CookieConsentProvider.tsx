'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type AnalyticsConsentState = 'unset' | 'accepted' | 'rejected';

interface CookieConsentContextValue {
  analyticsConsent: AnalyticsConsentState;
  preferencesConsent: boolean;
  bannerDismissed: boolean;
  isHydrated: boolean;
  acceptAnalytics: () => void;
  rejectAnalytics: () => void;
  setPreferencesConsent: (enabled: boolean) => void;
  reopenBanner: () => void;
  dismissBanner: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

const ANALYTICS_STORAGE_KEY = 'iptvltd_analytics_consent';
const PREF_STORAGE_KEY = 'iptvltd_preferences_consent';

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [analyticsConsent, setAnalyticsConsent] = useState<AnalyticsConsentState>('unset');
  const [preferencesConsent, setPreferencesConsentState] = useState<boolean>(true);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(false);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedAnalytics = localStorage.getItem(ANALYTICS_STORAGE_KEY) as AnalyticsConsentState | null;
        if (savedAnalytics === 'accepted' || savedAnalytics === 'rejected') {
          setAnalyticsConsent(savedAnalytics);
          setBannerDismissed(true);
        }
        const savedPref = localStorage.getItem(PREF_STORAGE_KEY);
        if (savedPref === 'false') {
          setPreferencesConsentState(false);
        }
      } catch {
        // Ignore storage access errors
      } finally {
        setIsHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const acceptAnalytics = () => {
    setAnalyticsConsent('accepted');
    setBannerDismissed(true);
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore
    }
  };

  const rejectAnalytics = () => {
    setAnalyticsConsent('rejected');
    setBannerDismissed(true);
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, 'rejected');
    } catch {
      // Ignore
    }
  };

  const setPreferencesConsent = (enabled: boolean) => {
    setPreferencesConsentState(enabled);
    try {
      localStorage.setItem(PREF_STORAGE_KEY, String(enabled));
    } catch {
      // Ignore
    }
  };

  const reopenBanner = () => {
    setBannerDismissed(false);
  };

  const dismissBanner = () => {
    setBannerDismissed(true);
  };

  return (
    <CookieConsentContext.Provider
      value={{
        analyticsConsent,
        preferencesConsent,
        bannerDismissed,
        isHydrated,
        acceptAnalytics,
        rejectAnalytics,
        setPreferencesConsent,
        reopenBanner,
        dismissBanner,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return ctx;
}

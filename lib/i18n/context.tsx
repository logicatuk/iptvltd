'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SupportedLanguage, SupportedCurrency, LANGUAGE_OPTIONS, CURRENCY_OPTIONS } from './types';
import { TRANSLATIONS, Translations } from './translations';
import { PricingPlan } from '../types';

interface LanguageContextType {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;
  isRTL: boolean;
  t: Translations;
  formatPrice: (plan: Pick<PricingPlan, 'priceMad' | 'priceUsd' | 'priceEur' | 'priceGbp'>) => {
    symbol: string;
    amount: string;
    formatted: string;
  };
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SupportedLanguage>('en');
  const [currency, setCurrencyState] = useState<SupportedCurrency>('USD');

  useEffect(() => {
    // Retrieve stored preferences or default to 'en' and 'USD'
    try {
      const storedLang = localStorage.getItem('iptvltd_lang') as SupportedLanguage | null;
      const storedCurr = localStorage.getItem('iptvltd_currency') as SupportedCurrency | null;

      if (storedLang && ['en', 'ar', 'fr', 'es', 'it'].includes(storedLang)) {
        queueMicrotask(() => setLangState(storedLang));
      }

      if (storedCurr && ['USD', 'EUR', 'GBP'].includes(storedCurr)) {
        queueMicrotask(() => setCurrencyState(storedCurr));
      }
    } catch {
      // ignore SSR or localStorage disabled
    }
  }, []);

  useEffect(() => {
    // Apply RTL and lang attributes to html element
    const isRtl = lang === 'ar';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (isRtl) {
      document.documentElement.classList.add('rtl-arabic');
    } else {
      document.documentElement.classList.remove('rtl-arabic');
    }
  }, [lang]);

  const setLang = (newLang: SupportedLanguage) => {
    setLangState(newLang);
    try {
      localStorage.setItem('iptvltd_lang', newLang);
    } catch {
      // ignore
    }
  };

  const setCurrency = (newCurr: SupportedCurrency) => {
    setCurrencyState(newCurr);
    try {
      localStorage.setItem('iptvltd_currency', newCurr);
    } catch {
      // ignore
    }
  };

  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const formatPrice = (plan: Pick<PricingPlan, 'priceMad' | 'priceUsd' | 'priceEur' | 'priceGbp'>) => {
    switch (currency) {
      case 'EUR':
        return {
          symbol: '€',
          amount: plan.priceEur.toFixed(2),
          formatted: `${plan.priceEur.toFixed(2)} €`,
        };
      case 'GBP':
        return {
          symbol: '£',
          amount: plan.priceGbp.toFixed(2),
          formatted: `£${plan.priceGbp.toFixed(2)}`,
        };
      case 'USD':
      default:
        return {
          symbol: '$',
          amount: plan.priceUsd.toFixed(2),
          formatted: `$${plan.priceUsd.toFixed(2)}`,
        };
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        currency,
        setCurrency,
        isRTL,
        t,
        formatPrice,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

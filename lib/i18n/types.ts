export type SupportedLanguage = 'ar' | 'fr' | 'en' | 'es' | 'it';

export type SupportedCurrency = 'USD' | 'EUR' | 'GBP';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'rtl' | 'ltr';
}

export interface CurrencyOption {
  code: SupportedCurrency;
  symbol: string;
  name: string;
  badge: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English (US)', flag: '🇺🇸', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇲🇦', dir: 'rtl' },
];

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar (USD)', badge: 'USD' },
  { code: 'EUR', symbol: '€', name: 'Euro (EUR)', badge: 'EUR' },
  { code: 'GBP', symbol: '£', name: 'British Pound (GBP)', badge: 'GBP' },
];

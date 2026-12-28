'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  PlaySquare,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Zap,
  HelpCircle,
  Mail,
  Users,
  Tv,
  Film,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '@/lib/i18n/context';
import { LANGUAGE_OPTIONS, SupportedLanguage } from '@/lib/i18n/types';

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, isRTL, t } = useLanguage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setLangDropdownOpen(false);
  }

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle scroll detection for glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentLangOption = LANGUAGE_OPTIONS.find((l) => l.code === lang) || LANGUAGE_OPTIONS[0];

  // Clean navigation links without duplicate Live TV, Pricing, or Free Trial
  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.football, href: '/football', badge: 'LIVE' },
    { label: 'Channels', href: '/channels' },
    { label: t.nav.movies, href: '/movies' },
    { label: t.nav.series, href: '/series' },
    { label: t.nav.resellers, href: '/resellers' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/70 py-3.5 sm:py-4'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <BrandLogo className="shrink-0" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3 2xl:gap-4">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? 'text-white bg-[#6e3da291]'
                      : 'text-slate-700 hover:text-white hover:bg-[#6e3da291]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#551e90]/90 text-white text-[9px] font-black uppercase tracking-wider shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span>{link.badge}</span>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area (Language Selector + Free Trial & Pricing CTA) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Quick Free Trial Pill (Desktop) */}
            <Link
              href="/free-trial"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6a3ba2]/10 hover:bg-[#6e3da291] text-[#6a3ba2] hover:text-white border border-[#6a3ba2]/25 text-xs font-bold transition-all shadow-sm"
            >
              <Zap className="w-3.5 h-3.5 text-[#6a3ba2]" />
              <span>Free Trial</span>
            </Link>

            {/* Language Switcher Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ededed] hover:bg-[#6e3da291] text-slate-800 hover:text-white text-xs font-bold border border-slate-300 hover:border-[#6a3ba2] transition-colors shadow-sm"
                title="Change Language"
                aria-label="Change Language"
              >
                <span className="text-sm">{currentLangOption.flag}</span>
                <span className="uppercase text-xs font-extrabold tracking-wide">{currentLangOption.code}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute mt-2 w-44 rounded-xl bg-white border border-slate-200 shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                    isRTL ? 'left-0' : 'right-0'
                  }`}
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                    {t.common.language}
                  </div>
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setLang(opt.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold hover:bg-[#6e3da291] hover:text-white transition-colors ${
                        lang === opt.code ? 'text-white bg-[#6e3da291] font-bold' : 'text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{opt.flag}</span>
                        <span>{opt.nativeName}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 uppercase">{opt.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pricing CTA Button */}
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#6a3ba2] to-[#8d5cc9] hover:from-[#5b318d] hover:to-[#7c4dbd] text-white text-xs sm:text-sm font-black shadow-lg shadow-[#6a3ba2]/25 hover:shadow-[#6a3ba2]/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.common.pricing}</span>
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-white hover:bg-[#6e3da291] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-900" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-50 lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200 overflow-y-auto pb-24 animate-in fade-in duration-200">
          <div className="px-5 py-5 space-y-4">
            {/* Mobile Language Selector */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <label className="block text-[11px] font-bold text-slate-500 uppercase mb-2">
                {t.common.language}
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => setLang(opt.code)}
                    className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      lang === opt.code
                        ? 'bg-[#6a3ba2] text-white font-black shadow'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                    }`}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1 pt-1">
              {navLinks.map((link) => {
                const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                      active ? 'bg-[#6e3da291] text-white' : 'text-slate-800 hover:bg-[#6e3da291] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#551e90] text-white text-[9px] font-black uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          <span>{link.badge}</span>
                        </span>
                      )}
                    </span>
                    <ChevronRight className={`w-4 h-4 text-slate-400 ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>
                );
              })}

              <Link
                href="/faq"
                className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-[#6a3ba2]" /> {t.nav.faq}
                </span>
                <ChevronRight className={`w-4 h-4 text-slate-400 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>

              <Link
                href="/contact"
                className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                <span className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#6a3ba2]" /> {t.nav.contact}
                </span>
                <ChevronRight className={`w-4 h-4 text-slate-400 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>

            {/* Mobile Bottom CTA */}
            <div className="pt-3 space-y-2.5">
              <Link
                href="/free-trial"
                className="w-full py-3 px-4 rounded-xl bg-[#6a3ba2]/10 border border-[#6a3ba2]/30 text-[#6a3ba2] font-bold text-center flex items-center justify-center gap-2 transition-all hover:bg-[#6a3ba2]/15"
              >
                <Zap className="w-4 h-4 text-[#6a3ba2]" />
                <span>24-Hour Free Trial</span>
              </Link>
              <Link
                href="/pricing"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#6a3ba2] to-[#8d5cc9] text-white font-extrabold text-center block shadow-lg shadow-[#6a3ba2]/25"
              >
                {t.hero.primaryCta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

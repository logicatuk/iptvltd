'use client';

import React from 'react';
import Link from 'next/link';
import { PlaySquare, ShieldCheck, Zap, Headphones, CheckCircle2, MapPin, Phone, MessageSquare, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import BrandLogo from './BrandLogo';
import { useLanguage } from '@/lib/i18n/context';

export default function Footer() {
  const { t, isRTL, lang } = useLanguage();

  return (
    <footer className="relative bg-[#e3e3e6] border-t border-slate-300 text-slate-600 pt-14 pb-28 md:pb-14 text-sm overflow-hidden">
      {/* Background Pattern */}
      {lang === 'ar' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.05] bg-repeat z-0"
          style={{
            backgroundImage: `url('/backrond.png')`,
            backgroundSize: '400px auto',
          }}
          aria-hidden="true"
        />
      )}
      {/* Subtle purple ambient vignette */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 pointer-events-none bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(106,59,162,0.08),transparent_70%)] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-10 mb-10 border-b border-slate-200">
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#6a3ba2]/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#6a3ba2]/10 border border-[#6a3ba2]/20 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-900 font-bold text-sm">{t.common.instantActivation}</p>
              <p className="text-xs text-slate-500">{t.footer.trustFast}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-500/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 flex-shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-900 font-bold text-sm">{t.footer.trustDevices}</p>
              <p className="text-xs text-slate-500">Smart TV, Firestick, Android, iOS, PC</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-[#6a3ba2]/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#6a3ba2]/10 border border-[#6a3ba2]/20 flex items-center justify-center text-[#6a3ba2] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-900 font-bold text-sm">{t.footer.trustServers}</p>
              <p className="text-xs text-slate-500">
                Comcast, Spectrum, AT&amp;T, Verizon, BT &amp; Sky Fiber
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-sky-500/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 flex-shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-900 font-bold text-sm">{t.footer.trustSupport}</p>
              <p className="text-xs text-slate-500">{t.footer.trustSupportSub}</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-12">
          {/* Brand Info Column */}
          <div className="col-span-2 space-y-4">
            <BrandLogo showTagline />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              {t.footer.aboutText}
            </p>
            <div className="pt-2 text-xs text-slate-600 space-y-2">
              <div className="flex items-start gap-2 text-slate-800">
                <MapPin className="w-4 h-4 text-[#6a3ba2] flex-shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="flex items-center gap-1.5 text-slate-800 hover:text-[#6a3ba2] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#6a3ba2] hover:text-[#5b318d] font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-[#6a3ba2]/15" />
                  <span>WhatsApp: {SITE_CONFIG.whatsapp}</span>
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#6a3ba2]" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Product Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">{t.footer.product}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/free-trial" className="hover:text-[#5b318d] font-semibold text-[#6a3ba2] transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6a3ba2] animate-pulse" />
                  <span>24H Free Trial</span>
                </Link>
              </li>
              <li>
                <Link href="/promotion" className="hover:text-[#5b318d] font-semibold text-[#551e90] transition-colors flex items-center gap-1.5">
                  <span>Year-End Deals (+2 Mos Free)</span>
                </Link>
              </li>
              <li>
                <Link href="/channels" className="hover:text-slate-900 transition-colors">
                  Channels Directory (25k+)
                </Link>
              </li>
              <li>
                <Link href="/football" className="hover:text-slate-900 transition-colors">
                  Live Matches & Sports
                </Link>
              </li>
              <li>
                <Link href="/live-tv" className="hover:text-slate-900 transition-colors">
                  {t.nav.liveTv}
                </Link>
              </li>
              <li>
                <Link href="/movies" className="hover:text-slate-900 transition-colors">
                  {t.nav.movies}
                </Link>
              </li>
              <li>
                <Link href="/series" className="hover:text-slate-900 transition-colors">
                  {t.nav.series}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-slate-900 transition-colors">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-slate-900 transition-colors">
                  Blog & Setup Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">{t.footer.support}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/installation-guides" className="hover:text-slate-900 transition-colors">
                  {t.nav.installationGuides}
                </Link>
              </li>
              <li>
                <Link href="/installation-guides/ibo-player" className="hover:text-slate-900 transition-colors">
                  {t.footer.iboGuide}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-slate-900 transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900 transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Business & Legal Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">{t.footer.legal}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/resellers" className="hover:text-slate-900 transition-colors">
                  {t.nav.resellers}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-slate-900 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-slate-900 transition-colors">
                  CGV / Terms of Sale
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-slate-900 transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="hover:text-slate-900 transition-colors">
                  DMCA Notice
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-slate-900 transition-colors">
                  Cookie Settings
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-slate-900 transition-colors">
                  {t.footer.refund}
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-slate-900 transition-colors">
                  {t.footer.disclaimer}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* TMDB Attribution & Legal Disclaimer */}
        <div className="pt-8 border-t border-slate-200 text-xs text-slate-500 space-y-3">
          <p className="leading-relaxed">
            {t.footer.disclaimerNotice}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 text-xs text-slate-600">
            <p>{t.footer.rights}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href="/terms" className="hover:text-slate-900 transition-colors">
                CGV / Terms of Sale
              </Link>
              <span>•</span>
              <Link href="/privacy-policy" className="hover:text-slate-900 transition-colors">
                {t.footer.privacy}
              </Link>
              <span>•</span>
              <Link href="/dmca" className="hover:text-slate-900 transition-colors">
                DMCA Notice
              </Link>
              <span>•</span>
              <Link href="/cookie-policy" className="hover:text-slate-900 transition-colors">
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

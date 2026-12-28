'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  FileText,
  Scale,
  Cookie,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';

export interface LegalTocItem {
  id: string;
  label: string;
}

interface LegalDocLayoutProps {
  breadcrumbLabel: string;
  badgeText: string;
  title: string;
  lastUpdated: string;
  subtitle?: string;
  icon: 'privacy' | 'terms' | 'dmca' | 'cookies';
  toc: LegalTocItem[];
  children: React.ReactNode;
}

const RELATED_DOCS = [
  { label: 'Privacy Policy', href: '/privacy-policy', icon: ShieldCheck },
  { label: 'CGV / Terms of Sale', href: '/terms', icon: FileText },
  { label: 'DMCA Notice', href: '/dmca', icon: Scale },
  { label: 'Cookie Settings', href: '/cookie-policy', icon: Cookie },
  { label: 'Refund Policy', href: '/refund-policy', icon: RefreshCw },
];

export default function LegalDocLayout({
  breadcrumbLabel,
  badgeText,
  title,
  lastUpdated,
  subtitle,
  icon,
  toc,
  children,
}: LegalDocLayoutProps) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>(toc[0]?.id || '');

  useEffect(() => {
    if (!toc.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0.1 }
    );

    toc.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  const HeaderIcon =
    icon === 'privacy'
      ? ShieldCheck
      : icon === 'terms'
      ? FileText
      : icon === 'dmca'
      ? Scale
      : Cookie;

  return (
    <div className="min-h-screen py-6 sm:py-10 relative overflow-hidden">
      {/* Subtle purple ambient radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none bg-[radial-gradient(ellipse_65%_80%_at_50%_0%,rgba(106,59,162,0.22),transparent_70%)] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: breadcrumbLabel }]} />

        {/* Centered Document Hero */}
        <header className="text-center max-w-3xl mx-auto space-y-3 pt-2 pb-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#6a3ba2]/15 border border-[#6a3ba2]/40 text-[#6a3ba2] shadow-lg shadow-[#6a3ba2]/15 mx-auto">
            <HeaderIcon className="w-6 h-6" />
          </div>
          <div className="block">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#6a3ba2]/15 border border-[#6a3ba2]/35 text-[11px] font-bold uppercase tracking-wider text-[#6a3ba2]">
              {badgeText}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Last updated: <span className="text-slate-800">{lastUpdated}</span>
          </p>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed pt-1">
              {subtitle}
            </p>
          )}
        </header>

        {/* Mobile / Tablet Quick Section Jump Pills */}
        {toc.length > 0 && (
          <nav
            aria-label="On this page"
            className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors ${
                  activeId === item.id
                    ? 'bg-[#6e3da291] border-[#6a3ba2] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-[#6e3da291] hover:text-white hover:border-[#6a3ba2]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Sticky Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-5">
            {/* ON THIS PAGE */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xl">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 px-2">
                On this page
              </p>
              <nav aria-label="Section navigation" className="space-y-1">
                {toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#6e3da291] border border-[#6a3ba2] text-white shadow-sm'
                          : 'text-slate-700 hover:text-white hover:bg-[#6e3da291] border border-transparent'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* RELATED LEGAL DOCS */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xl">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 px-2">
                Related Legal Docs
              </p>
              <div className="space-y-1">
                {RELATED_DOCS.map((doc) => {
                  const DocIcon = doc.icon;
                  const current = pathname === doc.href;
                  return (
                    <Link
                      key={doc.href}
                      href={doc.href}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        current
                          ? 'bg-[#6a3ba2] text-white shadow-md shadow-[#6a3ba2]/25'
                          : 'text-slate-700 hover:text-white hover:bg-[#6e3da291]'
                      }`}
                    >
                      <DocIcon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{doc.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Document Content Card */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <article className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-sm space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {children}
            </article>

            {/* Operator & Official Contact Card */}
            <div className="rounded-2xl bg-white border border-[#6a3ba2]/35 p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6a3ba2]">
                    Official Operator &amp; Legal Contact
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                    {SITE_CONFIG.name} — {SITE_CONFIG.legalName}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6a3ba2] hover:bg-[#7c4dbd] text-white text-xs font-bold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 text-xs font-bold transition-colors"
                  >
                    <span>WhatsApp: {SITE_CONFIG.whatsapp}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#6a3ba2] flex-shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#6a3ba2] flex-shrink-0" />
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="hover:text-slate-900 transition-colors">
                    {SITE_CONFIG.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#6a3ba2] flex-shrink-0" />
                  <a href={SITE_CONFIG.url} className="hover:text-slate-900 transition-colors">
                    {SITE_CONFIG.url}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

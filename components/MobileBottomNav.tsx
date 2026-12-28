'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Tv, Film, PlaySquare, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const items = [
    { label: t.nav.home, href: '/', icon: Home },
    { label: t.nav.liveTv, href: '/live-tv', icon: Tv },
    { label: t.nav.movies, href: '/movies', icon: Film },
    { label: t.nav.series, href: '/series', icon: PlaySquare },
    { label: t.common.pricing, href: '/pricing', icon: Sparkles },
  ];

  return (
    <nav
      aria-label="Mobile Navigation Bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 px-2 py-1.5 shadow-[0_-8px_25px_rgba(15,23,42,0.08)]"
    >
      <div className="grid grid-cols-5 items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
                isActive ? 'text-[#6a3ba2]' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <div
                className={`p-1 rounded-lg transition-transform ${
                  isActive ? 'scale-110 bg-[#6a3ba2]/10' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] mt-0.5 transition-colors truncate max-w-[65px] ${
                  isActive ? 'text-[#6a3ba2] font-bold' : 'text-slate-500 font-medium'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

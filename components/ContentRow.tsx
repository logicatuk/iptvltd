'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentRowProps {
  title: string;
  subtitle?: string;
  viewAllLink?: string;
  flush?: boolean;
  children: React.ReactNode;
}

export default function ContentRow({ title, subtitle, viewAllLink, flush = false, children }: ContentRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-5 sm:py-8 w-full min-w-0">
      <div className={flush ? 'w-full min-w-0' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0'}>
        {/* Header with Title and Nav Controls */}
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4 sm:mb-6">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span className="w-1.5 h-5 sm:h-6 bg-[#551e90] rounded-full inline-block flex-shrink-0" />
              <span className="truncate">{title}</span>
            </h2>
            {subtitle && <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {viewAllLink && (
              <Link
                href={viewAllLink}
                className="text-xs sm:text-sm font-semibold text-[#551e90] hover:text-[#6a3ba2] transition-colors mr-1 sm:mr-2 hover:underline whitespace-nowrap"
              >
                View All &rarr;
              </Link>
            )}

            {/* Left/Right Scroll Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scroll('left')}
                aria-label="Scroll left"
                className="p-1.5 sm:p-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors border border-slate-200 shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                aria-label="Scroll right"
                className="p-1.5 sm:p-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors border border-slate-200 shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3 snap-x snap-mandatory"
        >
          {children}
        </div>
      </div>
    </section>
  );
}

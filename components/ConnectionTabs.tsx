'use client';

import React from 'react';
import { CONNECTION_OPTIONS } from '@/lib/config';

interface ConnectionTabsProps {
  value: number;
  onChange: (connections: number) => void;
}

export default function ConnectionTabs({ value, onChange }: ConnectionTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Number of concurrent connections"
      className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white border border-slate-300 shadow-sm w-fit max-w-full overflow-x-auto no-scrollbar"
    >
      {CONNECTION_OPTIONS.map((opt) => {
        const active = value === opt.count;
        return (
          <button
            key={opt.count}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.count)}
            className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              active
                ? 'bg-gradient-to-r from-[#6a3ba2] to-[#8d5cc9] text-white shadow-md shadow-[#6a3ba2]/25'
                : 'text-slate-700 hover:text-white hover:bg-[#6e3da291]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Film, PlaySquare, Tv, Star, ChevronRight, X } from 'lucide-react';
import { searchLocalContent } from '@/lib/tmdb';
import { SearchResultItem } from '@/lib/types';

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length >= 2) {
      const hits = searchLocalContent(val);
      setResults(hits);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-30">
      <div className="relative flex items-center shadow-2xl shadow-black/80 rounded-2xl bg-white backdrop-blur-xl border border-slate-200 focus-within:border-[#551e90] focus-within:ring-2 focus-within:ring-[#551e90]/20 transition-all p-1.5 sm:p-2">
        <Search className="w-5 h-5 sm:w-6 sm:h-6 text-slate-600 ml-3 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
          placeholder="Search movies, series and TV channels..."
          className="w-full bg-transparent px-3 py-2.5 sm:py-3 text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none"
        />

        {query && (
          <button
            onClick={handleClear}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 mr-1"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => {
            if (query.trim().length >= 2) {
              setResults(searchLocalContent(query));
              setIsOpen(true);
            }
          }}
          className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-1.5 flex-shrink-0 shadow-lg shadow-[#551e90]/30"
        >
          <span>Search</span>
        </button>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl shadow-slate-900/10 overflow-hidden divide-y divide-slate-200 animate-in fade-in slide-in-from-top-2 duration-150 max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <div className="p-6 text-center text-slate-600">
              <p className="text-sm font-medium text-slate-900">No titles matched &quot;{query}&quot;</p>
              <p className="text-xs mt-1">Try keywords like Inception, Breaking Bad, or Sports.</p>
            </div>
          ) : (
            <div className="p-2 space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 flex items-center justify-between">
                <span>Matching Titles ({results.length})</span>
                <span className="text-amber-600">Instant Stream Ready</span>
              </div>

              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  href={item.url}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#6e3da291] hover:text-white transition-colors group"
                >
                  <div className="w-10 h-14 bg-slate-50 rounded-md overflow-hidden relative flex-shrink-0">
                    <img src={item.image} alt={`${item.title} - Stream on iptvltd IPTV`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded bg-slate-100 text-amber-600">
                        {item.type}
                      </span>
                      {item.rating && (
                        <span className="text-xs text-slate-800 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-[#FFB800] text-amber-600" />
                          {item.rating}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-[#551e90] transition-colors truncate mt-0.5">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600">{item.year || item.category}</p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-900 transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

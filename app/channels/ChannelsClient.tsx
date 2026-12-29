'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Search,
  Tv,
  Sparkles,
  Radio,
  Play,
  Heart,
  Globe,
  ChevronRight,
  Zap,
  X,
  LayoutGrid,
  List,
  MessageSquare,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  CHANNEL_DIRECTORY,
  COUNTRY_DIRECTORY,
  DirectoryChannel,
} from '@/lib/channel-directory';
import { SITE_CONFIG } from '@/lib/config';

const CATEGORIES = [
  { id: 'ALL', name: 'All Categories' },
  { id: 'Sports', name: 'Live Sports 🏆' },
  { id: 'Local TV', name: 'Local TV 📡' },
  { id: 'Movies', name: 'Movies & Cinema 🍿' },
  { id: 'Entertainment', name: 'Entertainment 🎬' },
  { id: 'News', name: 'News 📰' },
  { id: 'Kids', name: 'Kids 🧸' },
  { id: 'Documentary', name: 'Documentaries 🌍' },
  { id: 'PPV', name: 'PPV Events 🥊' },
];

export default function ChannelsClient() {
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedQuality, setSelectedQuality] = useState('ALL');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [activeModalChannel, setActiveModalChannel] = useState<DirectoryChannel | null>(null);
  const directoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem('iptvltd_fav_channels');
        if (saved) {
          setFavorites(JSON.parse(saved));
        }
      } catch {
        // Ignore localStorage errors
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('iptvltd_fav_channels', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const handleSelectCountryCard = (code: string) => {
    setSelectedCountry((prev) => (prev === code ? 'ALL' : code));
    directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredChannels = useMemo(() => {
    return CHANNEL_DIRECTORY.filter((ch) => {
      if (showFavoritesOnly && !favorites.includes(ch.id)) return false;
      if (selectedCountry !== 'ALL' && ch.countryCode !== selectedCountry) return false;
      if (selectedCategory !== 'ALL' && ch.category !== selectedCategory) return false;
      if (selectedQuality !== 'ALL' && ch.quality !== selectedQuality) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          ch.name.toLowerCase().includes(q) ||
          ch.currentProgram.toLowerCase().includes(q) ||
          ch.category.toLowerCase().includes(q) ||
          ch.country.toLowerCase().includes(q) ||
          ch.language.toLowerCase().includes(q) ||
          ch.number.toString().includes(q)
        );
      }
      return true;
    });
  }, [search, selectedCountry, selectedCategory, selectedQuality, favorites, showFavoritesOnly]);

  const activeCountryMeta = COUNTRY_DIRECTORY.find((c) => c.code === selectedCountry);

  return (
    <div className="min-h-screen py-8 sm:py-12 text-left" dir="ltr">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={[{ label: 'International & Local IPTV Channels List' }]} />

        {/* 1. HERO BANNER */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#f6f1fc] via-white to-slate-50 border border-slate-200 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#551e90]/10 border border-[#551e90]/25 text-[#551e90] text-xs font-bold tracking-wide">
              <Globe className="w-3.5 h-3.5" />
              <span>20 Countries • 47,000+ International &amp; Local Channels</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              International Channels —{' '}
              <span className="bg-gradient-to-r from-[#551e90] to-[#7c4dbd] bg-clip-text text-transparent">
                Local TV Wherever You Are
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Browse live HD &amp; 4K 60FPS channels from 20 countries including the USA (9,800), UK (4,100), Canada (3,800), India (3,600), Germany (3,000), France, Spain, Italy, Arab nations, Turkey &amp; Latin America.
            </p>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/free-trial"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#551e90] to-[#6a3ba2] hover:from-[#6a3ba2] hover:to-[#7c4dbd] text-white font-black text-xs sm:text-sm shadow-lg shadow-[#551e90]/25 transition-transform hover:scale-[1.02] flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-white" />
                <span>Start 24-Hour Free Trial</span>
              </Link>
              <Link
                href="/promotion"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#551e90]/5 text-[#551e90] font-bold text-xs sm:text-sm border border-[#551e90]/30 transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Year-End Offer: 14 Months $67</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 2. 20 COUNTRIES INTERNATIONAL CHANNELS GRID */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#551e90]">
                20 Countries Covered
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                International Channels by Country
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Local TV from your home country, wherever you are — click any country card to inspect its flagship lineup below.
              </p>
            </div>
            {selectedCountry !== 'ALL' && (
              <button
                onClick={() => setSelectedCountry('ALL')}
                className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#551e90] text-xs font-bold text-[#551e90] transition-colors cursor-pointer"
              >
                Show All 20 Countries
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {COUNTRY_DIRECTORY.map((ct) => {
              const isSelected = selectedCountry === ct.code;
              return (
                <button
                  key={ct.code}
                  type="button"
                  onClick={() => handleSelectCountryCard(ct.code)}
                  className={`group text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2.5 ${
                    isSelected
                      ? 'bg-[#551e90] text-white border-[#551e90] shadow-xl shadow-[#551e90]/25 -translate-y-0.5'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-[#551e90]/50 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                      {ct.flag}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#551e90]/10 text-[#551e90]'
                      }`}
                    >
                      {ct.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-black tracking-tight truncate">
                      {ct.name}
                    </h3>
                    <p
                      className={`text-xs font-extrabold mt-0.5 ${
                        isSelected ? 'text-[#e9d5ff]' : 'text-[#551e90]'
                      }`}
                    >
                      {ct.countLabel}
                    </p>
                  </div>

                  <p
                    className={`text-[11px] line-clamp-2 leading-snug ${
                      isSelected ? 'text-white/85' : 'text-slate-500'
                    }`}
                  >
                    {ct.highlights}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. INTERACTIVE CHANNEL SEARCH, FILTERS & LIST/GRID */}
        <section ref={directoryRef} className="space-y-5 scroll-mt-24">
          {/* Search & Controls */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-md">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#551e90]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search channel, network, sport, or country (e.g. ESPN, Sky Sports, MBC, TSN, Globo, ABC)..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#551e90] text-slate-900 placeholder-slate-400 text-xs sm:text-sm outline-none transition-colors"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Favorites Toggle */}
                <button
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                    showFavoritesOnly
                      ? 'bg-[#551e90] text-white border-[#551e90]'
                      : 'bg-slate-50 text-slate-700 hover:text-[#551e90] border-slate-200'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-white' : 'text-[#551e90]'}`} />
                  <span>Favorites ({favorites.length})</span>
                </button>

                {/* Quality Filter */}
                <select
                  value={selectedQuality}
                  onChange={(e) => setSelectedQuality(e.target.value)}
                  aria-label="Filter by stream quality"
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold outline-none cursor-pointer"
                >
                  <option value="ALL">All Qualities</option>
                  <option value="4K">4K UHD Feeds</option>
                  <option value="FHD">FHD 1080p 60FPS</option>
                </select>

                {/* List / Grid View Switch */}
                <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-[#551e90] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>List</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#551e90] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Cards</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Pills (single clean horizontal strip on mobile) */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#551e90] text-white border-[#551e90]'
                        : 'bg-slate-50 text-slate-700 hover:border-[#551e90]/40 hover:text-[#551e90] border-slate-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Channel Count Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
            <span>
              Showing <strong className="text-[#551e90]">{filteredChannels.length}</strong> flagship sample channels
              {activeCountryMeta && (
                <>
                  {' '}in <strong className="text-slate-900">{activeCountryMeta.flag} {activeCountryMeta.name}</strong> ({activeCountryMeta.countLabel} total available)
                </>
              )}
            </span>
            <span className="text-[11px] text-[#551e90] font-bold">
              47,000+ Live Channels Across All 20 Countries in Full Lineup
            </span>
          </div>

          {/* Empty State */}
          {filteredChannels.length === 0 ? (
            <div className="py-16 text-center space-y-4 rounded-2xl bg-white border border-slate-200 px-4">
              <Tv className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">No Flagship Sample Matched Your Search</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Our master 47,000+ server lineup includes local regional stations not all shown in this preview list. Ask our 24/7 support desk on WhatsApp or test live with a 24-hour free trial!
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSearch('');
                    setSelectedCountry('ALL');
                    setSelectedCategory('ALL');
                    setSelectedQuality('ALL');
                    setShowFavoritesOnly(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
                <a
                  href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(`Hello iptvltd, do you have the channel "${search || 'local TV'}" in your lineup?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#551e90] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : viewMode === 'list' ? (
            /* COMPACT TABLE / LIST VIEW (MOBILE & DESKTOP FRIENDLY) */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#551e90] text-white text-[11px] uppercase tracking-wider font-extrabold">
                      <th className="py-3.5 px-4">Channel &amp; Region</th>
                      <th className="py-3.5 px-3">Category</th>
                      <th className="py-3.5 px-3">Live Now</th>
                      <th className="py-3.5 px-3">Quality</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {filteredChannels.map((ch, idx) => {
                      const isFav = favorites.includes(ch.id);
                      return (
                        <tr
                          key={ch.id}
                          onClick={() => setActiveModalChannel(ch)}
                          className={`cursor-pointer transition-colors hover:bg-[#f7f3fc] ${
                            idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'
                          }`}
                        >
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <span className="text-xl leading-none shrink-0" title={ch.country}>
                                {ch.countryFlag}
                              </span>
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 truncate">{ch.name}</p>
                                <p className="text-[11px] text-slate-500">
                                  CH {ch.number} • {ch.country} ({ch.language})
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="inline-block px-2.5 py-1 rounded-lg bg-[#551e90]/10 text-[#551e90] text-[11px] font-bold">
                              {ch.category}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-xs text-slate-700">
                            <div className="flex items-center gap-1.5">
                              <Radio className="w-3 h-3 text-[#551e90] animate-pulse shrink-0" />
                              <span className="truncate max-w-[210px]">{ch.currentProgram}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded ${
                                ch.quality === '4K'
                                  ? 'bg-amber-400 text-slate-950'
                                  : 'bg-slate-200 text-slate-800'
                              }`}
                            >
                              {ch.quality} {ch.fps}FPS
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                onClick={(e) => toggleFavorite(ch.id, e)}
                                aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-[#551e90] hover:border-[#551e90]/40 bg-white cursor-pointer"
                              >
                                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#551e90] text-[#551e90]' : ''}`} />
                              </button>
                              <Link
                                href="/free-trial"
                                onClick={(e) => e.stopPropagation()}
                                className="px-3 py-1.5 rounded-lg bg-[#551e90] hover:bg-[#6a3ba2] text-white text-[11px] font-bold transition-colors whitespace-nowrap"
                              >
                                Test Free
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* GRID CARD VIEW */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredChannels.map((ch) => {
                const isFav = favorites.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    onClick={() => setActiveModalChannel(ch)}
                    className="group relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200 hover:border-[#551e90]/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono font-bold text-[#551e90]">
                          CH {ch.number}
                        </span>
                        <span className="text-base" title={ch.country}>
                          {ch.countryFlag}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                            ch.quality === '4K'
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-slate-200 text-slate-900'
                          }`}
                        >
                          {ch.quality} {ch.fps}FPS
                        </span>
                        <button
                          onClick={(e) => toggleFavorite(ch.id, e)}
                          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                          className="p-1 rounded-md text-slate-500 hover:text-[#551e90]"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#551e90] text-[#551e90]' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#551e90]/10 to-[#6a3ba2]/20 border border-[#551e90]/20 flex items-center justify-center shrink-0 font-black text-sm text-[#551e90]">
                        {ch.countryCode}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-black text-slate-900 group-hover:text-[#551e90] transition-colors truncate">
                          {ch.name}
                        </h3>
                        <span className="text-[11px] text-slate-600">
                          {ch.country} • {ch.category}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 pt-3 border-t border-slate-200">
                      <div className="flex items-center gap-1.5 text-xs text-slate-900 font-semibold">
                        <Radio className="w-3 h-3 text-[#551e90] animate-pulse shrink-0" />
                        <span className="truncate">{ch.currentProgram}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 truncate">Next: {ch.nextProgram}</p>
                    </div>

                    <div className="pt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalChannel(ch);
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-[#551e90] text-slate-800 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-slate-200"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Details</span>
                      </button>
                      <Link
                        href="/free-trial"
                        onClick={(e) => e.stopPropagation()}
                        className="py-2 px-3 rounded-xl bg-[#551e90]/10 hover:bg-[#551e90] text-[#551e90] hover:text-white text-xs font-black transition-all border border-[#551e90]/25 whitespace-nowrap"
                      >
                        Free Test
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. CONVERSION CALLOUT */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0B0F19] via-[#1c1033] to-[#551e90] text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#c084fc] font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>All 20 Countries Included • Instant 5-Min Activation</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Want to Verify Your Local Channels Before Subscribing?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Test all 47,000+ international &amp; local feeds on your Firestick, Smart TV, or phone for 24 hours — or claim our Year-End 14-Month Best Offer ($67 total).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Link
              href="/free-trial"
              className="px-6 py-3.5 rounded-xl bg-white text-[#551e90] hover:bg-[#f3e8ff] font-black text-xs sm:text-sm text-center shadow-lg transition-transform hover:scale-[1.02]"
            >
              Claim Free 24H Trial &rarr;
            </Link>
            <Link
              href="/promotion"
              className="px-5 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-xs sm:text-sm text-center border border-white/25 transition-colors"
            >
              Year-End Deal ($67 / 14 Mos)
            </Link>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hello iptvltd, I am checking the 20-country channel list and want a 24-hour test line')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm text-center border border-white/20 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Channel</span>
            </a>
          </div>
        </section>
      </div>

      {/* Channel Details Modal */}
      {activeModalChannel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#551e90]/10 border border-[#551e90]/20 flex items-center justify-center shrink-0 text-2xl">
                  {activeModalChannel.countryFlag}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-bold text-[#551e90]">
                      CH {activeModalChannel.number}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      • {activeModalChannel.country}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">{activeModalChannel.name}</h3>
                </div>
              </div>
              <button
                onClick={() => setActiveModalChannel(null)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-white hover:bg-[#551e90] transition-colors cursor-pointer"
                aria-label="Close channel details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Country &amp; Region:</span>
                <strong className="text-slate-900">
                  {activeModalChannel.countryFlag} {activeModalChannel.country}
                </strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Broadcast Resolution:</span>
                <strong className="text-slate-900">
                  {activeModalChannel.quality} UHD ({activeModalChannel.fps} FPS Anti-Freeze)
                </strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Language &amp; Audio:</span>
                <strong className="text-slate-900">{activeModalChannel.language} (Dolby Audio)</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Live Now:</span>
                <strong className="text-[#551e90]">{activeModalChannel.currentProgram}</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Up Next:</span>
                <strong className="text-slate-900">{activeModalChannel.nextProgram}</strong>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link
                href="/free-trial"
                className="flex-1 py-3 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-center text-xs font-black shadow-lg transition-all"
              >
                Start 24-Hour Free Trial
              </Link>
              <Link
                href="/promotion"
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-center text-xs font-bold border border-slate-200 transition-colors"
              >
                Best Offer ($67 / 14 Mos)
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

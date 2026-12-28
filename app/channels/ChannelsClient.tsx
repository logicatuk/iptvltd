'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Tv,
  Filter,
  CheckCircle2,
  Sparkles,
  Radio,
  Play,
  Heart,
  Globe,
  SlidersHorizontal,
  ChevronRight,
  ShieldCheck,
  Zap,
  Clock,
  Layers,
  Flame,
  ArrowRight,
  X,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { CHANNEL_DIRECTORY, DirectoryChannel } from '@/lib/channel-directory';
import { SITE_CONFIG } from '@/lib/config';

const COUNTRIES = [
  { code: 'ALL', name: 'All Countries', flag: '🌍' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
];

const CATEGORIES = [
  { id: 'ALL', name: 'All Categories' },
  { id: 'Sports', name: 'Live Sports 🏆' },
  { id: 'Movies', name: 'Movies & Cinema 🍿' },
  { id: 'Entertainment', name: 'Entertainment 🎬' },
  { id: 'News', name: 'News & Politics 📰' },
  { id: 'Kids', name: 'Kids & Family 🧸' },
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
  const [activeModalChannel, setActiveModalChannel] = useState<DirectoryChannel | null>(null);

  // Load favorites from local storage after hydration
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
          ch.number.toString().includes(q)
        );
      }
      return true;
    });
  }, [search, selectedCountry, selectedCategory, selectedQuality, favorites, showFavoritesOnly]);

  return (
    <div className="min-h-screen py-8 sm:py-12 text-left" dir="ltr">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={[{ label: 'Live TV Channels & Directory' }]} />

        {/* Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#f6f1fc] via-white to-slate-50 border border-slate-200 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>25,000+ Live Channels • True 4K 60FPS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Complete Live TV Channel &amp;{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                EPG Guide Directory
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore over 25,000+ live HD and 4K television feeds across the United States, United Kingdom, Canada, and global networks. Stream ESPN, Fox Sports, NFL RedZone, Sky Sports, HBO, and local regional broadcasts with zero buffering.
            </p>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/free-trial"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span>Get 24-Hour Free Test Line</span>
              </Link>
              <Link
                href="/pricing"
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs sm:text-sm border border-slate-200 transition-colors flex items-center gap-1.5"
              >
                <span>View Full Pricing (From $10.99)</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar & Primary Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search channel name, number, sport, show..."
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 focus:border-emerald-500 text-slate-900 placeholder-slate-400 text-xs sm:text-sm outline-none transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            {/* Favorites Toggle */}
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${showFavoritesOnly
                ? 'bg-[#551e90]/20 text-[#551e90] border-[#551e90]/40'
                : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200'
                }`}
            >
              <Heart className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-red-400 text-[#551e90]' : ''}`} />
              <span>Favorites ({favorites.length})</span>
            </button>

            {/* Quality Filter */}
            <select
              value={selectedQuality}
              onChange={(e) => setSelectedQuality(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="ALL">All Qualities</option>
              <option value="4K">4K UHD Feeds</option>
              <option value="FHD">FHD 1080p 60FPS</option>
            </select>
          </div>
        </div>

        {/* Country Filter Tabs */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
            Select Broadcast Region:
          </span>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {COUNTRIES.map((ct) => (
              <button
                key={ct.code}
                onClick={() => setSelectedCountry(ct.code)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${selectedCountry === ct.code
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 scale-[1.02]'
                  : 'bg-white text-slate-600 hover:text-white hover:bg-[#6e3da291] border border-slate-200'
                  }`}
              >
                <span className="text-sm">{ct.flag}</span>
                <span>{ct.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
            Filter by Category:
          </span>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${selectedCategory === cat.id
                  ? 'bg-slate-200 text-slate-900 font-bold border border-white/30'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Channel Count Bar */}
        <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-200">
          <span>
            Showing <strong className="text-slate-900">{filteredChannels.length}</strong> flagship channels
            {selectedCountry !== 'ALL' && ` in ${COUNTRIES.find((c) => c.code === selectedCountry)?.name}`}
          </span>
          <span className="text-[11px] text-emerald-400 font-medium">
            25,000+ Total Streams in Full Master Lineup
          </span>
        </div>

        {/* Channel Grid */}
        {filteredChannels.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-2xl bg-white border border-slate-200">
            <Tv className="w-12 h-12 text-slate-600 mx-auto opacity-50" />
            <h3 className="text-lg font-bold text-slate-900">No Channels Matched Your Query</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Try clearing your search query or switching country/category filters. You can also contact our WhatsApp team to request specific regional channels.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCountry('ALL');
                setSelectedCategory('ALL');
                setSelectedQuality('ALL');
                setShowFavoritesOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredChannels.map((ch) => {
              const isFav = favorites.includes(ch.id);

              return (
                <div
                  key={ch.id}
                  onClick={() => setActiveModalChannel(ch)}
                  className="group relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200 hover:border-emerald-500/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 cursor-pointer overflow-hidden"
                >
                  {/* Top Bar: Channel #, Country, Quality, Fav */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        CH {ch.number}
                      </span>
                      <span className="text-sm" title={ch.country}>
                        {ch.countryFlag}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.5 rounded shadow ${ch.quality === '4K'
                          ? 'bg-amber-400 text-black font-extrabold'
                          : 'bg-slate-200 text-slate-900'
                          }`}
                      >
                        {ch.quality} {ch.fps}FPS
                      </span>
                      <button
                        onClick={(e) => toggleFavorite(ch.id, e)}
                        aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                        className="p-1 rounded-md text-slate-600 hover:text-[#551e90] transition-colors"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isFav ? 'fill-red-500 text-[#551e90]' : ''
                            }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Channel Logo & Name */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                      <img
                        src={ch.logo}
                        alt={`${ch.name} HD Live Stream on iptvltd IPTV`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-black text-slate-900 group-hover:text-emerald-400 transition-colors truncate">
                        {ch.name}
                      </h3>
                      <span className="text-[11px] text-slate-600">{ch.category}</span>
                    </div>
                  </div>

                  {/* Live EPG Now Section */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-200">
                    <div className="flex items-center gap-1.5 text-xs text-slate-900 font-semibold">
                      <Radio className="w-3 h-3 text-emerald-400 animate-pulse shrink-0" />
                      <span className="truncate">{ch.currentProgram}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-600">
                      <span>{ch.airTime}</span>
                      <span className="text-white/60">Next: {ch.nextProgram}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalChannel(ch);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-white text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-slate-200"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Watch Info</span>
                    </button>
                    <Link
                      href="/free-trial"
                      onClick={(e) => e.stopPropagation()}
                      className="py-2 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white text-xs font-black transition-all border border-emerald-500/30 whitespace-nowrap"
                    >
                      Free Test
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Value Proposition Callout */}
        <section className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-50 to-white border border-emerald-500/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>Instant 24-Hour Test Line</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Want to Test All 25,000+ Channels on Your Device Right Now?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Get full instant access to live sports, NFL Sunday Ticket, NBA, and 4K Cinema. Zero risk, no credit card required, instant WhatsApp activation in 5 minutes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Link
              href="/free-trial"
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs sm:text-sm text-center shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
            >
              Claim Free 24H Trial &rarr;
            </Link>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hello iptvltd, I am looking at the channels directory and want a 24-hour test line')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs sm:text-sm text-center border border-slate-200 transition-colors"
            >
              WhatsApp Support
            </a>
          </div>
        </section>
      </div>

      {/* Channel Details Modal */}
      {activeModalChannel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0">
                  <img
                    src={activeModalChannel.logo}
                    alt={`${activeModalChannel.name} HD Channel — iptvltd IPTV`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      CH {activeModalChannel.number}
                    </span>
                    <span className="text-sm">{activeModalChannel.countryFlag}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">{activeModalChannel.name}</h3>
                </div>
              </div>
              <button
                onClick={() => setActiveModalChannel(null)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-white hover:bg-[#6e3da291] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Country &amp; Region:</span>
                <strong className="text-slate-900">{activeModalChannel.country}</strong>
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
                <strong className="text-emerald-400">{activeModalChannel.currentProgram}</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span>Up Next:</span>
                <strong className="text-slate-900">{activeModalChannel.nextProgram}</strong>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link
                href="/free-trial"
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-center text-xs font-black shadow-lg shadow-emerald-500/25 transition-all"
              >
                Start 24-Hour Free Trial
              </Link>
              <Link
                href="/pricing"
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-center text-xs font-bold border border-slate-200 transition-colors"
              >
                View Plans ($10.99)
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

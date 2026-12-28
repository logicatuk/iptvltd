'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Search, Tv, Filter, CheckCircle2, Sparkles, Calendar, Radio, ChevronLeft, ChevronRight, RefreshCw, MessageSquare } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import EPGChannelCard from '@/components/EPGChannelCard';
import EPGScheduleModal from '@/components/EPGScheduleModal';
import ChannelCard from '@/components/ChannelCard';
import { LIVE_CHANNELS } from '@/lib/channels';
import { EPGChannel } from '@/lib/epg-xml-service';
import { SITE_CONFIG } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';

const CATEGORIES = [
  'All',
  'Sports',
  'Movies',
  'Entertainment',
  'News',
  'Kids',
  'Music',
  'Documentary',
];

export default function LiveTVPage() {
  const { t, isRTL } = useLanguage();
  const [source, setSource] = useState<'uk-xml' | 'global'>('uk-xml');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [quality, setQuality] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(24);

  // EPG XML state
  const [channels, setChannels] = useState<EPGChannel[]>([]);
  const [totalChannels, setTotalChannels] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);

  // Fetch UK XML channels from API
  useEffect(() => {
    if (source !== 'uk-xml') return;

    let active = true;
    queueMicrotask(() => setLoading(true));

    const params = new URLSearchParams({
      category,
      search,
      quality,
      page: page.toString(),
      limit: pageSize.toString(),
    });

    fetch(`/api/epg?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.channels) {
          setChannels(data.channels);
          setTotalChannels(data.total || 0);
          setTotalPages(data.totalPages || 1);
        }
      })
      .catch((err) => console.error('Error fetching EPG:', err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [source, category, search, quality, page, pageSize]);

  // Reset page when filter changes
  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleQualityChange = (q: string) => {
    setQuality(q);
    setPage(1);
  };

  // Fallback / Global channels filter
  const filteredGlobalChannels = useMemo(() => {
    return LIVE_CHANNELS.filter((ch) => {
      const matchSearch =
        ch.name.toLowerCase().includes(search.toLowerCase()) ||
        ch.epgNow.title.toLowerCase().includes(search.toLowerCase()) ||
        ch.number.toString().includes(search);

      const matchCategory = category === 'All' || ch.category === category;
      const matchQuality = quality === 'All' || ch.quality === quality;

      return matchSearch && matchCategory && matchQuality;
    });
  }, [search, category, quality]);

  return (
    <div className="min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: t.nav.liveTv }]} />

        {/* Header Hero */}
        <div className="mt-4 mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#551e90]/15 border border-[#551e90]/25 text-xs text-[#551e90] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#551e90] animate-ping" />
              <span>Real-Time EPG Synced</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-xs text-[#551e90] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>+25,000 Live Feeds • 41,000+ Programs</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                {t.nav.liveTv} & EPG Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed mt-2">
                {t.liveChannels.subtitle}
              </p>
            </div>

            {/* Catalog Switcher */}
            <div className="flex items-center p-1 bg-slate-50 border border-slate-200 rounded-xl self-start md:self-auto">
              <button
                onClick={() => {
                  setSource('uk-xml');
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  source === 'uk-xml'
                    ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/30'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                UK EPG Guide (uk.xml)
              </button>
              <button
                onClick={() => {
                  setSource('global');
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  source === 'global'
                    ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/30'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Global Lineup
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar & Search */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 mb-8 space-y-5 shadow-xl">
          {/* Top Search Field */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-600 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search by channel name, show title, or channel number (e.g. Sky Sports, Football, Pawn Stars, Great Action)..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#551e90] transition-colors"
            />
          </div>

          {/* Category Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Genre / Category
              </span>
              <span className="text-[11px] text-slate-600">
                {source === 'uk-xml' ? `${totalChannels} channels matching` : `${filteredGlobalChannels.length} channels`}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    category === cat
                      ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/30'
                      : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Quality Filter */}
          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Broadcast Quality:
              </span>
              <div className="flex items-center gap-1.5">
                {['All', '4K', 'FHD', 'HD'].map((q) => (
                  <button
                    key={q}
                    onClick={() => handleQualityChange(q)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                      quality === q
                        ? 'bg-slate-200 text-slate-900 font-bold'
                        : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                    }`}
                  >
                    {q === 'All' ? 'All Formats' : q}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#551e90] hover:text-[#6a3ba2] font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Request Custom M3U Line on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Content Section */}
        {source === 'uk-xml' ? (
          <>
            {/* Results Counter & Fast Stats */}
            <div className="flex items-center justify-between mb-6 text-xs text-slate-600">
              <span>
                Showing page <strong className="text-slate-900">{page}</strong> of <strong className="text-slate-900">{totalPages}</strong> ({totalChannels} Channels Found)
              </span>

              <div className="flex items-center gap-2">
                {loading && (
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Syncing EPG...</span>
                  </span>
                )}
              </div>
            </div>

            {/* Channels Grid */}
            {loading && channels.length === 0 ? (
              <div className="py-24 text-center">
                <div className="w-10 h-10 border-3 border-[#551e90] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-xs text-slate-600">Parsing electronic program guide from uk.xml...</p>
              </div>
            ) : channels.length === 0 ? (
              <div className="py-20 text-center rounded-2xl bg-white border border-slate-200">
                <Tv className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-900">No channels found</h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  We couldn&apos;t find any channels matching &ldquo;{search}&rdquo;. Try another genre or term.
                </p>
                <button
                  onClick={() => {
                    setSearch('');
                    setCategory('All');
                    setQuality('All');
                    setPage(1);
                  }}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#551e90] text-white text-xs font-semibold hover:bg-[#6a3ba2] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {channels.map((channel) => (
                  <EPGChannelCard
                    key={channel.id}
                    channel={channel}
                    onOpenSchedule={(id) => setSelectedChannelId(id)}
                  />
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold disabled:opacity-40 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = page;
                    if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }

                    if (pageNum < 1 || pageNum > totalPages) return null;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                          page === pageNum
                            ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/30'
                            : 'bg-slate-50 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold disabled:opacity-40 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Global Feeds View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredGlobalChannels.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </div>
        )}

        {/* EPG Schedule Details Modal */}
        <EPGScheduleModal
          channelId={selectedChannelId}
          onClose={() => setSelectedChannelId(null)}
        />
      </div>
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
  Tv,
  PlayCircle,
  Trophy,
  Wrench,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Layers,
} from 'lucide-react';
import { BlogPost } from '@/lib/types';

export type BlogPostSummary = Omit<BlogPost, 'content'>;

interface BlogListProps {
  posts: BlogPostSummary[];
}

const POSTS_PER_PAGE = 15;

interface CategoryGroup {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (rawCategory: string) => boolean;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: 'All',
    label: 'All Guides',
    icon: Layers,
    match: () => true,
  },
  {
    id: 'reviews-2026',
    label: '2026 Reviews & Buying',
    icon: Sparkles,
    match: (cat) =>
      [
        'Reviews & 2026 Guides',
        'Service Reviews',
        'Buying Guides',
        'Buyer Guides',
        'Comparisons',
        'Industry Insights',
        'Industry News',
        'Product',
        'Reseller Program',
      ].includes(cat),
  },
  {
    id: 'devices',
    label: 'Device Setup & TV',
    icon: Tv,
    match: (cat) =>
      [
        'Device Setup',
        'Install Guides',
        'Smart TV',
        'Smart TV Setup',
        'Fire Stick',
        'Firestick Guides',
        'Apple TV',
        'Apple Guides',
        'Apple TV Guides',
        'Boxes',
        'Desktop Guides',
        'Device Guides',
        'Play Station',
        'Web Streaming',
      ].includes(cat),
  },
  {
    id: 'players',
    label: 'IPTV Players & M3U',
    icon: PlayCircle,
    match: (cat) =>
      [
        'IPTV Players',
        'Player Guides',
        'IPTV applications',
        'Media Centers',
        'Software Guides',
        'Playlists & M3U',
      ].includes(cat),
  },
  {
    id: 'sports-free',
    label: 'Sports & Free TV',
    icon: Trophy,
    match: (cat) => ['Streaming & Sports', 'Sports Streaming', 'Free Trials', 'Guides'].includes(cat),
  },
  {
    id: 'tutorials',
    label: 'How-To & Basics',
    icon: HelpCircle,
    match: (cat) =>
      ['How to?', 'What is?', 'Technical Tutorials', 'Technology & Guides'].includes(cat),
  },
  {
    id: 'troubleshooting',
    label: 'Buffering & Fixes',
    icon: Wrench,
    match: (cat) =>
      ['Troubleshooting', 'Network & Speed', 'Streaming Tech', 'Engineering', 'Operations'].includes(cat),
  },
  {
    id: 'security',
    label: 'Security & Legal',
    icon: ShieldCheck,
    match: (cat) => ['Security'].includes(cat),
  },
];

export default function BlogList({ posts }: BlogListProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

  // Compute consolidated smart category pills with accurate article counts
  const categoryTabs = useMemo(() => {
    return CATEGORY_GROUPS.map((group) => ({
      ...group,
      count: group.id === 'All' ? posts.length : posts.filter((p) => group.match(p.category)).length,
    })).filter((g) => g.count > 0);
  }, [posts]);

  const activeGroup = useMemo(
    () => CATEGORY_GROUPS.find((g) => g.id === selectedCategory) || CATEGORY_GROUPS[0],
    [selectedCategory]
  );

  // Filter posts based on search & consolidated category group
  const filteredPosts = useMemo(() => {
    const query = search.toLowerCase().trim();
    return posts.filter((post) => {
      const matchSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);

      const matchCategory = selectedCategory === 'All' || activeGroup.match(post.category);

      return matchSearch && matchCategory;
    });
  }, [posts, search, selectedCategory, activeGroup]);

  // Paginated slice
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1;
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* Sleek Search & Consolidated Category Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-lg shadow-slate-200/50">
        {/* Search Input + Active Status */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#551e90] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={`Search ${posts.length}+ guides (e.g. YouTube TV, Firestick, TiviMate, NFL, Free IPTV)...`}
              value={search}
              onChange={handleSearchChange}
              className="w-full pl-10 sm:pl-12 pr-10 py-2.5 sm:py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#551e90] focus:ring-2 focus:ring-[#551e90]/15 transition-all"
            />
            {(search || selectedCategory !== 'All') && (
              <button
                onClick={handleReset}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 p-1 rounded-md hover:bg-slate-200/60 transition-colors"
                aria-label="Reset search and filters"
                title="Reset filters"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {(search || selectedCategory !== 'All') && (
            <button
              onClick={handleReset}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#551e90] bg-[#551e90]/8 hover:bg-[#551e90]/15 border border-[#551e90]/20 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* Clean Single-Row Horizontal Scroll on Mobile + Neat Wrapped Grid on Desktop */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Browse by Topic
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          <div
            className="flex md:flex-wrap items-center gap-2 overflow-x-auto pb-1 md:pb-0 -mx-1 px-1 snap-x no-scrollbar"
            role="tablist"
            aria-label="Blog topic categories"
          >
            {categoryTabs.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 snap-start transition-all border ${
                    isSelected
                      ? 'bg-[#551e90] text-white border-[#551e90] shadow-md shadow-[#551e90]/25'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-[#551e90]/8 hover:text-[#551e90] hover:border-[#551e90]/35'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#551e90]'}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/75 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
        <span>
          Showing <strong className="text-[#551e90]">{filteredPosts.length > 0 ? (currentPage - 1) * POSTS_PER_PAGE + 1 : 0}</strong>–
          <strong className="text-[#551e90]">{Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)}</strong> of{' '}
          <strong className="text-slate-900">{filteredPosts.length}</strong> total guides
          {selectedCategory !== 'All' && (
            <>
              {' '}in <strong className="text-[#551e90]">{activeGroup.label}</strong>
            </>
          )}
        </span>
        {totalPages > 1 && (
          <span className="text-slate-900 font-semibold">
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      {/* Articles Grid */}
      {paginatedPosts.length === 0 ? (
        <div className="py-16 sm:py-20 text-center rounded-2xl bg-white border border-slate-200 space-y-4 px-4">
          <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">No articles found</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
            We couldn&apos;t find any guides matching your current filter. Try another search term or view all articles.
          </p>
          <button
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-[#551e90] text-white font-black text-xs hover:bg-[#6a3ba2] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {paginatedPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-[#551e90]/40 transition-all hover:-translate-y-1 shadow-xl hover:shadow-[#551e90]/10"
            >
              {/* Thumbnail Image */}
              <div className="relative aspect-[16/9] w-full bg-slate-50 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt || `${post.title} — iptvltd IPTV Streaming Guide`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-[#551e90] text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded shadow-lg">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#551e90]" /> {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#551e90]" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#551e90] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-[#551e90]">
                  <span>Read Full Tutorial</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 disabled:opacity-30 disabled:pointer-events-none hover:bg-[#551e90] hover:text-white hover:border-[#551e90] transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .map((p, idx, arr) => {
              const prev = arr[idx - 1];
              const showEllipsis = prev && p - prev > 1;

              return (
                <React.Fragment key={p}>
                  {showEllipsis && (
                    <span className="px-2 text-xs text-slate-500">...</span>
                  )}
                  <button
                    onClick={() => handlePageChange(p)}
                    className={`min-w-[40px] h-10 px-3 rounded-xl text-xs font-bold transition-all ${
                      currentPage === p
                        ? 'bg-[#551e90] text-white shadow-lg shadow-[#551e90]/25'
                        : 'bg-white border border-slate-200 text-slate-700 hover:text-[#551e90] hover:border-[#551e90]/40 hover:bg-[#551e90]/5'
                    }`}
                  >
                    {p}
                  </button>
                </React.Fragment>
              );
            })}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 disabled:opacity-30 disabled:pointer-events-none hover:bg-[#551e90] hover:text-white hover:border-[#551e90] transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

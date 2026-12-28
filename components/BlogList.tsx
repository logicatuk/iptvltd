'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Calendar, Clock, ArrowRight, BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BlogPost } from '@/lib/types';

export type BlogPostSummary = Omit<BlogPost, 'content'>;

interface BlogListProps {
  posts: BlogPostSummary[];
}

const POSTS_PER_PAGE = 15;

export default function BlogList({ posts }: BlogListProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

  // Derive top unique categories
  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of posts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);
    return ['All', ...sorted];
  }, [posts]);

  // Filter posts based on search & category
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const query = search.toLowerCase().trim();
      const matchSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);

      const matchCategory =
        selectedCategory === 'All' || post.category === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [posts, search, selectedCategory]);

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
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xl">
        <div className="relative">
          <Search className="w-5 h-5 text-[#551e90] absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder={`Search ${posts.length}+ tutorials (e.g. TiviMate, Firestick, Smart TV, M3U, EPG, Buffering)...`}
            value={search}
            onChange={handleSearchChange}
            className="w-full pl-12 pr-10 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-[#551e90] transition-colors"
          />
          {search && (
            <button
              onClick={handleReset}
              className="absolute right-3 top-3 text-slate-600 hover:text-slate-900 p-1"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Chips */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
            Browse by Category
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/25 scale-105'
                      : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-[#6e3da291] border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-600 px-1">
        <span>
          Showing <strong className="text-[#551e90]">{filteredPosts.length > 0 ? (currentPage - 1) * POSTS_PER_PAGE + 1 : 0}</strong>–
          <strong className="text-[#551e90]">{Math.min(currentPage * POSTS_PER_PAGE, filteredPosts.length)}</strong> of{' '}
          <strong className="text-slate-900">{filteredPosts.length}</strong> total guides
        </span>
        {totalPages > 1 && (
          <span className="text-slate-900 font-medium">
            Page {currentPage} of {totalPages}
          </span>
        )}
      </div>

      {/* Articles Grid */}
      {paginatedPosts.length === 0 ? (
        <div className="py-20 text-center rounded-2xl bg-white border border-slate-200 space-y-4">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto opacity-40" />
          <h3 className="text-lg font-bold text-slate-900">No articles found</h3>
          <p className="text-xs text-slate-600 max-w-sm mx-auto">
            We couldn&apos;t find any articles matching &ldquo;{search}&rdquo;. Try another keyword or reset the filter.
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
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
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
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 disabled:opacity-30 disabled:pointer-events-none hover:bg-[#6e3da291] hover:text-white transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Page Number Buttons */}
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .map((p, idx, arr) => {
              const prev = arr[idx - 1];
              const showEllipsis = prev && p - prev > 1;

              return (
                <React.Fragment key={p}>
                  {showEllipsis && (
                    <span className="px-2 text-xs text-slate-600">...</span>
                  )}
                  <button
                    onClick={() => handlePageChange(p)}
                    className={`min-w-[40px] h-10 px-3 rounded-xl text-xs font-bold transition-all ${
                      currentPage === p
                        ? 'bg-[#551e90] text-white shadow-lg shadow-[#551e90]/25'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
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
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 disabled:opacity-30 disabled:pointer-events-none hover:bg-[#6e3da291] hover:text-white transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

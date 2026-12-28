import React from 'react';
import { Metadata } from 'next';
import { BookOpen, Sparkles } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogList from '@/components/BlogList';
import { BLOG_POSTS } from '@/lib/blog';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: '300+ IPTV Guides, Smart TV Setup & Streaming Tutorials | iptvltd',
  description:
    'Comprehensive library of 300+ technical IPTV guides, Firestick & Smart TV setup tutorials, M3U & Xtream Codes login, EPG XMLTV setup, anti-buffering optimization, and 4K streaming tutorials.',
  canonical: '/blog',
});

export default function BlogIndexPage() {
  const postSummaries = BLOG_POSTS.map(({ content: _content, ...summary }) => summary);

  return (
    <div className="min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: 'Blog & Guides' }]} />

        {/* Page Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#551e90]/10 border border-[#551e90]/25 text-[#551e90] text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            <span>{BLOG_POSTS.length}+ Technical Guides &amp; Device Setup Tutorials</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            IPTV Knowledge Base & Guides
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Everything you need to master your streaming setup: step-by-step guides for Firestick, Smart TVs, Android Box, Apple TV, MAG, TiviMate, IBO Player, IPTV Smarters Pro, and zero-buffering network optimization.
          </p>
        </div>

        {/* Interactive Blog List with Search, Filters & Fast Pagination */}
        <BlogList posts={postSummaries} />
      </div>
    </div>
  );
}

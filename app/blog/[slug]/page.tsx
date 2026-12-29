import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, ShieldCheck, Zap, MessageSquare } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BLOG_POSTS, getBlogPost, getRelatedBlogPosts } from '@/lib/blog';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/config';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return constructMetadata({
      title: 'Article Not Found',
      description: 'The requested guide was not found.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    canonical: `/blog/${post.slug}`,
    ogImage: post.image,
  });
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(slug, 3);

  // Structured Article Schema for Google SEO & Rich Snippets
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: post.image.startsWith('http') ? post.image : `${SITE_CONFIG.url}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      name: post.author || 'iptvltd Engineering',
      url: SITE_CONFIG.url,
    },
    publisher: {
      '@type': 'Organization',
      name: 'iptvltd',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/logo-iptvltd.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
  };

  return (
    <article className="min-h-screen py-6 sm:py-10 text-left" dir="ltr">
      {/* Article Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Blog & Guides', href: '/blog' },
            { label: post.title },
          ]}
        />

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
            <span className="px-3 py-1 rounded-full bg-[#551e90]/10 text-[#551e90] font-bold border border-[#551e90]/20">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#551e90]" /> {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#551e90]" /> {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 pt-2 text-xs text-slate-600">
            <div className="w-9 h-9 rounded-full bg-[#551e90]/15 border border-[#551e90]/25 flex items-center justify-center text-[#551e90] font-bold">
              <User className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-900 font-semibold">{post.author}</p>
              <p className="text-[11px] text-[#551e90] font-medium">iptvltd Technical Architecture Desk</p>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-2xl">
          <Image
            src={post.image}
            alt={post.imageAlt || `${post.title} — Official iptvltd IPTV Tutorial & Setup Guide`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Body */}
        <div className="prose max-w-none text-slate-700 leading-relaxed space-y-6 text-sm sm:text-base border-b border-slate-200 pb-12 prose-headings:text-slate-900 prose-headings:font-black prose-a:text-[#551e90] hover:prose-a:underline prose-strong:text-slate-900 [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:border [&_img]:border-slate-200 [&_img]:my-6 [&_figure]:my-6 [&_figure]:max-w-full">
          <div
            className="blog-article-content text-slate-800 space-y-4"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/<table(\s|>)/gi, '<div class="blog-table-wrap"><table$1')
                .replace(/<\/table>/gi, '</table></div>'),
            }}
          />
        </div>

        {/* Next Steps Conversion CTA */}
        <section className="p-8 rounded-2xl bg-gradient-to-r from-[#f5effc] via-white to-white border border-[#551e90]/25 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#551e90] font-bold uppercase tracking-wider mb-1">
              <Zap className="w-3.5 h-3.5" />
              <span>Recommended USA &amp; Global Premium IPTV</span>
            </div>
            <h3 className="text-xl font-black text-slate-900">Stream 25,000+ Channels with Zero Buffering</h3>
            <p className="text-xs text-slate-600 max-w-lg">
              Get full access to live sports, NFL, NBA, 4K Cinema, and trending TV series in 5–15 minutes with instant activation across all your devices.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-shrink-0">
            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#551e90] to-[#6a3ba2] hover:from-[#6a3ba2] hover:to-[#7b49b8] text-white font-black text-xs sm:text-sm text-center shadow-lg shadow-[#551e90]/25 transition-transform hover:scale-105"
            >
              Best Offer: $67/yr ($5.58/mo)
            </Link>
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hello iptvltd, I read your guide and want to subscribe')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-[#551e90] text-slate-900 hover:text-white font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-1.5 transition-colors border border-slate-200 hover:border-[#551e90] group"
            >
              <MessageSquare className="w-4 h-4 text-[#551e90] group-hover:text-white transition-colors" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="space-y-4 pt-4">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span>Related Tutorials &amp; Guides</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-xl bg-white border border-slate-200 hover:border-[#551e90]/40 p-4 transition-all flex flex-col justify-between space-y-3 shadow-sm"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-[#551e90] uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#551e90] transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                  <div className="text-[11px] font-semibold text-[#551e90] flex items-center gap-1 pt-1 border-t border-slate-200">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="pt-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#551e90] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all guides</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

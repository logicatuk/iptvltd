import React from 'react';
import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  Play,
  Sparkles,
  ShieldCheck,
  Film,
  Layers,
  Tv,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SeriesCard from '@/components/SeriesCard';
import ContentRow from '@/components/ContentRow';
import ActorImage from '@/components/ActorImage';
import { getSeriesDetails, getSimilarSeries } from '@/lib/tmdb';
import { constructMetadata } from '@/lib/seo';
import { getSeriesSchema, getBreadcrumbSchema } from '@/lib/schema';

interface SeriesPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: SeriesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = await getSeriesDetails(slug);

  if (!series) {
    return constructMetadata({
      title: 'Series Not Found',
      description: 'The requested television series could not be located in our catalog.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: `${series.title} — Cast, Episodes, Trailer & Series Details`,
    description: series.overview?.trim()
      ? series.overview.slice(0, 155)
      : `Stream ${series.title} (${series.seasonsCount} seasons) in 4K Ultra HD on iptvltd.`,
    canonical: `/series/${series.slug}`,
    ogImage: series.backdropPath || series.posterPath,
  });
}

export default async function SeriesDetailPage({ params }: SeriesPageProps) {
  const { slug } = await params;
  const series = await getSeriesDetails(slug);

  if (!series) {
    notFound();
  }

  if (slug !== series.slug && !/^\d+-/.test(slug)) {
    permanentRedirect(`/series/${series.slug}`);
  }

  const seriesSchema = getSeriesSchema(series);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Series', url: '/series' },
    { name: series.genres[0] || 'Drama', url: '/series' },
    { name: series.title, url: `/series/${series.slug}` },
  ]);

  const similarSeries = await getSimilarSeries(series, 8);

  return (
    <article className="min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seriesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Cinematic Hero Backdrop */}
      <div className="relative w-full min-h-[420px] sm:min-h-[540px] lg:min-h-[620px] flex items-end bg-[#0B0F19]">
        <div className="absolute inset-0 z-0">
          <Image
            src={series.backdropPath || series.posterPath || 'https://picsum.photos/seed/series/1280/720'}
            alt={`${series.title} — Stream Complete TV Series on iptvltd IPTV`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top opacity-65 filter brightness-95"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/90 via-[#0B0F19]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 pt-6 sm:pt-14 lg:pt-24 w-full min-w-0 text-white">
          <Breadcrumbs
            items={[
              { label: 'Series', href: '/series' },
              { label: series.genres[0] || 'Drama', href: '/series' },
              { label: series.title },
            ]}
          />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-6 items-start">
            {/* Left: Poster */}
            <div className="w-48 sm:w-64 lg:w-72 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/15 relative aspect-[2/3] bg-[#0B0F19] mx-auto lg:mx-0">
              <Image
                src={series.posterPath || 'https://picsum.photos/seed/series/500/750'}
                alt={`Official Poster for ${series.title} — iptvltd Binge Watch`}
                fill
                priority
                sizes="(max-width: 768px) 192px, 288px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#FFB800] text-black text-[11px] font-black uppercase px-2 py-0.5 rounded shadow">
                {series.seasonsCount} {series.seasonsCount === 1 ? 'Season' : 'Seasons'}
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex-1 w-full min-w-0 space-y-4 sm:space-y-5 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white font-bold">
                  {series.year}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white font-semibold">
                  {series.certification || 'TV-MA'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-slate-300" />
                  {series.episodesCount} Episodes
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800]/20 text-[#FFB800] font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#FFB800]" />
                  {series.rating} / 10
                </span>
                {series.network && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#551e90] text-white font-bold">
                    {series.network}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                {series.title}
              </h1>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {series.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-slate-100"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <div className="space-y-1.5 max-w-3xl">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Series Overview
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {series.overview}
                </p>
              </div>

              {series.creator && (
                <div className="text-xs text-slate-300 pt-1">
                  <span className="text-white font-bold">Created by:</span> {series.creator}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3">
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-sm transition-all shadow-xl shadow-[#551e90]/40 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Streaming All Episodes</span>
                </Link>

                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-[#6e3da291] text-white font-semibold text-sm transition-all border border-white/20 flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-[#FFB800]" />
                  <span>Explore Subscription Plans</span>
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-300 pt-2">
                <span className="flex items-center gap-1.5 text-[#c7a7f0]">
                  <ShieldCheck className="w-4 h-4" /> Full Seasons & Subtitles Included
                </span>
                <span>•</span>
                <span>Instant Activation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Official Trailer Section */}
        {series.trailerYoutubeKey && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-[#551e90]" />
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Official Trailer
              </h2>
            </div>

            <div className="relative aspect-video max-w-4xl rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-2xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${series.trailerYoutubeKey}?rel=0&modestbranding=1`}
                title={`Official Trailer for ${series.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </section>
        )}

        {/* Cast Section */}
        {series.cast && series.cast.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Lead Cast & Stars
            </h2>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3">
              {series.cast.map((actor) => (
                <div
                  key={actor.id}
                  className="w-28 sm:w-36 flex-shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-center space-y-2 group"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mx-auto bg-white relative border border-slate-200">
                    <ActorImage
                      src={actor.profilePath}
                      name={actor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 truncate">{actor.name}</h4>
                    <p className="text-[11px] text-slate-600 truncate">{actor.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Subscription Conversion Banner */}
        <section className="p-5 sm:p-8 lg:p-10 rounded-2xl bg-gradient-to-r from-slate-50 via-slate-50 to-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Instant Access
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Watch {series.title} & 15,000+ Series Anytime
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg">
              Enjoy all {series.seasonsCount} seasons in crystal-clear quality without commercial interruptions. Compatible with IBO Player, TiviMate, and Smarters.
            </p>
          </div>
          <Link
            href="/pricing"
            className="w-full md:w-auto text-center px-8 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-sm shadow-xl shadow-[#551e90]/40 flex-shrink-0 transition-transform hover:scale-105"
          >
            Explore Subscription Plans
          </Link>
        </section>

        {/* Similar Shows Carousel */}
        <ContentRow flush title="Similar TV Shows You Might Enjoy">
          {similarSeries.map((s) => (
            <div key={s.id} className="w-[148px] sm:w-[190px] md:w-[210px] flex-shrink-0 snap-start">
              <SeriesCard series={s} />
            </div>
          ))}
        </ContentRow>
      </div>
    </article>
  );
}

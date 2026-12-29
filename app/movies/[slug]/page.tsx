import React from 'react';
import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  Clock,
  Calendar,
  Play,
  Bookmark,
  Share2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Film,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import MovieCard from '@/components/MovieCard';
import ContentRow from '@/components/ContentRow';
import ActorImage from '@/components/ActorImage';
import { getMovieDetails, getSimilarMovies } from '@/lib/tmdb';
import { constructMetadata } from '@/lib/seo';
import { getMovieSchema, getBreadcrumbSchema } from '@/lib/schema';

interface MoviePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { slug } = await params;
  const movie = await getMovieDetails(slug);

  if (!movie) {
    return constructMetadata({
      title: 'Movie Not Found',
      description: 'The requested movie could not be located in our catalog.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: `${movie.title} (${movie.year}) — Cast, Trailer, Details & Stream`,
    description: movie.overview?.trim()
      ? movie.overview.slice(0, 155)
      : `Stream ${movie.title} (${movie.year}) in 4K Ultra HD with multi-language subtitles on iptvltd.`,
    canonical: `/movies/${movie.slug}`,
    ogImage: movie.backdropPath || movie.posterPath,
  });
}

export default async function MovieDetailPage({ params }: MoviePageProps) {
  const { slug } = await params;
  const movie = await getMovieDetails(slug);

  if (!movie) {
    notFound();
  }

  if (slug !== movie.slug && !/^\d+-/.test(slug)) {
    permanentRedirect(`/movies/${movie.slug}`);
  }

  const movieSchema = getMovieSchema(movie);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Movies', url: '/movies' },
    { name: movie.genres[0] || 'Catalog', url: '/movies' },
    { name: movie.title, url: `/movies/${movie.slug}` },
  ]);

  // Find 8 contextually similar movies (TMDB live if enabled, else genre/curated match)
  const similarMovies = await getSimilarMovies(movie, 8);

  return (
    <article className="min-h-screen overflow-x-hidden">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(movieSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Cinematic Hero Backdrop */}
      <div className="relative w-full min-h-[420px] sm:min-h-[540px] lg:min-h-[620px] flex items-end bg-[#0B0F19]">
        {/* Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={movie.backdropPath || movie.posterPath || 'https://picsum.photos/seed/movie/1280/720'}
            alt={`${movie.title} — Stream in 4K on iptvltd IPTV`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top opacity-65 filter brightness-95"
            referrerPolicy="no-referrer"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/90 via-[#0B0F19]/50 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 pt-6 sm:pt-14 lg:pt-24 w-full min-w-0 text-white">
          <Breadcrumbs
            items={[
              { label: 'Movies', href: '/movies' },
              { label: movie.genres[0] || 'Cinema', href: '/movies' },
              { label: movie.title },
            ]}
          />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mt-6 items-start">
            {/* Left: Poster */}
            <div className="w-48 sm:w-64 lg:w-72 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/15 relative aspect-[2/3] bg-[#0B0F19] mx-auto lg:mx-0">
              <Image
                src={movie.posterPath || 'https://picsum.photos/seed/movie/500/750'}
                alt={`Official Poster for ${movie.title} — iptvltd Cinema`}
                fill
                priority
                sizes="(max-width: 768px) 192px, 288px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#551e90] text-white text-[11px] font-black uppercase px-2 py-0.5 rounded shadow">
                4K UHD
              </div>
            </div>

            {/* Right: Metadata & Details */}
            <div className="flex-1 w-full min-w-0 space-y-4 sm:space-y-5 text-center lg:text-left">
              {/* Badges: Quality, Rating, Year, Runtime, Certification */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white font-bold">
                  {movie.year}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white font-semibold">
                  {movie.certification || 'PG-13'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                  {movie.runtime} min
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800]/20 text-[#FFB800] font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#FFB800]" />
                  {movie.rating} / 10
                </span>
              </div>

              {/* H1 Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                {movie.title}
              </h1>

              {/* Genres */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-slate-100"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Tagline */}
              {movie.tagLine && (
                <p className="text-sm sm:text-base italic text-[#FFB800] font-medium">
                  &ldquo;{movie.tagLine}&rdquo;
                </p>
              )}

              {/* Overview */}
              <div className="space-y-1.5 max-w-3xl">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Synopsis
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {movie.overview}
                </p>
              </div>

              {/* Director & Details */}
              {movie.director && (
                <div className="text-xs text-slate-300 pt-1">
                  <span className="text-white font-bold">Director:</span> {movie.director}
                </div>
              )}

              {/* Primary Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3">
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-sm transition-all shadow-xl shadow-[#551e90]/40 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Watch Now in 4K UHD</span>
                </Link>

                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-[#6e3da291] text-white font-semibold text-sm transition-all border border-white/20 flex items-center justify-center gap-2 backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-[#FFB800]" />
                  <span>Get Subscription Plans</span>
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-300 pt-2">
                <span className="flex items-center gap-1.5 text-[#c7a7f0]">
                  <ShieldCheck className="w-4 h-4" /> Ready on Firestick & Smart TV
                </span>
                <span>•</span>
                <span>Instant Activation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Official Trailer Section */}
        {movie.trailerYoutubeKey && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-[#551e90]" />
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Official Trailer
              </h2>
            </div>

            <div className="relative aspect-video max-w-4xl rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-2xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${movie.trailerYoutubeKey}?rel=0&modestbranding=1`}
                title={`Official Trailer for ${movie.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </section>
        )}

        {/* Cast Section */}
        {movie.cast && movie.cast.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Top Cast & Characters
            </h2>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-3">
              {movie.cast.map((actor) => (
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
              Unlock Complete Catalog
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Watch {movie.title} & 60,000+ Movies Today
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg">
              Stream on Smart TVs, Amazon Firestick, Apple TV, and Android with fast 15-minute activation and 24/7 technical desk support.
            </p>
          </div>
          <Link
            href="/pricing"
            className="w-full md:w-auto text-center px-8 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-sm shadow-xl shadow-[#551e90]/40 flex-shrink-0 transition-transform hover:scale-105"
          >
            Explore Subscription Plans
          </Link>
        </section>

        {/* Similar Titles Carousel */}
        <ContentRow flush title="Similar Movies You Might Enjoy">
          {similarMovies.map((similar) => (
            <div key={similar.id} className="w-[148px] sm:w-[190px] md:w-[210px] flex-shrink-0 snap-start">
              <MovieCard movie={similar} />
            </div>
          ))}
        </ContentRow>
      </div>
    </article>
  );
}

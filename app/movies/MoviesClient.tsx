'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Film,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Loader2,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import ContentRow from '@/components/ContentRow';
import Breadcrumbs from '@/components/Breadcrumbs';
import { CURATED_MOVIES } from '@/lib/catalog-data';
import { Movie } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';

const GENRES = [
  'All',
  'Action',
  'Sci-Fi',
  'Drama',
  'Crime',
  'Thriller',
  'Animation',
  'Adventure',
  'Comedy',
];

const INITIAL_COUNT = 12;
const LOAD_MORE_STEP = 12;

export default function MoviesClient({ initialMovies = CURATED_MOVIES }: { initialMovies?: Movie[] }) {
  const rawMovies = initialMovies.length > 0 ? initialMovies : CURATED_MOVIES;
  const moviesCatalog = Array.from(new Map(rawMovies.map((m) => [m.id, m])).values());
  const { lang, t, isRTL } = useLanguage();

  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'rating' | 'latest' | 'title'>('rating');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  const i18nTexts = {
    ar: {
      allCollectionTitle: 'استكشف سينما 4K وجميع الأفلام',
      allCollectionSubtitle: 'تصفح أحدث إنتاجات هوليوود وأقوى سلاسل الأفلام العالمية بأعلى جودة وبدون تقطيع',
      allGenres: 'الكل',
      searchPlaceholder: 'ابحث عن فيلم بالاسم...',
      sortBy: 'الترتيب:',
      topRated: 'الأعلى تقييماً ⭐',
      latest: 'الأحدث إصداراً 📅',
      titleAZ: 'أبجدياً (A-Z)',
      showing: 'عرض',
      of: 'من أصل',
      moviesCount: 'فيلم',
      loadMore: 'تحميل المزيد من الأفلام',
      loading: 'جاري التحميل...',
      allLoaded: 'تم عرض جميع الأفلام المتوفرة في هذه الفئة',
      noResults: 'لا توجد أفلام تطابق معايير البحث',
      clearFilter: 'إعادة ضبط الفلاتر',
      remaining: 'متبقي',
    },
    fr: {
      allCollectionTitle: 'Collection Complète Cinéma 4K',
      allCollectionSubtitle: 'Découvrez tous les blockbusters et chefs-d’œuvre du cinéma en streaming ultra haute définition',
      allGenres: 'Tous',
      searchPlaceholder: 'Rechercher un film...',
      sortBy: 'Trier par :',
      topRated: 'Mieux notés ⭐',
      latest: 'Plus récents 📅',
      titleAZ: 'Titre (A-Z)',
      showing: 'Affichage de',
      of: 'sur',
      moviesCount: 'films',
      loadMore: 'Charger plus de films',
      loading: 'Chargement...',
      allLoaded: 'Tous les films de cette catégorie sont affichés',
      noResults: 'Aucun film ne correspond à votre recherche',
      clearFilter: 'Réinitialiser les filtres',
      remaining: 'restants',
    },
    en: {
      allCollectionTitle: 'Explore Complete 4K Cinema Collection',
      allCollectionSubtitle: 'Browse Hollywood blockbusters, award-winning cinema, and classics in uncompressed 4K UHD',
      allGenres: 'All',
      searchPlaceholder: 'Search movies by title...',
      sortBy: 'Sort by:',
      topRated: 'Top Rated ⭐',
      latest: 'Latest Release 📅',
      titleAZ: 'Title (A-Z)',
      showing: 'Showing',
      of: 'of',
      moviesCount: 'movies',
      loadMore: 'Load More Movies',
      loading: 'Loading...',
      allLoaded: 'All available movies in this category are displayed',
      noResults: 'No movies match your search criteria',
      clearFilter: 'Reset Filters',
      remaining: 'remaining',
    },
    es: {
      allCollectionTitle: 'Colección Completa de Cine 4K',
      allCollectionSubtitle: 'Explora todos los estrenos y películas galardonadas en calidad ultra alta definición',
      allGenres: 'Todos',
      searchPlaceholder: 'Buscar película...',
      sortBy: 'Ordenar por:',
      topRated: 'Mejor valoradas ⭐',
      latest: 'Más recientes 📅',
      titleAZ: 'Título (A-Z)',
      showing: 'Mostrando',
      of: 'de',
      moviesCount: 'películas',
      loadMore: 'Cargar más películas',
      loading: 'Cargando...',
      allLoaded: 'Todas las películas disponibles están cargadas',
      noResults: 'No se encontraron películas',
      clearFilter: 'Restablecer filtros',
      remaining: 'restantes',
    },
    it: {
      allCollectionTitle: 'Collezione Completa Cinema 4K',
      allCollectionSubtitle: 'Esplora tutti i blockbuster e capolavori cinematografici in streaming 4K Ultra HD',
      allGenres: 'Tutti',
      searchPlaceholder: 'Cerca film per titolo...',
      sortBy: 'Ordina per:',
      topRated: 'I più votati ⭐',
      latest: 'Più recenti 📅',
      titleAZ: 'Titolo (A-Z)',
      showing: 'Visualizzazione di',
      of: 'su',
      moviesCount: 'film',
      loadMore: 'Carica altri film',
      loading: 'Caricamento in corso...',
      allLoaded: 'Tutti i film disponibili sono stati caricati',
      noResults: 'Nessun film trovato',
      clearFilter: 'Reimposta filtri',
      remaining: 'rimanenti',
    },
  };

  const texts = i18nTexts[lang as keyof typeof i18nTexts] || i18nTexts.ar;

  // Filter & Sort Logic
  const filteredMovies = useMemo(() => {
    let result = [...moviesCatalog];

    // Filter by Genre
    if (selectedGenre !== 'All') {
      result = result.filter((m) =>
        m.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.overview.toLowerCase().includes(q) ||
          m.director?.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'latest') {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [moviesCatalog, selectedGenre, searchQuery, sortBy]);

  // Handle Load More
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + LOAD_MORE_STEP);
      setIsLoadingMore(false);
    }, 280);
  };

  // Reset pagination on genre/search change
  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
    setVisibleCount(INITIAL_COUNT);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(INITIAL_COUNT);
  };

  const visibleMovies = filteredMovies.slice(0, visibleCount);
  const hasMore = visibleCount < filteredMovies.length;
  const remainingCount = Math.max(0, filteredMovies.length - visibleCount);

  // Spotlight rows from all movies (deduplicated by movie.id)
  const trending = moviesCatalog.slice(0, 10);
  const sciFiAndActionMovies = moviesCatalog
    .filter((m) => m.genres.includes('Sci-Fi') || m.genres.includes('Action'))
    .slice(0, 10);
  const dramaMovies = moviesCatalog.filter((m) => m.genres.includes('Drama'));

  return (
    <div className="min-h-screen py-6 sm:py-10 relative overflow-x-hidden">
      {/* Subtle Background Accent */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none bg-repeat"
        style={{ backgroundImage: `url('/backrond.png')`, backgroundSize: '400px' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <Breadcrumbs items={[{ label: t.nav.movies }]} />

        {/* Page Headline */}
        <div className="mt-4 mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#551e90]/15 border border-[#551e90]/30 text-[#551e90] text-xs font-bold">
            <Film className="w-3.5 h-3.5" />
            <span>{t.catalog.moviesBadge} • 4K UHD</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            {t.catalog.moviesTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            {t.catalog.moviesSubtitle}
          </p>
        </div>

        {/* Featured Movie Banner */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-10 sm:mb-12 border border-slate-200 min-h-[320px] sm:min-h-[360px] lg:aspect-[21/9] bg-[#0B0F19] flex items-end p-5 sm:p-8 lg:p-10 shadow-2xl">
          <Image
            src="https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg"
            alt="iptvltd IPTV Featured 4K Movie — Inception"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-75 filter contrast-110"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/90 via-[#0B0F19]/40 to-transparent" />
          <div className="relative z-10 max-w-xl w-full space-y-2.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#551e90] text-white uppercase tracking-wider shadow">
              Featured 4K Cinema
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Inception (2010)
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">
              Christopher Nolan&apos;s mind-bending masterpiece featuring Leonardo DiCaprio. Stream in uncompressed 4K with multi-language subtitle tracks.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <Link
                href="/movies/27205-inception"
                className="px-5 py-2.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-xs sm:text-sm font-bold text-center shadow-lg shadow-[#551e90]/40 transition-all hover:scale-[1.02]"
              >
                {t.catalog.moviesTitle}
              </Link>
              <Link
                href="/pricing"
                className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-[#6e3da291] text-white border border-white/20 text-xs sm:text-sm font-semibold text-center backdrop-blur-md transition-colors"
              >
                {t.hero.primaryCta}
              </Link>
            </div>
          </div>
        </div>

        {/* Curated Spotlight Horizontal Rows */}
        <div className="space-y-4 mb-12 sm:mb-16">
          <ContentRow flush title={t.catalog.trending} subtitle={t.catalog.moviesSubtitle}>
            {trending.map((movie) => (
              <div key={movie.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </ContentRow>

          <ContentRow flush title={`${t.catalog.sciFi} & ${t.catalog.action}`} subtitle={t.catalog.moviesSubtitle}>
            {sciFiAndActionMovies.map((movie) => (
              <div key={movie.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </ContentRow>

          <ContentRow flush title={t.catalog.drama} subtitle={t.catalog.moviesSubtitle}>
            {dramaMovies.slice(0, 10).map((movie) => (
              <div key={movie.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </ContentRow>
        </div>

        {/* ================================================================= */}
        {/* COMPREHENSIVE ALL MOVIES GRID & LOAD MORE SECTION                 */}
        {/* ================================================================= */}
        <div className="pt-8 border-t border-slate-200 space-y-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#551e90]/15 border border-[#551e90]/25 text-[#551e90] text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{moviesCatalog.length} {texts.moviesCount} 4K UHD</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {texts.allCollectionTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-1">
                {texts.allCollectionSubtitle}
              </p>
            </div>

            {/* Counter Badge */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-800">
                {texts.showing} <span className="text-[#551e90] font-black">{Math.min(visibleCount, filteredMovies.length)}</span> {texts.of} <span className="text-slate-900 font-black">{filteredMovies.length}</span> {texts.moviesCount}
              </span>
            </div>
          </div>

          {/* Controls Bar: Genre Pills + Search + Sort */}
          <div className="space-y-4">
            {/* Genre Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
              {GENRES.map((genre) => {
                const isSelected = selectedGenre === genre;
                const label = genre === 'All' ? texts.allGenres : genre;
                return (
                  <button
                    key={genre}
                    onClick={() => handleGenreChange(genre)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                      isSelected
                        ? 'bg-[#551e90] text-white shadow-md shadow-[#551e90]/25'
                        : 'bg-white hover:bg-[#6e3da291] hover:text-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Search and Sort Row */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Search Bar */}
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-600" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder={texts.searchPlaceholder}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400/60 focus:outline-none focus:border-[#551e90]/50 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setVisibleCount(INITIAL_COUNT);
                    }}
                    className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-600 hover:text-slate-900"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-slate-600" />
                <span className="text-xs text-slate-600 hidden sm:inline">{texts.sortBy}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#551e90]/50 cursor-pointer w-full sm:w-auto"
                >
                  <option value="rating">{texts.topRated}</option>
                  <option value="latest">{texts.latest}</option>
                  <option value="title">{texts.titleAZ}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Movies Grid */}
          {filteredMovies.length === 0 ? (
            <div className="py-16 text-center space-y-4 rounded-3xl bg-white border border-slate-200">
              <Film className="w-12 h-12 text-slate-600/40 mx-auto" />
              <div className="space-y-1">
                <p className="text-base font-bold text-slate-900">{texts.noResults}</p>
                <p className="text-xs text-slate-600">&quot;{searchQuery}&quot;</p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGenre('All');
                  setVisibleCount(INITIAL_COUNT);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors cursor-pointer"
              >
                {texts.clearFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5">
              {visibleMovies.map((movie) => (
                <div key={movie.id} className="min-w-0 animate-in fade-in duration-300">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          )}

          {/* ================================================================= */}
          {/* LOAD MORE BUTTON & STATUS BAR                                     */}
          {/* ================================================================= */}
          {filteredMovies.length > 0 && (
            <div className="pt-6 pb-12 flex flex-col items-center justify-center space-y-4">
              {/* Progress Bar */}
              <div className="w-full max-w-xs space-y-1.5 text-center">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#551e90] to-[#6a3ba2] rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.min(100, (visibleCount / filteredMovies.length) * 100)}%`,
                    }}
                  />
                </div>
                <span className="text-[11px] font-mono text-slate-600">
                  {Math.min(visibleCount, filteredMovies.length)} / {filteredMovies.length} {texts.moviesCount}
                </span>
              </div>

              {/* Load More Button or Finished State */}
              {hasMore ? (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="w-full sm:w-auto justify-center px-8 py-3.5 rounded-2xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-sm shadow-xl shadow-[#551e90]/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{texts.loading}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>
                        {texts.loadMore} ({remainingCount} {texts.remaining})
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#551e90]" />
                  <span>
                    {texts.allLoaded} ({filteredMovies.length} {texts.moviesCount})
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

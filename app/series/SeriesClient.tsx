'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Tv,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Loader2,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import SeriesCard from '@/components/SeriesCard';
import ContentRow from '@/components/ContentRow';
import Breadcrumbs from '@/components/Breadcrumbs';
import { CURATED_SERIES } from '@/lib/catalog-data';
import { Series } from '@/lib/types';
import { useLanguage } from '@/lib/i18n/context';

const GENRES = [
  'All',
  'Drama',
  'Crime',
  'Sci-Fi',
  'Action',
  'Mystery',
  'Animation',
  'Comedy',
];

const INITIAL_COUNT = 12;
const LOAD_MORE_STEP = 12;

export default function SeriesClient({ initialSeries = CURATED_SERIES }: { initialSeries?: Series[] }) {
  const rawSeries = initialSeries.length > 0 ? initialSeries : CURATED_SERIES;
  const seriesCatalog = Array.from(new Map(rawSeries.map((s) => [s.id, s])).values());
  const { lang, t } = useLanguage();

  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'rating' | 'latest' | 'seasons' | 'title'>('rating');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_COUNT);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  const i18nTexts = {
    ar: {
      allCollectionTitle: 'مكتبة المسلسلات الكاملة والعروض الحصرية',
      allCollectionSubtitle: 'شاهد مواسم كاملة من أشهر مسلسلات HBO، Netflix، وAMC بجودة 4K مع ترجمة متعددة',
      allGenres: 'الكل',
      searchPlaceholder: 'ابحث عن مسلسل بالاسم...',
      sortBy: 'الترتيب:',
      topRated: 'الأعلى تقييماً ⭐',
      latest: 'الأحدث إصداراً 📅',
      seasons: 'الأكثر مواسم 📺',
      titleAZ: 'أبجدياً (A-Z)',
      showing: 'عرض',
      of: 'من أصل',
      seriesCount: 'مسلسل',
      loadMore: 'تحميل المزيد من المسلسلات',
      loading: 'جاري التحميل...',
      allLoaded: 'تم عرض جميع المسلسلات المتوفرة في هذه الفئة',
      noResults: 'لا توجد مسلسلات تطابق معايير البحث',
      clearFilter: 'إعادة ضبط الفلاتر',
      remaining: 'متبقي',
    },
    fr: {
      allCollectionTitle: 'Bibliothèque Complète de Séries TV',
      allCollectionSubtitle: 'Regardez toutes les saisons intégrales de HBO, Netflix et AMC en 4K Ultra HD sans coupure',
      allGenres: 'Toutes',
      searchPlaceholder: 'Rechercher une série...',
      sortBy: 'Trier par :',
      topRated: 'Mieux notées ⭐',
      latest: 'Plus récentes 📅',
      seasons: 'Nombre de saisons 📺',
      titleAZ: 'Titre (A-Z)',
      showing: 'Affichage de',
      of: 'sur',
      seriesCount: 'séries',
      loadMore: 'Charger plus de séries',
      loading: 'Chargement...',
      allLoaded: 'Toutes les séries de cette catégorie sont affichées',
      noResults: 'Aucune série ne correspond à votre recherche',
      clearFilter: 'Réinitialiser les filtres',
      remaining: 'restantes',
    },
    en: {
      allCollectionTitle: 'Complete TV Shows & Series Library',
      allCollectionSubtitle: 'Binge full seasons from HBO, Netflix, AMC, and FX in pristine 4K UHD with multi-audio tracks',
      allGenres: 'All',
      searchPlaceholder: 'Search series by title...',
      sortBy: 'Sort by:',
      topRated: 'Top Rated ⭐',
      latest: 'Latest Release 📅',
      seasons: 'Most Seasons 📺',
      titleAZ: 'Title (A-Z)',
      showing: 'Showing',
      of: 'of',
      seriesCount: 'series',
      loadMore: 'Load More Series',
      loading: 'Loading...',
      allLoaded: 'All available series in this category are displayed',
      noResults: 'No series match your search criteria',
      clearFilter: 'Reset Filters',
      remaining: 'remaining',
    },
    es: {
      allCollectionTitle: 'Biblioteca Completa de Series de TV',
      allCollectionSubtitle: 'Disfruta de temporadas completas de HBO, Netflix y AMC en 4K Ultra HD sin cortes',
      allGenres: 'Todas',
      searchPlaceholder: 'Buscar serie...',
      sortBy: 'Ordenar por:',
      topRated: 'Mejor valoradas ⭐',
      latest: 'Más recientes 📅',
      seasons: 'Más temporadas 📺',
      titleAZ: 'Título (A-Z)',
      showing: 'Mostrando',
      of: 'de',
      seriesCount: 'series',
      loadMore: 'Cargar más series',
      loading: 'Cargando...',
      allLoaded: 'Todas las series disponibles están cargadas',
      noResults: 'No se encontraron series',
      clearFilter: 'Restablecer filtros',
      remaining: 'restantes',
    },
    it: {
      allCollectionTitle: 'Libreria Completa Serie TV',
      allCollectionSubtitle: 'Guarda tutte le stagioni complete di HBO, Netflix e AMC in 4K Ultra HD senza blocchi',
      allGenres: 'Tutte',
      searchPlaceholder: 'Cerca serie per titolo...',
      sortBy: 'Ordina per:',
      topRated: 'Le più votate ⭐',
      latest: 'Più recenti 📅',
      seasons: 'Più stagioni 📺',
      titleAZ: 'Titolo (A-Z)',
      showing: 'Visualizzazione di',
      of: 'su',
      seriesCount: 'serie',
      loadMore: 'Carica altre serie',
      loading: 'Caricamento in corso...',
      allLoaded: 'Tutte le serie disponibili sono state caricate',
      noResults: 'Nessuna serie trovata',
      clearFilter: 'Reimposta filtri',
      remaining: 'rimanenti',
    },
  };

  const texts = i18nTexts[lang as keyof typeof i18nTexts] || i18nTexts.ar;

  // Filter & Sort Logic
  const filteredSeries = useMemo(() => {
    let result = [...seriesCatalog];

    // Filter by Genre
    if (selectedGenre !== 'All') {
      result = result.filter((s) =>
        s.genres.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase()))
      );
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.overview.toLowerCase().includes(q) ||
          s.network?.toLowerCase().includes(q) ||
          s.creator?.toLowerCase().includes(q) ||
          s.genres.some((g) => g.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'latest') {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'seasons') {
      result.sort((a, b) => b.seasonsCount - a.seasonsCount);
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [seriesCatalog, selectedGenre, searchQuery, sortBy]);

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

  const visibleSeries = filteredSeries.slice(0, visibleCount);
  const hasMore = visibleCount < filteredSeries.length;
  const remainingCount = Math.max(0, filteredSeries.length - visibleCount);

  // Spotlight rows from all series
  const trending = seriesCatalog.slice(0, 10);
  const dramas = seriesCatalog.filter((s) => s.genres.includes('Drama'));
  const sciFi = seriesCatalog.filter((s) => s.genres.includes('Sci-Fi') || s.genres.includes('Sci-Fi & Fantasy'));

  return (
    <div className="min-h-screen py-6 sm:py-10 relative overflow-x-hidden">
      {/* Subtle Background Accent */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none bg-repeat"
        style={{ backgroundImage: `url('/backrond.png')`, backgroundSize: '400px' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <Breadcrumbs items={[{ label: t.nav.series }]} />

        {/* Headline */}
        <div className="mt-4 mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB800]/15 border border-[#FFB800]/30 text-amber-600 text-xs font-bold">
            <Tv className="w-3.5 h-3.5" />
            <span>{t.catalog.seriesBadge} • Full Box Sets</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            {t.catalog.seriesTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            {t.catalog.seriesSubtitle}
          </p>
        </div>

        {/* Featured Series Hero Box */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-10 sm:mb-12 border border-slate-200 min-h-[320px] sm:min-h-[360px] lg:aspect-[21/9] bg-[#0B0F19] flex items-end p-5 sm:p-8 lg:p-10 shadow-2xl">
          <Image
            src="https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg"
            alt="iptvltd IPTV Featured TV Series — Breaking Bad"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-75 filter contrast-110"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/90 via-[#0B0F19]/40 to-transparent" />
          <div className="relative z-10 max-w-xl w-full space-y-2.5">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFB800] text-black uppercase tracking-wider shadow">
              Featured 4K Series
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Breaking Bad (5 Seasons)
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">
              Bryan Cranston stars as Walter White in one of the most celebrated television dramas in history. Full 62 episodes available on-demand.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <Link
                href="/series/1396-breaking-bad"
                className="px-5 py-2.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-xs sm:text-sm font-bold text-center shadow-lg shadow-[#551e90]/40 transition-all hover:scale-[1.02]"
              >
                {t.catalog.seriesTitle}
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
          <ContentRow flush title={t.catalog.trending} subtitle={t.catalog.seriesSubtitle}>
            {trending.map((series) => (
              <div key={series.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                <SeriesCard series={series} />
              </div>
            ))}
          </ContentRow>

          <ContentRow flush title={t.catalog.drama} subtitle={t.catalog.seriesSubtitle}>
            {dramas.slice(0, 10).map((series) => (
              <div key={series.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                <SeriesCard series={series} />
              </div>
            ))}
          </ContentRow>

          {sciFi.length > 0 && (
            <ContentRow flush title={t.catalog.sciFi} subtitle={t.catalog.seriesSubtitle}>
              {sciFi.slice(0, 10).map((series) => (
                <div key={series.id} className="w-[148px] sm:w-[190px] md:w-[215px] flex-shrink-0 snap-start">
                  <SeriesCard series={series} />
                </div>
              ))}
            </ContentRow>
          )}
        </div>

        {/* ================================================================= */}
        {/* COMPREHENSIVE ALL SERIES GRID & LOAD MORE SECTION                 */}
        {/* ================================================================= */}
        <div className="pt-8 border-t border-slate-200 space-y-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB800]/15 border border-[#FFB800]/25 text-amber-600 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{seriesCatalog.length} {texts.seriesCount} Available</span>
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
                {texts.showing} <span className="text-amber-600 font-black">{Math.min(visibleCount, filteredSeries.length)}</span> {texts.of} <span className="text-slate-900 font-black">{filteredSeries.length}</span> {texts.seriesCount}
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
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400/60 focus:outline-none focus:border-[#FFB800]/50 transition-colors"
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
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#FFB800]/50 cursor-pointer w-full sm:w-auto"
                >
                  <option value="rating">{texts.topRated}</option>
                  <option value="latest">{texts.latest}</option>
                  <option value="seasons">{texts.seasons}</option>
                  <option value="title">{texts.titleAZ}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Series Grid */}
          {filteredSeries.length === 0 ? (
            <div className="py-16 text-center space-y-4 rounded-3xl bg-white border border-slate-200">
              <Tv className="w-12 h-12 text-slate-600/40 mx-auto" />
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
              {visibleSeries.map((series) => (
                <div key={series.id} className="min-w-0 animate-in fade-in duration-300">
                  <SeriesCard series={series} />
                </div>
              ))}
            </div>
          )}

          {/* ================================================================= */}
          {/* LOAD MORE BUTTON & STATUS BAR                                     */}
          {/* ================================================================= */}
          {filteredSeries.length > 0 && (
            <div className="pt-6 pb-12 flex flex-col items-center justify-center space-y-4">
              {/* Progress Bar */}
              <div className="w-full max-w-xs space-y-1.5 text-center">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#551e90] to-[#6a3ba2] rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.min(100, (visibleCount / filteredSeries.length) * 100)}%`,
                    }}
                  />
                </div>
                <span className="text-[11px] font-mono text-slate-600">
                  {Math.min(visibleCount, filteredSeries.length)} / {filteredSeries.length} {texts.seriesCount}
                </span>
              </div>

              {/* Load More Button or Finished State */}
              {hasMore ? (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="w-full sm:w-auto justify-center px-8 py-3.5 rounded-2xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-sm shadow-xl shadow-[#551e90]/25 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer disabled:opacity-70 disabled:hover:scale-100"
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
                    {texts.allLoaded} ({filteredSeries.length} {texts.seriesCount})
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

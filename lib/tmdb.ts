import { CURATED_MOVIES, CURATED_SERIES } from './catalog-data';
import { Movie, Series, CastMember, SearchResultItem } from './types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

// In-memory cache for fast SSR response and minimizing redundant rate-limited requests
const cache = new Map<string, { timestamp: number; data: unknown }>();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!TMDB_API_KEY) {
    return null;
  }

  const queryParams = new URLSearchParams({
    api_key: TMDB_API_KEY,
    language: 'en-US',
    ...params,
  });

  const url = `${TMDB_BASE_URL}${endpoint}?${queryParams.toString()}`;

  const cached = cache.get(url);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data as T;
  }

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: {
        Accept: 'application/json',
      },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    cache.set(url, { timestamp: Date.now(), data });
    return data as T;
  } catch (error) {
    console.warn(`TMDB fetch failed for ${endpoint}:`, error);
    return null;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function toMediaSlug(id: number | string, rawSlugOrTitle: string): string {
  const clean = slugify(String(rawSlugOrTitle || '').replace(/^\d+-/, ''));
  return `${id}-${clean || 'stream'}`;
}

function normalizeMovie(movie: Movie): Movie {
  return {
    ...movie,
    slug: toMediaSlug(movie.id, movie.slug || movie.title),
  };
}

function normalizeSeries(series: Series): Series {
  return {
    ...series,
    slug: toMediaSlug(series.id, series.slug || series.title),
  };
}

const TMDB_GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
  10759: 'Action',
  10765: 'Sci-Fi',
  10768: 'War',
};

function mapTmdbGenres(genreIds: unknown, fallback: string[]): string[] {
  if (!Array.isArray(genreIds) || genreIds.length === 0) return fallback;
  const mapped = genreIds
    .map((id) => TMDB_GENRE_MAP[Number(id)])
    .filter((name): name is string => Boolean(name));
  return mapped.length > 0 ? Array.from(new Set(mapped)) : fallback;
}

function mapTmdbMovieItem(item: Record<string, unknown>, fallbackGenres: string[] = ['Popular', 'Trending']): Movie {
  const title = (item.title as string) || (item.original_title as string) || 'Untitled';
  const curatedMatch = CURATED_MOVIES.find((m) => Number(m.id) === Number(item.id));
  const releaseDate = (item.release_date as string) || '';
  return {
    id: item.id as number,
    title,
    slug: toMediaSlug(item.id as number, curatedMatch ? curatedMatch.slug : title),
    overview: (item.overview as string) || '',
    posterPath: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : '',
    backdropPath: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '',
    releaseDate,
    year: releaseDate ? new Date(releaseDate).getFullYear() : 2025,
    rating: Math.round(((item.vote_average as number) || 0) * 10) / 10,
    voteCount: (item.vote_count as number) || 0,
    genres: mapTmdbGenres(item.genre_ids, fallbackGenres),
    runtime: curatedMatch?.runtime || 120,
    certification: curatedMatch?.certification || 'PG-13',
    cast: curatedMatch?.cast || [],
  };
}

function mapTmdbSeriesItem(item: Record<string, unknown>, fallbackGenres: string[] = ['Drama', 'Trending']): Series {
  const title = (item.name as string) || (item.original_name as string) || 'Untitled Series';
  const curatedMatch = CURATED_SERIES.find((s) => Number(s.id) === Number(item.id));
  const firstAirDate = (item.first_air_date as string) || '';
  return {
    id: item.id as number,
    title,
    slug: toMediaSlug(item.id as number, curatedMatch ? curatedMatch.slug : title),
    overview: (item.overview as string) || '',
    posterPath: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : '',
    backdropPath: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '',
    firstAirDate,
    year: firstAirDate ? new Date(firstAirDate).getFullYear() : 2025,
    rating: Math.round(((item.vote_average as number) || 0) * 10) / 10,
    seasonsCount: curatedMatch?.seasonsCount || 1,
    episodesCount: curatedMatch?.episodesCount || 10,
    genres: mapTmdbGenres(item.genre_ids, fallbackGenres),
    certification: curatedMatch?.certification || 'TV-MA',
    cast: curatedMatch?.cast || [],
  };
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>('/trending/movie/week');
  if (data && data.results && data.results.length > 0) {
    return data.results.map((item) => mapTmdbMovieItem(item, ['Popular', 'Trending']));
  }
  return CURATED_MOVIES.map(normalizeMovie);
}

export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>('/movie/popular');
  if (data && data.results && data.results.length > 0) {
    return data.results.slice(0, 16).map((item) => mapTmdbMovieItem(item, ['Action', 'Thriller']));
  }
  return CURATED_MOVIES.map(normalizeMovie);
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>('/movie/top_rated');
  if (data && data.results && data.results.length > 0) {
    return data.results.slice(0, 16).map((item) => mapTmdbMovieItem(item, ['Top Rated', 'Cinema']));
  }
  return CURATED_MOVIES.map(normalizeMovie).sort((a, b) => b.rating - a.rating);
}

export async function getTrendingSeries(): Promise<Series[]> {
  const data = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>('/trending/tv/week');
  if (data && data.results && data.results.length > 0) {
    return data.results.map((item) => mapTmdbSeriesItem(item, ['Drama', 'Trending']));
  }
  return CURATED_SERIES.map(normalizeSeries);
}

export async function getPopularSeries(): Promise<Series[]> {
  const data = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>('/tv/popular');
  if (data && data.results && data.results.length > 0) {
    return data.results.slice(0, 16).map((item) => mapTmdbSeriesItem(item, ['Popular', 'Series']));
  }
  return CURATED_SERIES.map(normalizeSeries);
}

export async function getCatalogMovies(): Promise<Movie[]> {
  if (!TMDB_API_KEY) return CURATED_MOVIES.map(normalizeMovie);
  const [trending, popular] = await Promise.all([getTrendingMovies(), getPopularMovies()]);
  const merged = new Map<string, Movie>();
  for (const m of [...trending, ...popular, ...CURATED_MOVIES.map(normalizeMovie)]) {
    const key = String(m.id || m.slug);
    if (!merged.has(key)) merged.set(key, m);
  }
  return Array.from(merged.values());
}

export async function getCatalogSeries(): Promise<Series[]> {
  if (!TMDB_API_KEY) return CURATED_SERIES.map(normalizeSeries);
  const [trending, popular] = await Promise.all([getTrendingSeries(), getPopularSeries()]);
  const merged = new Map<string, Series>();
  for (const s of [...trending, ...popular, ...CURATED_SERIES.map(normalizeSeries)]) {
    const key = String(s.id || s.slug);
    if (!merged.has(key)) merged.set(key, s);
  }
  return Array.from(merged.values());
}

export async function getMovieDetails(slugOrId: string | number): Promise<Movie | null> {
  // First check curated movies (by {id}-{slug}, bare slug, or leading numeric ID)
  const normalizedSlug = String(slugOrId).toLowerCase();
  const leadingIdMatch = String(slugOrId).match(/^(\d+)(?:-|$)/);
  const tmdbMovieId = leadingIdMatch?.[1];

  const matched = CURATED_MOVIES.find(
    (m) =>
      m.slug === normalizedSlug ||
      toMediaSlug(m.id, m.slug) === normalizedSlug ||
      String(m.id) === String(slugOrId) ||
      (tmdbMovieId && String(m.id) === tmdbMovieId)
  );

  if (matched) {
    return normalizeMovie(matched);
  }

  if (TMDB_API_KEY && tmdbMovieId) {
    const tmdbData = await fetchFromTMDB<Record<string, unknown>>(`/movie/${tmdbMovieId}`, {
      append_to_response: 'credits,videos,similar',
    });

    if (tmdbData) {
      const credits = (tmdbData.credits as Record<string, unknown>) || {};
      const castArray = Array.isArray(credits.cast) ? credits.cast : [];
      const crewArray = Array.isArray(credits.crew) ? credits.crew : [];
      const videos = (tmdbData.videos as Record<string, unknown>) || {};
      const videoResults = Array.isArray(videos.results) ? videos.results : [];

      const director = crewArray.find((c: { job: string; name: string }) => c.job === 'Director')?.name;
      const trailer = videoResults.find(
        (v: { site: string; type: string; key: string }) =>
          v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
      )?.key;

      const cast: CastMember[] = castArray.slice(0, 10).map((c: { id: number; name: string; character: string; profile_path: string }) => ({
        id: c.id,
        name: c.name,
        character: c.character || 'Supporting Role',
        profilePath: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://picsum.photos/seed/actor/185/278',
      }));

      const genres = Array.isArray(tmdbData.genres)
        ? tmdbData.genres.map((g: { name: string }) => g.name)
        : ['Feature'];

      return {
        id: tmdbData.id as number,
        title: (tmdbData.title as string) || '',
        slug: toMediaSlug(tmdbData.id as number, (tmdbData.title as string) || String(slugOrId)),
        overview: (tmdbData.overview as string) || '',
        posterPath: tmdbData.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbData.poster_path}` : '',
        backdropPath: tmdbData.backdrop_path ? `https://image.tmdb.org/t/p/w1280${tmdbData.backdrop_path}` : '',
        releaseDate: (tmdbData.release_date as string) || '',
        year: tmdbData.release_date ? new Date(tmdbData.release_date as string).getFullYear() : 2024,
        rating: Math.round(((tmdbData.vote_average as number) || 0) * 10) / 10,
        voteCount: (tmdbData.vote_count as number) || 0,
        genres,
        runtime: (tmdbData.runtime as number) || 120,
        certification: 'PG-13',
        director,
        cast,
        trailerYoutubeKey: trailer,
        tagLine: (tmdbData.tagline as string) || '',
        language: (tmdbData.original_language as string) || 'en',
      };
    }
  }

  // Fallback: search curated by loose title match
  const loose = CURATED_MOVIES.find((m) =>
    m.title.toLowerCase().includes(normalizedSlug.replace(/-/g, ' '))
  );
  return loose ? normalizeMovie(loose) : null;
}

export async function getSeriesDetails(slugOrId: string | number): Promise<Series | null> {
  const normalizedSlug = String(slugOrId).toLowerCase();
  const leadingIdMatch = String(slugOrId).match(/^(\d+)(?:-|$)/);
  const tmdbSeriesId = leadingIdMatch?.[1];

  const matched = CURATED_SERIES.find(
    (s) =>
      s.slug === normalizedSlug ||
      toMediaSlug(s.id, s.slug) === normalizedSlug ||
      String(s.id) === String(slugOrId) ||
      (tmdbSeriesId && String(s.id) === tmdbSeriesId)
  );

  if (matched) {
    return normalizeSeries(matched);
  }

  if (TMDB_API_KEY && tmdbSeriesId) {
    const tmdbData = await fetchFromTMDB<Record<string, unknown>>(`/tv/${tmdbSeriesId}`, {
      append_to_response: 'credits,videos,similar',
    });

    if (tmdbData) {
      const credits = (tmdbData.credits as Record<string, unknown>) || {};
      const castArray = Array.isArray(credits.cast) ? credits.cast : [];
      const videos = (tmdbData.videos as Record<string, unknown>) || {};
      const videoResults = Array.isArray(videos.results) ? videos.results : [];

      const trailer = videoResults.find(
        (v: { site: string; type: string; key: string }) =>
          v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
      )?.key;

      const cast: CastMember[] = castArray.slice(0, 10).map((c: { id: number; name: string; character: string; profile_path: string }) => ({
        id: c.id,
        name: c.name,
        character: c.character || 'Series Lead',
        profilePath: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://picsum.photos/seed/actor/185/278',
      }));

      const genres = Array.isArray(tmdbData.genres)
        ? tmdbData.genres.map((g: { name: string }) => g.name)
        : ['Drama'];

      return {
        id: tmdbData.id as number,
        title: (tmdbData.name as string) || '',
        slug: toMediaSlug(tmdbData.id as number, (tmdbData.name as string) || String(slugOrId)),
        overview: (tmdbData.overview as string) || '',
        posterPath: tmdbData.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbData.poster_path}` : '',
        backdropPath: tmdbData.backdrop_path ? `https://image.tmdb.org/t/p/w1280${tmdbData.backdrop_path}` : '',
        firstAirDate: (tmdbData.first_air_date as string) || '',
        year: tmdbData.first_air_date ? new Date(tmdbData.first_air_date as string).getFullYear() : 2024,
        rating: Math.round(((tmdbData.vote_average as number) || 0) * 10) / 10,
        seasonsCount: (tmdbData.number_of_seasons as number) || 1,
        episodesCount: (tmdbData.number_of_episodes as number) || 10,
        genres,
        certification: 'TV-MA',
        creator: 'Showrunner',
        cast,
        trailerYoutubeKey: trailer,
        status: (tmdbData.status as string) || 'Ongoing',
      };
    }
  }

  const loose = CURATED_SERIES.find((s) =>
    s.title.toLowerCase().includes(normalizedSlug.replace(/-/g, ' '))
  );
  return loose ? normalizeSeries(loose) : null;
}

export async function getSimilarMovies(movie: Movie, count = 8): Promise<Movie[]> {
  const candidates = new Map<string, Movie>();

  if (TMDB_API_KEY && movie.id) {
    const tmdbSimilar = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>(
      `/movie/${movie.id}/similar`
    );
    if (tmdbSimilar?.results?.length) {
      for (const item of tmdbSimilar.results) {
        if (Number(item.id) === Number(movie.id)) continue;
        const mapped = mapTmdbMovieItem(item, movie.genres);
        if (mapped.posterPath && !candidates.has(String(mapped.id))) {
          candidates.set(String(mapped.id), mapped);
        }
      }
    }
  }

  const movieGenres = new Set(movie.genres.map((g) => g.toLowerCase()));
  const similarSlugs = new Set(movie.similarSlugs || []);

  const rankedCurated = CURATED_MOVIES.filter(
    (m) => m.slug !== movie.slug && Number(m.id) !== Number(movie.id)
  )
    .map((m) => {
      let score = 0;
      if (similarSlugs.has(m.slug)) score += 100;
      for (const g of m.genres) {
        if (movieGenres.has(g.toLowerCase())) score += 15;
      }
      if (movie.director && m.director === movie.director) score += 10;
      score += m.rating;
      return { item: m, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  for (const m of rankedCurated) {
    if (!candidates.has(String(m.id))) candidates.set(String(m.id), normalizeMovie(m));
  }

  return Array.from(candidates.values()).slice(0, count);
}

export async function getSimilarSeries(series: Series, count = 8): Promise<Series[]> {
  const candidates = new Map<string, Series>();

  if (TMDB_API_KEY && series.id) {
    const tmdbSimilar = await fetchFromTMDB<{ results: Array<Record<string, unknown>> }>(
      `/tv/${series.id}/similar`
    );
    if (tmdbSimilar?.results?.length) {
      for (const item of tmdbSimilar.results) {
        if (Number(item.id) === Number(series.id)) continue;
        const mapped = mapTmdbSeriesItem(item, series.genres);
        if (mapped.posterPath && !candidates.has(String(mapped.id))) {
          candidates.set(String(mapped.id), mapped);
        }
      }
    }
  }

  const seriesGenres = new Set(series.genres.map((g) => g.toLowerCase()));
  const similarSlugs = new Set(series.similarSlugs || []);

  const rankedCurated = CURATED_SERIES.filter(
    (s) => s.slug !== series.slug && Number(s.id) !== Number(series.id)
  )
    .map((s) => {
      let score = 0;
      if (similarSlugs.has(s.slug)) score += 100;
      for (const g of s.genres) {
        if (seriesGenres.has(g.toLowerCase())) score += 15;
      }
      if (series.network && s.network === series.network) score += 8;
      score += s.rating;
      return { item: s, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  for (const s of rankedCurated) {
    if (!candidates.has(String(s.id))) candidates.set(String(s.id), normalizeSeries(s));
  }

  return Array.from(candidates.values()).slice(0, count);
}

export function searchLocalContent(query: string): SearchResultItem[] {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();

  const results: SearchResultItem[] = [];

  // Movies
  for (const m of CURATED_MOVIES) {
    if (m.title.toLowerCase().includes(q) || m.genres.some((g) => g.toLowerCase().includes(q))) {
      const fullSlug = toMediaSlug(m.id, m.slug);
      results.push({
        id: m.id,
        title: m.title,
        slug: fullSlug,
        type: 'movie',
        year: m.year,
        category: m.genres.slice(0, 2).join(', '),
        rating: m.rating,
        image: m.posterPath,
        url: `/movies/${fullSlug}`,
      });
    }
  }

  // Series
  for (const s of CURATED_SERIES) {
    if (s.title.toLowerCase().includes(q) || s.genres.some((g) => g.toLowerCase().includes(q))) {
      const fullSlug = toMediaSlug(s.id, s.slug);
      results.push({
        id: s.id,
        title: s.title,
        slug: fullSlug,
        type: 'series',
        year: s.year,
        category: s.genres.slice(0, 2).join(', '),
        rating: s.rating,
        image: s.posterPath,
        url: `/series/${fullSlug}`,
      });
    }
  }

  return results.slice(0, 8);
}

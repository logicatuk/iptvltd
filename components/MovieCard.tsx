'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Star, Plus, Check } from 'lucide-react';
import { Movie } from '@/lib/types';

export default function MovieCard({ movie }: { movie: Movie }) {
  const [isSaved, setIsSaved] = useState(false);
  const href = `/movies/${/^\d+-/.test(movie.slug) ? movie.slug : `${movie.id}-${movie.slug}`}`;
  const fallbackPoster = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80';
  const [imgSrc, setImgSrc] = useState(movie.posterPath || fallbackPoster);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  return (
    <div className="group relative flex flex-col min-w-0 w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-slate-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1">
      <Link href={href} className="block relative aspect-[2/3] w-full overflow-hidden bg-white">
        <Image
          src={imgSrc}
          alt={`${movie.title} - Watch 4K Movie on iptvltd IPTV`}
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgSrc(fallbackPoster)}
        />

        {/* Top Badges */}
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10">
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#551e90] text-white tracking-wider shadow">
            4K HDR
          </span>
          <button
            onClick={toggleFavorite}
            aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
            className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-[#551e90] hover:text-white transition-colors"
          >
            {isSaved ? <Check className="w-3.5 h-3.5 text-white" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Desktop Hover Overlay with Play Button */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 z-10 hidden sm:flex">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-8 rounded-full bg-[#551e90] text-white flex items-center justify-center shadow-lg shadow-[#551e90]/50 group-hover:scale-110 transition-transform">
              <Play className="w-4 h-4 fill-white ml-0.5" />
            </span>
            <span className="text-xs font-semibold text-white">Stream Info</span>
          </div>

          <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed mb-1">
            {movie.overview}
          </p>

          <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1 border-t border-white/15">
            <span>{movie.runtime}m</span>
            <span>{movie.certification || 'PG-13'}</span>
          </div>
        </div>
      </Link>

      {/* Card Info (Always visible on mobile & standard desktop flow) */}
      <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-[#551e90] transition-colors">
            <Link href={href}>{movie.title}</Link>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 truncate">
            {movie.genres.slice(0, 2).join(' • ')}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 text-xs text-slate-600">
          <span>{movie.year}</span>
          <div className="flex items-center gap-1 text-amber-600 font-semibold">
            <Star className="w-3 h-3 fill-[#FFB800]" />
            <span>{movie.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

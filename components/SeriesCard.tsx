'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Plus, Check } from 'lucide-react';
import { Series } from '@/lib/types';

export default function SeriesCard({ series }: { series: Series }) {
  const [isSaved, setIsSaved] = useState(false);
  const href = `/series/${/^\d+-/.test(series.slug) ? series.slug : `${series.id}-${series.slug}`}`;
  const fallbackPoster = 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=500&auto=format&fit=crop&q=80';
  const [imgSrc, setImgSrc] = useState(series.posterPath || fallbackPoster);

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
          alt={`${series.title} - Stream Full Episodes on iptvltd IPTV`}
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
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FFB800] text-black tracking-wider shadow">
            {series.seasonsCount} {series.seasonsCount === 1 ? 'Season' : 'Seasons'}
          </span>
          <button
            onClick={toggleFavorite}
            aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
            className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-[#551e90] hover:text-white transition-colors"
          >
            {isSaved ? <Check className="w-3.5 h-3.5 text-white" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Hover backdrop overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 z-10 hidden sm:flex">
          <p className="text-xs text-slate-200 line-clamp-3 leading-relaxed mb-2">
            {series.overview}
          </p>
          <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1 border-t border-white/15">
            <span>{series.network || 'Premium'}</span>
            <span>{series.certification || 'TV-MA'}</span>
          </div>
        </div>
      </Link>

      <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-[#551e90] transition-colors">
            <Link href={href}>{series.title}</Link>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 truncate">
            {series.genres.slice(0, 2).join(' • ')}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 text-xs text-slate-600">
          <span>{series.year}</span>
          <div className="flex items-center gap-1 text-amber-600 font-semibold">
            <Star className="w-3 h-3 fill-[#FFB800]" />
            <span>{series.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

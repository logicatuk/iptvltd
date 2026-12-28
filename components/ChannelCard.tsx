'use client';

import React, { useState } from 'react';
import { Heart, Tv, Radio, Play } from 'lucide-react';
import { LiveChannel } from '@/lib/types';

export default function ChannelCard({ channel }: { channel: LiveChannel }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group relative flex flex-col rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-200 p-4 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-0.5">
      {/* Top Bar: Category, Quality Badge & Favorite */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-medium text-slate-600 px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
          {channel.category}
        </span>

        <div className="flex items-center gap-1.5">
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
              channel.quality === '4K'
                ? 'bg-[#FFB800] text-black font-extrabold'
                : 'bg-slate-100 text-slate-900'
            }`}
          >
            {channel.quality}
          </span>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            aria-label={isFavorite ? 'Remove channel from favorites' : 'Favorite channel'}
            className="p-1 rounded-md text-slate-600 hover:text-[#551e90] transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-[#551e90] text-[#551e90]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Center: Channel Logo & Channel Name */}
      <div className="flex items-center gap-3.5 mb-3.5">
        <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1.5 relative overflow-hidden flex-shrink-0 group-hover:border-[#551e90]/40 transition-colors">
          <img
            src={channel.logo}
            alt={`${channel.name} HD Live Stream Channel on iptvltd IPTV`}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-bold text-[#551e90]">CH {channel.number}</span>
            <span className="text-xs text-slate-600">({channel.countryCode})</span>
          </div>
          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#551e90] transition-colors truncate">
            {channel.name}
          </h4>
        </div>
      </div>

      {/* EPG Program Schedule */}
      <div className="mt-auto pt-3 border-t border-slate-200 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-600 flex items-center gap-1">
            <Radio className="w-3 h-3 text-[#551e90] animate-pulse" />
            <span className="truncate max-w-[170px] text-slate-900 font-medium">{channel.epgNow.title}</span>
          </span>
          <span className="text-slate-600 text-[10px]">{channel.epgNow.time}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#551e90] rounded-full"
            style={{ width: `${channel.epgNow.progress}%` }}
          />
        </div>

        <p className="text-[10px] text-slate-600 truncate pt-0.5">
          <span className="text-slate-900 font-semibold">Next:</span> {channel.epgNext.title} ({channel.epgNext.time})
        </p>
      </div>
    </div>
  );
}

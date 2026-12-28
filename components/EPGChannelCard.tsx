'use client';

import React, { useState } from 'react';
import { Heart, Radio, Calendar, Sparkles, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { EPGChannel } from '@/lib/epg-xml-service';

interface EPGChannelCardProps {
  channel: EPGChannel;
  onOpenSchedule: (channelId: string) => void;
}

export default function EPGChannelCard({ channel, onOpenSchedule }: EPGChannelCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative flex flex-col rounded-2xl bg-slate-50 border border-slate-200 hover:border-white/25 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1">
      {/* Program Poster Header with Live Badge */}
      <div className="relative aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-200">
        {channel.now?.image && !imageError ? (
          <img
            src={channel.now.image}
            alt={`${channel.now.title} — Live on iptvltd ${channel.name}`}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-4 text-center">
            {channel.logo ? (
              <img
                src={channel.logo}
                alt={`${channel.name} HD Channel — iptvltd IPTV`}
                className="max-h-12 max-w-[120px] object-contain opacity-80"
              />
            ) : (
              <ImageIcon className="w-8 h-8 opacity-40 mb-1" />
            )}
            <span className="text-[11px] font-medium text-slate-600 mt-1">{channel.name} Live Feed</span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/60 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 z-10">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#6a3ba2] text-white flex items-center gap-1 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              LIVE
            </span>
            <span
              className={`text-[10px] font-black px-1.5 py-0.5 rounded shadow ${
                channel.quality === '4K'
                  ? 'bg-[#FFB800] text-black font-extrabold'
                  : 'bg-slate-200 backdrop-blur-md text-slate-900'
              }`}
            >
              {channel.quality}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            aria-label={isFavorite ? 'Remove channel from favorites' : 'Favorite channel'}
            className="p-1.5 rounded-full bg-slate-100 backdrop-blur-md text-slate-600 hover:text-[#551e90] transition-colors border border-slate-200"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isFavorite ? 'fill-[#551e90] text-[#551e90]' : ''
              }`}
            />
          </button>
        </div>

        {/* Channel Logo Watermark at bottom left of image */}
        {channel.logo && (
          <div className="absolute bottom-2 left-3 z-10 w-9 h-9 rounded-lg bg-black/80 backdrop-blur-md border border-slate-200 p-1 flex items-center justify-center overflow-hidden shadow-lg">
            <img
              src={channel.logo}
              alt={`${channel.name} Logo — iptvltd`}
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        )}

        {/* Time remaining pill at bottom right of image */}
        <span className="absolute bottom-2 right-3 z-10 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-white border border-white/15">
          {channel.now.time}
        </span>
      </div>

      {/* Card Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        {/* Channel Info & Category */}
        <div>
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-xs font-mono font-bold text-[#551e90]">CH {channel.number}</span>
            <span className="text-[10px] font-semibold text-slate-600 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200">
              {channel.category}
            </span>
          </div>

          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#551e90] transition-colors truncate">
            {channel.name}
          </h4>

          {/* Active Programme Title */}
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
              <Radio className="w-3.5 h-3.5 text-[#551e90] flex-shrink-0 animate-pulse" />
              <span className="truncate">{channel.now.title}</span>
            </div>
            {channel.now.subTitle && (
              <p className="text-[11px] text-amber-600 truncate font-medium">
                {channel.now.subTitle}
              </p>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1 pt-1">
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#551e90] to-[#6a3ba2] rounded-full"
              style={{ width: `${channel.now.progress || 50}%` }}
            />
          </div>
        </div>

        {/* Next program preview */}
        {channel.next && (
          <p className="text-[11px] text-slate-600 truncate pt-0.5">
            <span className="text-slate-900 font-semibold">Next:</span> {channel.next.title} ({channel.next.time})
          </p>
        )}

        {/* Action Button: View Full Schedule */}
        <div className="pt-2">
          <button
            onClick={() => onOpenSchedule(channel.id)}
            className="w-full py-2.5 px-3 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all border border-[#551e90] hover:border-[#6a3ba2] shadow-sm shadow-[#551e90]/20 hover:shadow-md"
          >
            <Calendar className="w-3.5 h-3.5 text-white transition-colors" />
            <span>Full Program Guide</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/90" />
          </button>
        </div>
      </div>
    </div>
  );
}

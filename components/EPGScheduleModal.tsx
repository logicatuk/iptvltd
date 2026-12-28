'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Clock, Calendar, Tv, Radio, Sparkles, ChevronRight, MessageSquare, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

interface EPGProgramme {
  title: string;
  subTitle: string;
  desc: string;
  category: string;
  image: string;
  start: string;
  stop: string;
  time: string;
  startFormatted: string;
  stopFormatted: string;
}

interface EPGChannelDetail {
  id: string;
  number: number;
  name: string;
  logo: string;
  category: string;
  quality: string;
  country: string;
  countryCode: string;
  programmesCount: number;
  programmes: EPGProgramme[];
}

interface EPGScheduleModalProps {
  channelId: string | null;
  onClose: () => void;
}

export default function EPGScheduleModal({ channelId, onClose }: EPGScheduleModalProps) {
  const [channel, setChannel] = useState<EPGChannelDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProgIndex, setSelectedProgIndex] = useState(0);

  useEffect(() => {
    if (!channelId) return;

    let active = true;
    queueMicrotask(() => setLoading(true));

    fetch(`/api/epg?channelId=${encodeURIComponent(channelId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (active && data.channel) {
          setChannel(data.channel);
          setSelectedProgIndex(0);
        }
      })
      .catch((err) => console.error('Failed to fetch schedule', err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [channelId]);

  if (!channelId) return null;

  const currentProg = channel?.programmes?.[selectedProgIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            {channel?.logo ? (
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
                <img
                  src={channel.logo}
                  alt={`${channel.name} TV Guide — iptvltd IPTV`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-[#551e90]/20 text-[#551e90] flex items-center justify-center font-bold text-sm">
                CH
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#551e90]">
                  CH {channel?.number || '—'}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FFB800] text-black">
                  {channel?.quality || 'HD'}
                </span>
                <span className="text-xs text-slate-600">({channel?.countryCode || 'UK'})</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                {channel?.name || 'Channel EPG Schedule'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-600 hover:text-white hover:bg-[#6e3da291] transition-colors"
            aria-label="Close schedule modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        {loading ? (
          <div className="p-16 text-center space-y-3">
            <div className="w-8 h-8 border-3 border-[#551e90] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-slate-600">Loading full electronic program guide...</p>
          </div>
        ) : !channel || channel.programmes.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Tv className="w-10 h-10 text-slate-600 mx-auto opacity-50" />
            <h4 className="text-slate-900 font-bold">No Extended Schedule Available</h4>
            <p className="text-xs text-slate-600">
              Continuous 24/7 high-definition live stream is active for this feed.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Featured Active Program Preview */}
            {currentProg && (
              <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 overflow-hidden shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 sm:p-5">
                  {/* Program Poster Image */}
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                    {currentProg.image ? (
                      <img
                        src={currentProg.image}
                        alt={`${currentProg.title} — Watch Live on iptvltd ${channel.name}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = channel.logo;
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-600">
                        <ImageIcon className="w-8 h-8 opacity-40" />
                        <span className="text-[11px]">Live Broadcast</span>
                      </div>
                    )}
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-white flex items-center gap-1 border border-slate-200">
                      <Radio className="w-3 h-3 text-[#c084fc] animate-pulse" />
                      <span>{currentProg.time}</span>
                    </span>
                  </div>

                  {/* Program Synopsis */}
                  <div className="md:col-span-2 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#551e90]/20 text-[#551e90] border border-[#551e90]/30">
                          {currentProg.category || channel.category}
                        </span>
                        {selectedProgIndex === 0 && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#551e90]/15 text-[#551e90] border border-[#551e90]/25">
                            ON AIR NOW
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                        {currentProg.title}
                      </h4>
                      {currentProg.subTitle && (
                        <p className="text-xs text-amber-600 font-semibold mt-0.5">
                          {currentProg.subTitle}
                        </p>
                      )}

                      <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-3 sm:line-clamp-4">
                        {currentProg.desc || 'No detailed broadcast synopsis provided for this time slot.'}
                      </p>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href="/pricing"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white text-xs font-bold transition-all shadow-lg shadow-[#551e90]/30 flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Watch Live Channel Feed</span>
                      </Link>

                      <a
                        href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                          `Hello, I would like to watch ${channel.name} (${currentProg.title}) on my device.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#551e90] text-[#551e90] hover:text-white border border-[#551e90]/30 hover:border-[#551e90] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Request Demo on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Program Timeline Schedule */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>Full Broadcast Schedule ({channel.programmes.length} Programs)</span>
                </h4>
                <span className="text-[11px] text-slate-600">Select program to view details</span>
              </div>

              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 divide-y divide-slate-200 bg-slate-50 rounded-xl border border-slate-200 p-2">
                {channel.programmes.map((prog, idx) => {
                  const isSelected = idx === selectedProgIndex;
                  return (
                    <button
                      key={`${prog.start}-${idx}`}
                      onClick={() => setSelectedProgIndex(idx)}
                      className={`w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors ${
                        isSelected
                          ? 'bg-slate-100 border border-slate-200'
                          : 'hover:bg-[#6e3da291] hover:text-white text-slate-700'
                      }`}
                    >
                      {/* Thumbnail if present */}
                      <div className="w-14 h-10 rounded bg-slate-100 overflow-hidden flex-shrink-0 relative border border-slate-200 hidden sm:block">
                        {prog.image ? (
                          <img
                            src={prog.image}
                            alt={`${prog.title} — iptvltd EPG Schedule`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[9px] text-slate-600">
                            EPG
                          </div>
                        )}
                      </div>

                      <div className="w-24 flex-shrink-0 font-mono text-xs font-bold text-slate-800">
                        {prog.time}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p
                            className={`text-xs font-bold truncate ${
                              isSelected ? 'text-slate-900' : 'text-slate-700'
                            }`}
                          >
                            {prog.title}
                          </p>
                          {idx === 0 && (
                            <span className="text-[9px] font-black uppercase text-[#551e90] bg-[#551e90]/10 px-1 rounded border border-[#551e90]/20">
                              Live
                            </span>
                          )}
                        </div>
                        {prog.subTitle && (
                          <p className="text-[11px] text-amber-600 truncate">{prog.subTitle}</p>
                        )}
                        <p className="text-[11px] text-slate-600 truncate">{prog.desc}</p>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform ${
                          isSelected ? 'text-[#551e90] translate-x-0.5' : 'text-slate-600/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Footer info bar */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <span>Official Sky & UK Broadcast Electronic Program Guide (uk.xml)</span>
          <div className="flex items-center gap-3">
            <Link href="/pricing" onClick={onClose} className="text-[#551e90] hover:underline font-semibold">
              Subscribe to stream &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

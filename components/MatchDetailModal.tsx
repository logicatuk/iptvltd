'use client';

import React from 'react';
import {
  X,
  Trophy,
  Tv,
  Calendar,
  Clock,
  Activity,
  Play,
  Shield,
  Award,
  Sparkles,
} from 'lucide-react';
import { FootballMatch } from '@/lib/football';
import { useLanguage } from '@/lib/i18n/context';

interface MatchDetailModalProps {
  match: FootballMatch | null;
  onClose: () => void;
  onStreamClick?: () => void;
}

export default function MatchDetailModal({
  match,
  onClose,
  onStreamClick,
}: MatchDetailModalProps) {
  const { lang, isRTL } = useLanguage();

  if (!match) return null;

  const isFinished = match.status === 'FINISHED';
  const isLive = match.status === 'IN_PLAY' || match.status === 'PAUSED';

  const homeScore = match.score.fullTime.home ?? (isFinished ? 0 : '-');
  const awayScore = match.score.fullTime.away ?? (isFinished ? 0 : '-');

  const halfTimeHome = match.score.halfTime?.home ?? 0;
  const halfTimeAway = match.score.halfTime?.away ?? 0;

  const stats = match.statistics || {
    possession: { home: 50, away: 50 },
    shots: { home: 12, away: 10 },
    shotsOnTarget: { home: 5, away: 4 },
    corners: { home: 4, away: 3 },
    fouls: { home: 10, away: 12 },
    yellowCards: { home: 2, away: 2 },
  };

  const goals = match.goals || [];

  const texts = {
    ar: {
      matchDetails: 'تفاصيل وإحصائيات المباراة',
      finished: 'نهاية المباراة (FT)',
      live: 'مباشر الآن',
      scheduled: 'موعد المباراة',
      halfTime: 'الشوط الأول',
      goalsScored: 'أهداف المباراة',
      noGoals: 'انتهت المباراة بدون أهداف (0 - 0)',
      statsTitle: 'إحصائيات الأداء',
      possession: 'الاستحواذ',
      shots: 'إجمالي التسديدات',
      shotsOnTarget: 'تسديدات على المرمى',
      corners: 'الضربات الركنية',
      fouls: 'الأخطاء المرتكبة',
      yellowCards: 'البطاقات الصفراء',
      assist: 'صناعة',
      venue: 'الملعب',
      broadcast: 'القناة الناقلة 4K',
      streamPrompt: 'شاهد ملخص الأهداف وإعادة المباراة بجودة 4K فائقة الوضوح',
      streamCta: 'مشاهدة المباراة 4K',
      close: 'إغلاق',
    },
    fr: {
      matchDetails: 'Détails & Statistiques du Match',
      finished: 'Fin du match (FT)',
      live: 'EN DIRECT',
      scheduled: 'Coup d’envoi',
      halfTime: 'Mi-temps',
      goalsScored: 'Buteurs du match',
      noGoals: 'Match terminé sans but (0 - 0)',
      statsTitle: 'Statistiques de la rencontre',
      possession: 'Possession',
      shots: 'Tirs totaux',
      shotsOnTarget: 'Tirs cadrés',
      corners: 'Corners',
      fouls: 'Fautes commises',
      yellowCards: 'Cartons jaunes',
      assist: 'Passe décisive',
      venue: 'Stade',
      broadcast: 'Diffuseur 4K',
      streamPrompt: 'Regardez le résumé des buts et le replay complet en 4K Ultra HD',
      streamCta: 'Replay & Direct 4K',
      close: 'Fermer',
    },
    en: {
      matchDetails: 'Match Details & Statistics',
      finished: 'Full Time (FT)',
      live: 'LIVE NOW',
      scheduled: 'Scheduled Kickoff',
      halfTime: 'Half Time',
      goalsScored: 'Match Goals',
      noGoals: 'Match finished scoreless (0 - 0)',
      statsTitle: 'Match Statistics',
      possession: 'Ball Possession',
      shots: 'Total Shots',
      shotsOnTarget: 'Shots on Target',
      corners: 'Corner Kicks',
      fouls: 'Fouls Committed',
      yellowCards: 'Yellow Cards',
      assist: 'Assist',
      venue: 'Venue',
      broadcast: '4K Broadcast',
      streamPrompt: 'Watch complete match replay and 4K highlights with anti-freeze CDN',
      streamCta: 'Watch 4K Stream',
      close: 'Close',
    },
    es: {
      matchDetails: 'Detalles y Estadísticas del Partido',
      finished: 'Final del partido (FT)',
      live: 'EN DIRECTO',
      scheduled: 'Programado',
      halfTime: 'Descanso',
      goalsScored: 'Goles del partido',
      noGoals: 'Partido sin goles (0 - 0)',
      statsTitle: 'Estadísticas del partido',
      possession: 'Posesión',
      shots: 'Tiros totales',
      shotsOnTarget: 'Tiros a puerta',
      corners: 'Córners',
      fouls: 'Faltas',
      yellowCards: 'Tarjetas amarillas',
      assist: 'Asistencia',
      venue: 'Estadio',
      broadcast: 'Canal 4K',
      streamPrompt: 'Disfruta de la repetición y resumen en 4K UHD sin cortes',
      streamCta: 'Ver en 4K',
      close: 'Cerrar',
    },
    it: {
      matchDetails: 'Dettagli e Statistiche Partita',
      finished: 'Fine Partita (FT)',
      live: 'IN DIRETTA',
      scheduled: 'Programmata',
      halfTime: 'Fine Primo Tempo',
      goalsScored: 'Gol della Partita',
      noGoals: 'Partita terminata a reti inviolate (0 - 0)',
      statsTitle: 'Statistiche',
      possession: 'Possesso Palla',
      shots: 'Tiri Totali',
      shotsOnTarget: 'Tiri in Porta',
      corners: 'Calci d’Angolo',
      fouls: 'Falli',
      yellowCards: 'Cartellini Gialli',
      assist: 'Assist',
      venue: 'Stadio',
      broadcast: 'Canale 4K',
      streamPrompt: 'Guarda la sintesi dei gol e il replay completo in 4K',
      streamCta: 'Guarda in 4K',
      close: 'Chiudi',
    },
  }[lang as 'ar' | 'fr' | 'en' | 'es' | 'it'] || {
    matchDetails: 'Match Details & Statistics',
    finished: 'Full Time (FT)',
    live: 'LIVE NOW',
    scheduled: 'Scheduled Kickoff',
    halfTime: 'Half Time',
    goalsScored: 'Match Goals',
    noGoals: 'Match finished scoreless (0 - 0)',
    statsTitle: 'Match Statistics',
    possession: 'Ball Possession',
    shots: 'Total Shots',
    shotsOnTarget: 'Shots on Target',
    corners: 'Corner Kicks',
    fouls: 'Fouls Committed',
    yellowCards: 'Yellow Cards',
    assist: 'Assist',
    venue: 'Venue',
    broadcast: '4K Broadcast',
    streamPrompt: 'Watch complete match replay and 4K highlights with anti-freeze CDN',
    streamCta: 'Watch 4K Stream',
    close: 'Close',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-900">
        {/* Moroccan background pattern */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none bg-repeat"
          style={{ backgroundImage: `url('/backrond.png')`, backgroundSize: '350px' }}
          aria-hidden="true"
        />

        {/* Modal Top Bar */}
        <div className="relative z-10 px-5 py-4 bg-gradient-to-r from-white/10 via-white/5 to-transparent border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center">
              <img
                src={match.competition.emblem}
                alt={`${match.competition.name} — Live on iptvltd Sports`}
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <span className="text-xs sm:text-sm font-black text-slate-900 block">
                {match.competition.name}
              </span>
              <span className="text-[10px] text-slate-600">
                {texts.matchDetails} {match.matchday ? `• الجولة ${match.matchday}` : ''}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            aria-label={texts.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="relative z-10 p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto scrollbar-thin">
          {/* 1. SCOREBOARD HERO */}
          <div className="rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-200 p-5 sm:p-6 shadow-xl">
            {/* Status Badge */}
            <div className="flex items-center justify-center pb-4">
              {isLive ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#551e90] text-white text-[11px] font-black uppercase tracking-wider animate-pulse shadow-lg shadow-[#551e90]/40">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>{texts.live} • {match.minute}&apos;</span>
                </span>
              ) : isFinished ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-900 text-[11px] font-mono font-black border border-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{texts.finished}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFB800]/15 text-amber-600 text-xs font-mono font-bold border border-[#FFB800]/30">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{texts.scheduled}</span>
                </span>
              )}
            </div>

            {/* Teams & Score Display */}
            <div className="grid grid-cols-12 items-center gap-3">
              {/* Home */}
              <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 border border-slate-200 p-2.5 flex items-center justify-center shadow-inner">
                  <img
                    src={match.homeTeam.crest}
                    alt={`${match.homeTeam.name} Football Crest — iptvltd Match Stream`}
                    className="w-full h-full object-contain filter drop-shadow-md"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                  {match.homeTeam.name}
                </span>
              </div>

              {/* Center Score */}
              <div className="col-span-2 flex flex-col items-center justify-center space-y-1">
                <div className="flex items-center gap-1.5 text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-mono tracking-tighter">
                  <span className={homeScore > awayScore ? 'text-emerald-400' : 'text-slate-900'}>
                    {homeScore}
                  </span>
                  <span className="text-white/30">-</span>
                  <span className={awayScore > homeScore ? 'text-emerald-400' : 'text-slate-900'}>
                    {awayScore}
                  </span>
                </div>
                {isFinished && (
                  <span className="text-[10px] text-slate-600 font-mono">
                    ({halfTimeHome} - {halfTimeAway})
                  </span>
                )}
              </div>

              {/* Away */}
              <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 border border-slate-200 p-2.5 flex items-center justify-center shadow-inner">
                  <img
                    src={match.awayTeam.crest}
                    alt={`${match.awayTeam.name} Football Crest — iptvltd Match Stream`}
                    className="w-full h-full object-contain filter drop-shadow-md"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                  {match.awayTeam.name}
                </span>
              </div>
            </div>

            {/* Match Venue & TV Channel Tag */}
            <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span className="truncate max-w-[200px]">
                📍 {match.venue || 'ملعب المباراة الرسمي'}
              </span>
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Tv className="w-3.5 h-3.5" />
                <span>{match.channelName || 'beIN Sports 1 4K'}</span>
              </div>
            </div>
          </div>

          {/* 2. GOAL SCORERS TIMELINE (مسجلو الأهداف) */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-base">⚽</span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  {texts.goalsScored}
                </h4>
              </div>
              <span className="text-[10px] text-amber-600 font-mono font-bold">
                {goals.length} {lang === 'ar' ? 'أهداف' : 'goals'}
              </span>
            </div>

            {goals.length === 0 ? (
              <p className="text-xs text-slate-600 text-center py-2">
                {texts.noGoals}
              </p>
            ) : (
              <div className="space-y-2 pt-1">
                {goals.map((g, idx) => {
                  const isHome = g.team === 'home';
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-2 text-xs p-2 rounded-xl bg-slate-50 border border-slate-200 ${isHome ? 'justify-start' : 'justify-end'
                        }`}
                    >
                      {/* If Home goal */}
                      {isHome ? (
                        <>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[11px]">
                            {g.minute}&apos;
                          </span>
                          <span className="text-sm">⚽</span>
                          <div>
                            <span className="font-bold text-slate-900">{g.scorer}</span>
                            {g.assist && (
                              <span className="text-[10px] text-slate-600 block">
                                ({texts.assist}: {g.assist})
                              </span>
                            )}
                          </div>
                        </>
                      ) : (
                        /* Away goal */
                        <>
                          <div className="text-right">
                            <span className="font-bold text-slate-900">{g.scorer}</span>
                            {g.assist && (
                              <span className="text-[10px] text-slate-600 block">
                                ({texts.assist}: {g.assist})
                              </span>
                            )}
                          </div>
                          <span className="text-sm">⚽</span>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[11px]">
                            {g.minute}&apos;
                          </span>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. DETAILED MATCH STATISTICS (إحصائيات المباراة المقارنة) */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                {texts.statsTitle}
              </h4>
            </div>

            {/* Stat Row Component */}
            {[
              {
                label: texts.possession,
                home: `${stats.possession.home}%`,
                away: `${stats.possession.away}%`,
                homeVal: stats.possession.home,
                awayVal: stats.possession.away,
              },
              {
                label: texts.shots,
                home: stats.shots.home,
                away: stats.shots.away,
                homeVal: stats.shots.home,
                awayVal: stats.shots.away,
              },
              {
                label: texts.shotsOnTarget,
                home: stats.shotsOnTarget.home,
                away: stats.shotsOnTarget.away,
                homeVal: stats.shotsOnTarget.home,
                awayVal: stats.shotsOnTarget.away,
              },
              {
                label: texts.corners,
                home: stats.corners.home,
                away: stats.corners.away,
                homeVal: stats.corners.home,
                awayVal: stats.corners.away,
              },
              {
                label: texts.fouls,
                home: stats.fouls.home,
                away: stats.fouls.away,
                homeVal: stats.fouls.home,
                awayVal: stats.fouls.away,
              },
              {
                label: texts.yellowCards,
                home: stats.yellowCards.home,
                away: stats.yellowCards.away,
                homeVal: stats.yellowCards.home,
                awayVal: stats.yellowCards.away,
              },
            ].map((stat, idx) => {
              const total = (Number(stat.homeVal) || 1) + (Number(stat.awayVal) || 1);
              const homePct = Math.round(((Number(stat.homeVal) || 0) / total) * 100);

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span className="font-mono text-slate-900 text-xs sm:text-sm font-black">
                      {stat.home}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-slate-700">
                      {stat.label}
                    </span>
                    <span className="font-mono text-slate-900 text-xs sm:text-sm font-black">
                      {stat.away}
                    </span>
                  </div>

                  {/* Dual Comparison Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-100 flex overflow-hidden">
                    <div
                      className="bg-emerald-400 h-full transition-all duration-500"
                      style={{ width: `${homePct}%` }}
                    />
                    <div
                      className="bg-white/40 h-full transition-all duration-500"
                      style={{ width: `${100 - homePct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4. iptvltd 4K STREAMING REPLAY CTA */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-red-600/20 via-rose-600/10 to-red-600/20 border border-[#551e90]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-black text-slate-900 block">
                {texts.broadcast} — {match.channelName || 'beIN Sports 1 4K'}
              </span>
              <span className="text-[11px] text-slate-600 block">
                {texts.streamPrompt}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (onStreamClick) onStreamClick();
              }}
              className="px-4 py-2 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-xs shadow-lg shadow-[#551e90]/30 transition-transform hover:scale-105 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{texts.streamCta}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

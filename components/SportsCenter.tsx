'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trophy,
  Activity,
  Flame,
  Calendar,
  Tv,
  ChevronRight,
  Sparkles,
  Zap,
  Play,
  RotateCw,
  Clock,
  Shield,
  Star,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import { PRICING_PLANS } from '@/lib/config';
import CheckoutModal from '@/components/CheckoutModal';
import MatchDetailModal from '@/components/MatchDetailModal';
import {
  SportsCenterData,
  FootballMatch,
  StandingTeam,
  TopScorer,
  formatMatchTime,
  formatMatchDate,
} from '@/lib/football';

interface SportsCenterProps {
  initialData?: SportsCenterData | null;
}

const COMPETITIONS = [
  { code: 'CL', name: 'UEFA Champions League', shortName: 'Champions League', emblem: 'https://crests.football-data.org/CL.png', flag: '🇪🇺' },
  { code: 'PL', name: 'Premier League', shortName: 'Premier League', emblem: 'https://crests.football-data.org/PL.png', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { code: 'PD', name: 'La Liga EA Sports', shortName: 'La Liga', emblem: 'https://crests.football-data.org/PD.png', flag: '🇪🇸' },
  { code: 'SA', name: 'Serie A', shortName: 'Serie A', emblem: 'https://crests.football-data.org/SA.png', flag: '🇮🇹' },
  { code: 'BL1', name: 'Bundesliga', shortName: 'Bundesliga', emblem: 'https://crests.football-data.org/BL1.png', flag: '🇩🇪' },
  { code: 'FL1', name: 'Ligue 1', shortName: 'Ligue 1', emblem: 'https://crests.football-data.org/FL1.png', flag: '🇫🇷' },
];

export default function SportsCenter({ initialData }: SportsCenterProps) {
  const { lang, isRTL, currency } = useLanguage();
  const [selectedComp, setSelectedComp] = useState<string>('CL');
  const [data, setData] = useState<SportsCenterData | null>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<any | null>(null);
  const [selectedMatchForDetail, setSelectedMatchForDetail] = useState<FootballMatch | null>(null);

  // Fetch when competition changes
  useEffect(() => {
    let isMounted = true;

    fetch(`/api/sports?competition=${selectedComp}`)
      .then((res) => res.json())
      .then((resData) => {
        if (isMounted) {
          setData(resData);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load sports data', err);
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedComp]);

  // Localized texts dictionary
  const i18n = {
    ar: {
      badge: 'البث المباشر لأقوى المباريات والبطولات العالمية',
      title: 'مركز البث الحي — دوري أبطال أوروبا والدوريات الكبرى',
      subtitle: 'تابع نتائج المباريات الحية، جدول الترتيب المحدث، وقائمة الهدافين مباشرة مع بث 4K بدون تقطيع.',
      standingsTitle: 'جدول الترتيب',
      fixturesTitle: 'المباريات الحية والقادمة',
      scorersTitle: 'هدافـو البطولة',
      liveBadge: 'مباشر الآن',
      top4Notice: 'المراكز المؤهلة للبطولة الأوروبية',
      streamIn4k: 'شاهد في 4K',
      pts: 'نقطة',
      pld: 'لعب',
      gd: 'ف.أ',
      goals: 'أهداف',
      possession: 'الاستحواذ',
      shots: 'التسديدات',
      noLiveMatches: 'لا توجد مباريات جارية في هذه اللحظة',
      nextScheduled: 'المباراة القادمة في البطولة',
      viewAllKooora: 'تصفح جدول المباريات والنتائج بالكامل (أمس، اليوم، غداً) بأسلوب كووورة',
      vipPlanCta: 'اشتراك سنوي VIP 4K',
      subNotice: 'متاح فوراً على سيرفرات iptvltd بجودة فائقة وبدون تقطيع',
    },
    fr: {
      badge: 'Centre de Direct & Scores Sportifs',
      title: 'Live Sports & Champions League Fixtures',
      subtitle: 'Scores en direct, classements des groupes et calendrier des diffusions en 4K UHD.',
      standingsTitle: 'Classement',
      fixturesTitle: 'Matchs en Direct & À Venir',
      scorersTitle: 'Meilleurs Buteurs',
      liveBadge: 'EN DIRECT',
      top4Notice: 'Places qualificatives',
      streamIn4k: 'Regarder en 4K',
      pts: 'PTS',
      pld: 'J',
      gd: 'DIFF',
      goals: 'Buts',
      possession: 'Possession',
      shots: 'Tirs',
      noLiveMatches: 'Aucun match en cours pour le moment',
      nextScheduled: 'Prochain match de la compétition',
      viewAllKooora: 'Voir tout le programme & résultats (Hier, Aujourd’hui, Demain) façon Kooora',
      vipPlanCta: 'Abonnement VIP 4K',
      subNotice: 'Disponible instantanément sur iptvltd sans aucune coupure',
    },
    en: {
      badge: 'Live Sports & Champions League Center',
      title: 'Live Sports & Champions League Fixtures',
      subtitle: 'Real-time match scores, group standings, and broadcast schedule in 4K UHD.',
      standingsTitle: 'League Standings',
      fixturesTitle: 'Featured Matches & Fixtures',
      scorersTitle: 'Top Goalscorers',
      liveBadge: 'LIVE',
      top4Notice: 'Top qualifying positions',
      streamIn4k: 'Stream in 4K',
      pts: 'PTS',
      pld: 'P',
      gd: 'GD',
      goals: 'Goals',
      possession: 'Possession',
      shots: 'Shots',
      noLiveMatches: 'No matches in play at this moment',
      nextScheduled: 'Next Scheduled Match',
      viewAllKooora: 'View Full Schedule & Results (Yesterday, Today, Tomorrow) Kooora Style',
      vipPlanCta: '12-Month VIP 4K Pass',
      subNotice: 'Broadcast live on iptvltd servers with anti-freeze CDN technology',
    },
    es: {
      badge: 'Centro de Deportes en Vivo',
      title: 'Partidos en Directo y Clasificaciones',
      subtitle: 'Resultados en vivo, clasificaciones y calendario en 4K UHD.',
      standingsTitle: 'Clasificación',
      fixturesTitle: 'Partidos Destacados',
      scorersTitle: 'Máximos Goleadores',
      liveBadge: 'EN DIRECTO',
      top4Notice: 'Puestos de clasificación europea',
      streamIn4k: 'Ver en 4K',
      pts: 'PTS',
      pld: 'PJ',
      gd: 'DG',
      goals: 'Goles',
      possession: 'Posesión',
      shots: 'Tiros',
      noLiveMatches: 'No hay partidos en juego en este momento',
      nextScheduled: 'Próximo partido programado',
      viewAllKooora: 'Ver todos los partidos y resultados (Ayer, Hoy, Mañana) estilo Kooora',
      vipPlanCta: 'Plan Anual VIP 4K',
      subNotice: 'Emitido en servidores iptvltd sin cortes',
    },
    it: {
      badge: 'Centro Sport dal Vivo',
      title: 'Partite dal Vivo e Classifiche',
      subtitle: 'Risultati in tempo reale, classifiche e palinsesto in 4K UHD.',
      standingsTitle: 'Classifica',
      fixturesTitle: 'Partite in Programma',
      scorersTitle: 'Marcatori',
      liveBadge: 'IN DIRETTA',
      top4Notice: 'Posti qualificazione europea',
      streamIn4k: 'Guarda in 4K',
      pts: 'PT',
      pld: 'G',
      gd: 'DR',
      goals: 'Gol',
      possession: 'Possesso',
      shots: 'Tiri',
      noLiveMatches: 'Nessuna partita in corso in questo momento',
      nextScheduled: 'Prossima partita in programma',
      viewAllKooora: 'Guarda tutto il palinsesto e risultati (Ieri, Oggi, Domani) stile Kooora',
      vipPlanCta: 'Pass VIP 4K Annuale',
      subNotice: 'Trasmesso sui server iptvltd senza interruzioni',
    },
  }[lang as 'ar' | 'fr' | 'en' | 'es' | 'it'] || {
    badge: 'Live Sports Center',
    title: 'Live Sports & Champions League Fixtures',
    subtitle: 'Real-time match scores, group standings, and broadcast schedule in 4K UHD.',
    standingsTitle: 'League Standings',
    fixturesTitle: 'Featured Matches & Fixtures',
    scorersTitle: 'Top Goalscorers',
    liveBadge: 'LIVE',
    top4Notice: 'Top qualifying positions',
    streamIn4k: 'Stream in 4K',
    pts: 'PTS',
    pld: 'P',
    gd: 'GD',
    goals: 'Goals',
    possession: 'Possession',
    shots: 'Shots',
    noLiveMatches: 'No matches in play at this moment',
    nextScheduled: 'Next Scheduled Match',
    viewAllKooora: 'View Full Schedule & Results (Yesterday, Today, Tomorrow) Kooora Style',
    vipPlanCta: '12-Month VIP 4K Pass',
    subNotice: 'Broadcast live on iptvltd servers with anti-freeze CDN technology',
  };

  const handleStreamClick = () => {
    const popularPlan = PRICING_PLANS.find((p) => p.isPopular) || PRICING_PLANS[0];
    setSelectedPlanForCheckout(popularPlan);
  };

  const liveMatches = data?.liveMatches || [];
  const upcomingMatches = data?.upcomingMatches || [];
  const standings = data?.standings || [];
  const topScorers = data?.topScorers || [];
  const featuredMatch = data?.featuredMatch || upcomingMatches[0] || null;

  return (
    <section className="relative py-16 sm:py-24 bg-[#ededed] text-slate-900 overflow-hidden border-t border-b border-slate-300/70">
      {/* Ambient background glow & Moroccan pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-repeat"
        style={{ backgroundImage: `url('/backrond.png')`, backgroundSize: '400px' }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/10 via-[#551e90]/5 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* ================================================================= */}
        {/* 1. SECTION HEADER + LEAGUE PILL TABS                              */}
        {/* ================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-[#551e90] text-xs font-bold tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#551e90] animate-pulse" />
              <span>{i18n.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {i18n.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {i18n.subtitle}
            </p>
          </div>

          {/* League Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {COMPETITIONS.map((comp) => {
              const active = selectedComp === comp.code;
              return (
                <button
                  key={comp.code}
                  type="button"
                  onClick={() => {
                    if (selectedComp !== comp.code) {
                      setSelectedComp(comp.code);
                      setIsLoading(true);
                    }
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${active
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 border border-emerald-400/40 scale-[1.02]'
                    : 'bg-white text-slate-600 hover:text-white hover:bg-[#6e3da291] border border-slate-200'
                    }`}
                >
                  <img
                    src={comp.emblem}
                    alt={`${comp.name} — Live on iptvltd Sports`}
                    className="w-4 h-4 object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span>{comp.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Prominent Kooora Style Banner Link */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-slate-50 to-[#551e90]/10 border border-emerald-500/30 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-black text-slate-900 block">
                {i18n.viewAllKooora}
              </span>
              <span className="text-xs text-slate-600">
                {lang === 'ar'
                  ? 'مباريات الأمس واليوم والغد لجميع الدوريات الأوروبية والعالمية مع أوقات البث والقنوات الناقلة'
                  : 'Yesterday, Today, and Tomorrow matches with broadcast channels and 4K streaming'}
              </span>
            </div>
          </div>

          <Link
            href="/football"
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105 flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>{lang === 'ar' ? 'فتح جدول المباريات الآن' : 'Open Football Center'}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        {/* ================================================================= */}
        {/* 2. THREE-COLUMN DASHBOARD GRID                                    */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ---------------------------------------------------------------- */}
          {/* COLUMN 1: STANDINGS TABLE (~25% / 3 cols)                        */}
          {/* ---------------------------------------------------------------- */}
          <div className="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4 backdrop-blur-sm shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-900 tracking-wide">
                  {i18n.standingsTitle}
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
                {selectedComp}
              </span>
            </div>

            {isLoading ? (
              <div className="py-12 flex justify-center">
                <RotateCw className="w-5 h-5 animate-spin text-emerald-400" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[10px] font-mono text-slate-600 border-b border-slate-200 pb-1">
                      <th className="pb-2 font-semibold">#</th>
                      <th className="pb-2 font-semibold">CLUB</th>
                      <th className="pb-2 text-center font-semibold">{i18n.pld}</th>
                      <th className="pb-2 text-center font-semibold">{i18n.gd}</th>
                      <th className="pb-2 text-right font-semibold">{i18n.pts}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {standings.slice(0, 8).map((st) => {
                      const isTop4 = st.position <= 4;
                      return (
                        <tr
                          key={st.team.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="py-2.5">
                            <span
                              className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-mono font-bold ${isTop4
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'text-slate-600'
                                }`}
                            >
                              {st.position}
                            </span>
                          </td>
                          <td className="py-2.5">
                            <div className="flex items-center gap-2">
                              <img
                                src={st.team.crest}
                                alt={`${st.team.name} Crest — iptvltd Standings`}
                                className="w-4 h-4 object-contain shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                              <span className="font-semibold text-slate-800 truncate max-w-[85px] sm:max-w-[100px]">
                                {st.team.shortName || st.team.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-2.5 text-center font-mono text-slate-600 text-[11px]">
                            {st.playedGames}
                          </td>
                          <td className="py-2.5 text-center font-mono text-[11px] text-slate-700">
                            {st.goalDifference > 0 ? `+${st.goalDifference}` : st.goalDifference}
                          </td>
                          <td className="py-2.5 text-right font-mono font-black text-emerald-400 text-xs">
                            {st.points}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{i18n.top4Notice}</span>
              </div>
              <Link href="/football" className="text-emerald-400 hover:underline">
                {lang === 'ar' ? 'الجدول كاملاً' : 'Full Table'}
              </Link>
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* COLUMN 2: FEATURED MATCHES & FIXTURES (~50% / 6 cols)            */}
          {/* ---------------------------------------------------------------- */}
          <div className="lg:col-span-6 space-y-5">
            {/* 1. PRIMARY MATCH CARD: Live or Featured Upcoming */}
            {liveMatches.length > 0 ? (
              liveMatches.map((match) => (
                <div
                  key={match.id}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-50 to-white border-2 border-[#551e90]/40 p-5 sm:p-6 shadow-2xl shadow-red-500/10 backdrop-blur-sm"
                >
                  <div
                    className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#551e90]/15 blur-3xl pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Header: Live Badge + Channel + Minute */}
                  <div className="relative z-10 flex items-center justify-between pb-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#551e90] text-white text-[11px] font-black uppercase tracking-wider shadow-lg shadow-[#551e90]/40">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span>• {i18n.liveBadge}</span>
                      </span>
                      {match.minute && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-900 font-mono text-[11px] font-bold">
                          <Clock className="w-3 h-3 text-amber-600" />
                          <span>{match.minute}&apos;</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Tv className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-semibold text-slate-800">
                        {match.channelName || 'beIN Sports 1 4K'}
                      </span>
                    </div>
                  </div>

                  {/* Scoreboard Display: Team A vs Team B */}
                  <div className="relative z-10 py-6 grid grid-cols-12 items-center gap-2">
                    {/* Home Team */}
                    <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 border border-slate-200 p-2.5 flex items-center justify-center shadow-inner group hover:scale-105 transition-transform">
                        <img
                          src={match.homeTeam.crest}
                          alt={`${match.homeTeam.name} — Live Stream on iptvltd`}
                          className="w-full h-full object-contain filter drop-shadow-md"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                        {match.homeTeam.shortName || match.homeTeam.name}
                      </span>
                    </div>

                    {/* Score Center */}
                    <div className="col-span-2 flex flex-col items-center justify-center space-y-1">
                      <div className="flex items-center gap-1.5 text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tighter font-mono">
                        <span className="text-emerald-400">{match.score.fullTime.home ?? 0}</span>
                        <span className="text-white/40">-</span>
                        <span className="text-slate-900">{match.score.fullTime.away ?? 0}</span>
                      </div>
                      <span className="text-[10px] font-bold text-[#551e90] uppercase tracking-wider animate-pulse">
                        LIVE
                      </span>
                    </div>

                    {/* Away Team */}
                    <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 border border-slate-200 p-2.5 flex items-center justify-center shadow-inner group hover:scale-105 transition-transform">
                        <img
                          src={match.awayTeam.crest}
                          alt={`${match.awayTeam.name} — Live Stream on iptvltd`}
                          className="w-full h-full object-contain filter drop-shadow-md"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                        {match.awayTeam.shortName || match.awayTeam.name}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="relative z-10 pt-2">
                    <button
                      type="button"
                      onClick={handleStreamClick}
                      className="w-full py-3 px-4 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-xs sm:text-sm tracking-wide shadow-xl shadow-[#551e90]/30 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>{i18n.streamIn4k} — beIN Sports 1</span>
                    </button>
                  </div>
                </div>
              ))
            ) : featuredMatch ? (
              /* When NO game is live, show featured scheduled match honestly with real kickoff time */
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-50 to-white border border-slate-200 p-5 sm:p-6 shadow-2xl backdrop-blur-sm">
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-black uppercase tracking-wider border border-emerald-500/30">
                      <Calendar className="w-3 h-3 text-emerald-400" />
                      <span>{i18n.nextScheduled}</span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-amber-600 px-2.5 py-0.5 rounded-md bg-[#FFB800]/10 border border-[#FFB800]/20">
                      {formatMatchTime(featuredMatch.utcDate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Tv className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-semibold text-slate-800">
                      {featuredMatch.channelName || 'beIN Sports 1 4K'}
                    </span>
                  </div>
                </div>

                {/* Scoreboard / Matchup */}
                <div className="relative z-10 py-6 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-100 border border-slate-200 p-2 flex items-center justify-center shadow-inner">
                      <img
                        src={featuredMatch.homeTeam.crest}
                        alt={`${featuredMatch.homeTeam.name} — iptvltd Match Center`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                      {featuredMatch.homeTeam.shortName || featuredMatch.homeTeam.name}
                    </span>
                  </div>

                  <div className="col-span-2 flex flex-col items-center justify-center space-y-1">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-900 font-mono font-black text-xs">
                      VS
                    </span>
                    <span className="text-[10px] text-slate-600 font-mono">
                      {formatMatchDate(featuredMatch.utcDate, lang)}
                    </span>
                  </div>

                  <div className="col-span-5 flex flex-col items-center text-center space-y-2">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-100 border border-slate-200 p-2 flex items-center justify-center shadow-inner">
                      <img
                        src={featuredMatch.awayTeam.crest}
                        alt={`${featuredMatch.awayTeam.name} — iptvltd Match Center`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-black text-slate-900 line-clamp-1">
                      {featuredMatch.awayTeam.shortName || featuredMatch.awayTeam.name}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pt-2">
                  <button
                    type="button"
                    onClick={handleStreamClick}
                    className="w-full py-3 px-4 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-xs sm:text-sm tracking-wide shadow-xl shadow-[#551e90]/30 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>{i18n.streamIn4k} — {featuredMatch.channelName || 'beIN Sports 1 4K'}</span>
                  </button>
                </div>
              </div>
            ) : null}

            {/* 2. FIXTURES LIST WITH CLEAN SPACED DESIGN (NO OVERLAP) */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 backdrop-blur-sm shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-slate-900 tracking-wide">
                    {i18n.fixturesTitle}
                  </h3>
                </div>
                <Link
                  href="/football"
                  className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-bold"
                >
                  <span>{lang === 'ar' ? 'عرض جدول المباريات الكامل' : 'All Matches'}</span>
                  <ChevronRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>

              {isLoading ? (
                <div className="py-8 flex justify-center">
                  <RotateCw className="w-5 h-5 animate-spin text-emerald-400" />
                </div>
              ) : upcomingMatches.length === 0 ? (
                <p className="text-xs text-slate-600 text-center py-4">
                  {i18n.noLiveMatches}
                </p>
              ) : (
                <div className="space-y-3">
                  {upcomingMatches.slice(0, 5).map((match) => {
                    const cleanTime = formatMatchTime(match.utcDate);
                    const cleanDate = formatMatchDate(match.utcDate, lang);

                    return (
                      <div
                        key={match.id}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500/30 transition-all flex flex-col sm:flex-row items-center justify-between gap-3 group"
                      >
                        {/* Teams & Crests in structured 3-part layout (Clickable for Match Details) */}
                        <div
                          onClick={() => setSelectedMatchForDetail(match)}
                          className="grid grid-cols-11 items-center gap-2 w-full sm:w-auto sm:flex-1 cursor-pointer group/item"
                          title={lang === 'ar' ? 'عرض تفاصيل وإحصائيات المباراة' : 'View match details & statistics'}
                        >
                          {/* Home */}
                          <div className="col-span-5 flex items-center justify-end gap-2 text-right">
                            <span className="text-xs font-bold text-slate-900 group-hover/item:text-emerald-400 transition-colors truncate max-w-[100px] sm:max-w-[130px]">
                              {match.homeTeam.shortName || match.homeTeam.name}
                            </span>
                            <img
                              src={match.homeTeam.crest}
                              alt={`${match.homeTeam.name} — iptvltd Football`}
                              className="w-5 h-5 object-contain shrink-0 group-hover/item:scale-105 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          </div>

                          {/* VS */}
                          <div className="col-span-1 flex justify-center">
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[9px] font-mono font-black text-slate-600">
                              VS
                            </span>
                          </div>

                          {/* Away */}
                          <div className="col-span-5 flex items-center justify-start gap-2 text-left">
                            <img
                              src={match.awayTeam.crest}
                              alt={`${match.awayTeam.name} — iptvltd Football`}
                              className="w-5 h-5 object-contain shrink-0 group-hover/item:scale-105 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                            <span className="text-xs font-bold text-slate-900 group-hover/item:text-emerald-400 transition-colors truncate max-w-[100px] sm:max-w-[130px]">
                              {match.awayTeam.shortName || match.awayTeam.name}
                            </span>
                          </div>
                        </div>

                        {/* Kickoff Time Badge + Stream in 4K Button */}
                        <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 shrink-0">
                          <div className="flex flex-col items-end">
                            <span className="text-[11px] font-mono font-bold text-amber-600 px-2 py-0.5 rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/25 whitespace-nowrap">
                              {cleanTime}
                            </span>
                            <span className="text-[9px] text-slate-600 font-mono mt-0.5">
                              {cleanDate}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={handleStreamClick}
                            className="px-3 py-1.5 rounded-lg bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-xs shadow-md shadow-[#551e90]/25 transition-transform hover:scale-105 flex items-center gap-1 cursor-pointer shrink-0"
                          >
                            <Play className="w-3 h-3 fill-white" />
                            <span>{i18n.streamIn4k}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* COLUMN 3: TOP SCORERS (~25% / 3 cols)                            */}
          {/* ---------------------------------------------------------------- */}
          <div className="lg:col-span-3 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4 backdrop-blur-sm shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                <h3 className="text-sm font-bold text-slate-900 tracking-wide">
                  {i18n.scorersTitle}
                </h3>
              </div>
              <span className="text-[10px] font-semibold text-amber-600 px-2 py-0.5 rounded-full bg-[#FFB800]/10 border border-[#FFB800]/20">
                Top 5
              </span>
            </div>

            {isLoading ? (
              <div className="py-12 flex justify-center">
                <RotateCw className="w-5 h-5 animate-spin text-emerald-400" />
              </div>
            ) : topScorers.length === 0 ? (
              <p className="text-xs text-slate-600 text-center py-4">
                {i18n.noLiveMatches}
              </p>
            ) : (
              <div className="space-y-2.5">
                {topScorers.slice(0, 5).map((sc, idx) => (
                  <div
                    key={sc.player.id || idx}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500/20 transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center font-mono text-[10px] font-bold text-amber-600">
                        {idx + 1}
                      </span>
                      <img
                        src={sc.team.crest}
                        alt={`${sc.team.name} Crest — iptvltd Top Scorers`}
                        className="w-4 h-4 object-contain shrink-0"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <div className="truncate max-w-[110px] sm:max-w-[130px]">
                        <span className="text-xs font-bold text-slate-900 block truncate">
                          {sc.player.name}
                        </span>
                        <span className="text-[10px] text-slate-600 block truncate">
                          {sc.team.shortName || sc.team.name}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono font-black text-xs text-slate-900">
                        {sc.goals} ⚽
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-slate-200 flex justify-end">
              <Link href="/football" className="text-[11px] text-emerald-400 hover:underline">
                {lang === 'ar' ? 'عرض جميع الهدافين →' : 'View All Scorers →'}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Match Detail Modal (Kooora Style) */}
      {selectedMatchForDetail && (
        <MatchDetailModal
          match={selectedMatchForDetail}
          onClose={() => setSelectedMatchForDetail(null)}
          onStreamClick={handleStreamClick}
        />
      )}

      {/* Checkout Modal */}
      {selectedPlanForCheckout && (
        <CheckoutModal
          plan={selectedPlanForCheckout}
          onClose={() => setSelectedPlanForCheckout(null)}
        />
      )}
    </section>
  );
}

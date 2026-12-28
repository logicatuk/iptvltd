'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  Tv,
  Trophy,
  Flame,
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Play,
  Activity,
  Shield,
  Sparkles,
  ExternalLink,
  Filter,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import { PRICING_PLANS } from '@/lib/config';
import CheckoutModal from '@/components/CheckoutModal';
import MatchDetailModal from '@/components/MatchDetailModal';
import {
  ALL_COMPETITIONS,
  CompetitionConfig,
  FootballMatch,
  StandingTeam,
  TopScorer,
  formatMatchTime,
  formatMatchDate,
} from '@/lib/football';

type TabMode = 'matches' | 'standings' | 'scorers';

export default function FootballPage() {
  const { lang, isRTL, currency } = useLanguage();

  // Active Tab
  const [activeTab, setActiveTab] = useState<TabMode>('matches');

  // Date selection (default to today: 2026-10-26 or dynamic current ISO date)
  const todayIso = useMemo(() => {
    // Current system date
    const now = new Date();
    // Default to the system current local date
    return now.toISOString().slice(0, 10);
  }, []);

  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [matches, setMatches] = useState<FootballMatch[]>([]);
  const [isMatchesLoading, setIsMatchesLoading] = useState<boolean>(true);
  const [matchSearch, setMatchSearch] = useState<string>('');
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState<string>('ALL');

  // Standings & Scorers state
  const [selectedCompCode, setSelectedCompCode] = useState<string>('PL');
  const [standings, setStandings] = useState<StandingTeam[]>([]);
  const [isStandingsLoading, setIsStandingsLoading] = useState<boolean>(false);
  const [scorers, setScorers] = useState<TopScorer[]>([]);
  const [isScorersLoading, setIsScorersLoading] = useState<boolean>(false);

  // Checkout modal & Match Details modal
  const [checkoutPlan, setCheckoutPlan] = useState<any | null>(null);
  const [selectedMatchForDetail, setSelectedMatchForDetail] = useState<FootballMatch | null>(null);

  // Calculate Yesterday, Today, Tomorrow ISO strings
  const { yesterdayStr, todayStr, tomorrowStr } = useMemo(() => {
    const base = new Date(todayIso);
    const yest = new Date(base);
    yest.setDate(yest.getDate() - 1);
    const tom = new Date(base);
    tom.setDate(tom.getDate() + 1);

    return {
      yesterdayStr: yest.toISOString().slice(0, 10),
      todayStr: todayIso,
      tomorrowStr: tom.toISOString().slice(0, 10),
    };
  }, [todayIso]);

  // 1. Fetch matches when date changes
  useEffect(() => {
    let active = true;
    queueMicrotask(() => setIsMatchesLoading(true));

    fetch(`/api/sports?date=${selectedDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setMatches(data.matches || []);
        setIsMatchesLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load matches for date', err);
        if (active) {
          setMatches([]);
          setIsMatchesLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  // 2. Fetch standings when tab is 'standings' and league changes
  useEffect(() => {
    if (activeTab !== 'standings') return;
    let active = true;
    queueMicrotask(() => setIsStandingsLoading(true));

    fetch(`/api/sports?type=standings&competition=${selectedCompCode}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setStandings(data.standings || []);
        setIsStandingsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load standings', err);
        if (active) {
          setStandings([]);
          setIsStandingsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeTab, selectedCompCode]);

  // 3. Fetch scorers when tab is 'scorers' and league changes
  useEffect(() => {
    if (activeTab !== 'scorers') return;
    let active = true;
    queueMicrotask(() => setIsScorersLoading(true));

    fetch(`/api/sports?type=scorers&competition=${selectedCompCode}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setScorers(data.scorers || []);
        setIsScorersLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load scorers', err);
        if (active) {
          setScorers([]);
          setIsScorersLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeTab, selectedCompCode]);

  // Navigate previous/next day
  const handleShiftDay = (delta: number) => {
    const cur = new Date(selectedDate);
    cur.setDate(cur.getDate() + delta);
    setSelectedDate(cur.toISOString().slice(0, 10));
  };

  // Filter matches by league and search text
  const filteredMatches = useMemo(() => {
    return matches.filter((m) => {
      // Filter by league
      if (selectedLeagueFilter !== 'ALL' && m.competition.code !== selectedLeagueFilter) {
        return false;
      }
      // Filter by search term
      if (matchSearch.trim()) {
        const q = matchSearch.toLowerCase();
        const homeName = m.homeTeam.name.toLowerCase();
        const awayName = m.awayTeam.name.toLowerCase();
        const compName = m.competition.name.toLowerCase();
        return homeName.includes(q) || awayName.includes(q) || compName.includes(q);
      }
      return true;
    });
  }, [matches, selectedLeagueFilter, matchSearch]);

  // Group filtered matches by competition
  const groupedMatches = useMemo(() => {
    const map = new Map<string, { comp: CompetitionConfig; matches: FootballMatch[] }>();

    filteredMatches.forEach((m) => {
      const code = m.competition.code || 'OTHER';
      if (!map.has(code)) {
        const found = ALL_COMPETITIONS.find((c) => c.code === code) || {
          id: 0,
          code,
          name: m.competition.name,
          nameAr: m.competition.name,
          nameFr: m.competition.name,
          country: m.competition.country || '',
          countryFlag: m.competition.countryFlag || '⚽',
          emblem: m.competition.emblem,
          channelName: 'beIN Sports 1 4K',
        };
        map.set(code, { comp: found, matches: [] });
      }
      map.get(code)!.matches.push(m);
    });

    return Array.from(map.values());
  }, [filteredMatches]);

  // Localized texts
  const tStrings = {
    ar: {
      heroBadge: 'مركز البث الرياضي والمباريات المباشرة • كووورة iptvltd',
      heroTitle: 'جدول المباريات والنتائج المباشرة وترتيب الدوريات',
      heroSubtitle:
        'تابع مواعيد ونتائج مباريات الأمس، اليوم، والغد لحظة بلحظة مع البث المباشر لجميع القنوات الرياضية العالمية بدقة 4K فائقة وبدون أي تقطيع.',
      tabMatches: 'جدول المباريات والنتائج',
      tabStandings: 'ترتيب الدوريات',
      tabScorers: 'قائمة الهدافين',
      yesterday: 'الأمس',
      today: 'اليوم',
      tomorrow: 'الغد',
      allCompetitions: 'جميع البطولات',
      searchPlaceholder: 'ابحث عن فريق أو بطولة (ريال مدريد، أرسنال، باريس...)...',
      inPlayBadge: 'مباشر الآن',
      finishedBadge: 'انتهت',
      scheduledBadge: 'مقررة',
      stream4k: 'شاهد في 4K',
      noMatchesTitle: 'لا توجد مباريات مسجلة لهذا اليوم',
      noMatchesDesc: 'لم يتم العثور على مباريات في هذا التاريخ. يمكنك تصفح مباريات اليوم أو اختيار تاريخ آخر.',
      viewTodayMatches: 'العودة لمباريات اليوم',
      pos: 'المركز',
      club: 'النادي',
      pld: 'لعب',
      won: 'فاز',
      draw: 'تعادل',
      lost: 'خسر',
      goalsDiff: 'ف.أ',
      pts: 'النقاط',
      goals: 'الأهداف',
      assists: 'التمريرات الحاسمة',
      matchesPlayed: 'المباريات',
      player: 'اللاعب',
      nationality: 'الجنسية',
      botolaNotice: 'تغطية شاملة لأهم الدوريات العالمية (الدوري الإنجليزي، دوري أبطال أوروبا، الليغا، NFL و NBA) بجودة 4K FHD.',
      vipCtaTitle: 'استمتع بمشاهدة كل هذه المباريات بأعلى جودة 4K وبدون أي تقطيع',
      vipCtaDesc: 'سيرفرات فائقة السرعة في أمريكا، بريطانيا وأوروبا تعمل بكفاءة على جميع الشبكات والأجهزة.',
      subscribeNow: 'احصل على اشتراك 4K الآن',
      whatsappOrder: 'تفعيل فوري عبر واتساب',
    },
    fr: {
      heroBadge: 'Centre de Direct & Scores de Football • iptvltd',
      heroTitle: 'Programme des Matchs, Scores en Direct & Classements',
      heroSubtitle:
        'Consultez les résultats d’hier, les matchs d’aujourd’hui et le programme de demain avec diffusion 4K UHD fluide sans coupure.',
      tabMatches: 'Matchs & Résultats',
      tabStandings: 'Classements',
      tabScorers: 'Meilleurs Buteurs',
      yesterday: 'Hier',
      today: 'Aujourd’hui',
      tomorrow: 'Demain',
      allCompetitions: 'Toutes les Ligues',
      searchPlaceholder: 'Rechercher une équipe (Real Madrid, Arsenal, PSG...)...',
      inPlayBadge: 'EN DIRECT',
      finishedBadge: 'Terminé',
      scheduledBadge: 'Programmé',
      stream4k: 'Regarder en 4K',
      noMatchesTitle: 'Aucun match programmé pour cette date',
      noMatchesDesc: 'Aucune rencontre n’a été trouvée pour ce jour. Consultez les matchs du jour ou choisissez une autre date.',
      viewTodayMatches: 'Voir les matchs d’aujourd’hui',
      pos: 'Pos',
      club: 'Club',
      pld: 'J',
      won: 'G',
      draw: 'N',
      lost: 'P',
      goalsDiff: 'DIFF',
      pts: 'PTS',
      goals: 'Buts',
      assists: 'Passes',
      matchesPlayed: 'Matchs',
      player: 'Joueur',
      nationality: 'Nationalité',
      botolaNotice: 'Couverture intégrale des plus grands championnats (Premier League, Ligue des Champions, La Liga, NFL & NBA) en 4K FHD.',
      vipCtaTitle: 'Profitez de tous ces matchs en qualité 4K Ultra HD sans coupure',
      vipCtaDesc: 'Serveurs CDN haute performance optimisés pour la fibre et la 4G/5G avec activation instantanée.',
      subscribeNow: 'Prendre un Pass 4K',
      whatsappOrder: 'Activation WhatsApp',
    },
    en: {
      heroBadge: 'Live Football Center & Kooora Fixtures • iptvltd',
      heroTitle: 'Match Fixtures, Live Scores & League Tables',
      heroSubtitle:
        'Track yesterday results, today’s live games, and tomorrow’s schedule across all top leagues with uncompressed 4K streaming.',
      tabMatches: 'Fixtures & Results',
      tabStandings: 'League Standings',
      tabScorers: 'Top Scorers',
      yesterday: 'Yesterday',
      today: 'Today',
      tomorrow: 'Tomorrow',
      allCompetitions: 'All Competitions',
      searchPlaceholder: 'Search club or competition (Real Madrid, Arsenal, PSG...)...',
      inPlayBadge: 'LIVE NOW',
      finishedBadge: 'Finished',
      scheduledBadge: 'Scheduled',
      stream4k: 'Stream in 4K',
      noMatchesTitle: 'No matches recorded for this date',
      noMatchesDesc: 'No scheduled games found for this calendar day. Check today’s fixtures or choose another date.',
      viewTodayMatches: 'View Today’s Matches',
      pos: 'Pos',
      club: 'Club',
      pld: 'Pld',
      won: 'W',
      draw: 'D',
      lost: 'L',
      goalsDiff: 'GD',
      pts: 'Pts',
      goals: 'Goals',
      assists: 'Assists',
      matchesPlayed: 'Matches',
      player: 'Player',
      nationality: 'Nationality',
      botolaNotice: 'Live 4K UHD & FHD coverage across Premier League, Champions League, La Liga, NFL, NBA, and PPV events.',
      vipCtaTitle: 'Experience every match in uncompressed 4K UHD with anti-freeze CDN',
      vipCtaDesc: 'High-speed dedicated servers across the USA, UK, Canada & Europe. Works on Smart TVs, Firestick & Mobiles.',
      subscribeNow: 'Get 4K IPTV Pass',
      whatsappOrder: 'Instant WhatsApp Activation',
    },
    es: {
      heroBadge: 'Centro de Fútbol y Partidos en Vivo • iptvltd',
      heroTitle: 'Partidos, Resultados en Directo y Clasificaciones',
      heroSubtitle: 'Sigue los resultados de ayer, los partidos de hoy y la jornada de mañana en 4K Ultra HD sin cortes.',
      tabMatches: 'Partidos y Resultados',
      tabStandings: 'Clasificaciones',
      tabScorers: 'Goleadores',
      yesterday: 'Ayer',
      today: 'Hoy',
      tomorrow: 'Mañana',
      allCompetitions: 'Todas las Ligas',
      searchPlaceholder: 'Buscar equipo (Real Madrid, Barcelona, Arsenal...)...',
      inPlayBadge: 'EN DIRECTO',
      finishedBadge: 'Finalizado',
      scheduledBadge: 'Programado',
      stream4k: 'Ver en 4K',
      noMatchesTitle: 'No hay partidos programados para este día',
      noMatchesDesc: 'Selecciona la jornada de hoy o busca otra fecha.',
      viewTodayMatches: 'Ver partidos de hoy',
      pos: 'Pos',
      club: 'Club',
      pld: 'PJ',
      won: 'G',
      draw: 'E',
      lost: 'P',
      goalsDiff: 'DG',
      pts: 'Pts',
      goals: 'Goles',
      assists: 'Asistencias',
      matchesPlayed: 'Partidos',
      player: 'Jugador',
      nationality: 'Nacionalidad',
      botolaNotice: 'Cobertura en directo de Premier League, Champions League, La Liga, NFL y NBA en 4K FHD.',
      vipCtaTitle: 'Disfruta de todos los partidos en calidad 4K UHD sin cortes',
      vipCtaDesc: 'Servidores dedicados con activación rápida en 5 minutos.',
      subscribeNow: 'Suscribirse en 4K',
      whatsappOrder: 'Activar por WhatsApp',
    },
    it: {
      heroBadge: 'Centro Calcio & Partite dal Vivo • iptvltd',
      heroTitle: 'Partite, Risultati in Diretta e Classifiche',
      heroSubtitle: 'Segui i risultati di ieri, le partite di oggi e il programma di domani in streaming 4K senza interruzioni.',
      tabMatches: 'Partite e Risultati',
      tabStandings: 'Classifiche',
      tabScorers: 'Classifica Marcatori',
      yesterday: 'Ieri',
      today: 'Oggi',
      tomorrow: 'Domani',
      allCompetitions: 'Tutte le Leghe',
      searchPlaceholder: 'Cerca squadra o campionato...',
      inPlayBadge: 'IN DIRETTA',
      finishedBadge: 'Terminato',
      scheduledBadge: 'Programmato',
      stream4k: 'Guarda in 4K',
      noMatchesTitle: 'Nessuna partita per questa data',
      noMatchesDesc: 'Non ci sono incontri in programma per questo giorno. Visualizza le partite di oggi.',
      viewTodayMatches: 'Partite di Oggi',
      pos: 'Pos',
      club: 'Club',
      pld: 'G',
      won: 'V',
      draw: 'N',
      lost: 'P',
      goalsDiff: 'DR',
      pts: 'Pt',
      goals: 'Gol',
      assists: 'Assist',
      matchesPlayed: 'Partite',
      player: 'Giocatore',
      nationality: 'Nazionalità',
      botolaNotice: 'Copertura completa di Serie A, Premier League, Champions League, NFL e NBA in 4K FHD.',
      vipCtaTitle: 'Guarda tutte le partite in 4K UHD senza blocchi',
      vipCtaDesc: 'Server ad alta velocità con attivazione rapida per Smart TV e Firestick.',
      subscribeNow: 'Attiva 4K Ora',
      whatsappOrder: 'Attivazione WhatsApp',
    },
  };

  const texts = tStrings[lang as keyof typeof tStrings] || tStrings.ar;

  const handleOpenCheckout = () => {
    const defaultPlan = PRICING_PLANS.find((p) => p.isPopular) || PRICING_PLANS[0];
    setCheckoutPlan(defaultPlan);
  };

  return (
    <div className="min-h-screen bg-[#ededed] text-slate-900 selection:bg-[#6e3da291] selection:text-white relative pb-20">
      {/* Ambient Moroccan Zellij Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none bg-repeat"
        style={{ backgroundImage: `url('/backrond.png')`, backgroundSize: '400px' }}
        aria-hidden="true"
      />

      {/* Ambient top glowing gradients */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#551e90]/10 via-[#6a3ba2]/5 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
        {/* ================================================================= */}
        {/* 1. HERO HEADER                                                    */}
        {/* ================================================================= */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#551e90]/10 border border-[#551e90]/20 text-[#551e90] text-xs font-bold tracking-wide shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#551e90] animate-pulse" />
            <span>{texts.heroBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {texts.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {texts.heroSubtitle}
          </p>

          {/* Global Live Sports Coverage Badge */}
          <div className="pt-2 flex items-center justify-center gap-2 text-xs font-semibold text-[#551e90] bg-[#551e90]/10 border border-[#551e90]/20 px-4 py-2 rounded-xl max-w-xl mx-auto">
            <Shield className="w-4 h-4 text-[#551e90] shrink-0" />
            <span>{texts.botolaNotice}</span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. MAIN TABS (MATCHES / STANDINGS / SCORERS)                      */}
        {/* ================================================================= */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xl gap-1">
            <button
              onClick={() => setActiveTab('matches')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${activeTab === 'matches'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25'
                : 'text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                }`}
            >
              <Calendar className="w-4 h-4" />
              <span>{texts.tabMatches}</span>
            </button>

            <button
              onClick={() => setActiveTab('standings')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${activeTab === 'standings'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25'
                : 'text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                }`}
            >
              <Trophy className="w-4 h-4" />
              <span>{texts.tabStandings}</span>
            </button>

            <button
              onClick={() => setActiveTab('scorers')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${activeTab === 'scorers'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25'
                : 'text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                }`}
            >
              <Flame className="w-4 h-4" />
              <span>{texts.tabScorers}</span>
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* TAB 1: KOOORA STYLE FIXTURES & RESULTS BY DATE                    */}
        {/* ================================================================= */}
        {activeTab === 'matches' && (
          <div className="space-y-6">
            {/* 1. KOOORA DATE SWITCHER BAR */}
            <div className="rounded-2xl bg-white border border-slate-200 p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Quick Date Pills: Yesterday / Today / Tomorrow */}
              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                {/* Yesterday */}
                <button
                  onClick={() => setSelectedDate(yesterdayStr)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${selectedDate === yesterdayStr
                    ? 'bg-slate-200 text-slate-900 border border-slate-200 shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                    }`}
                >
                  <span>{texts.yesterday} ({yesterdayStr.slice(5)})</span>
                </button>

                {/* Today */}
                <button
                  onClick={() => setSelectedDate(todayStr)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${selectedDate === todayStr
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                    : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                    }`}
                >
                  <span className={`w-2 h-2 rounded-full ${selectedDate === todayStr ? 'bg-white animate-pulse' : 'bg-emerald-400'}`} />
                  <span>{texts.today} ({todayStr.slice(5)})</span>
                </button>

                {/* Tomorrow */}
                <button
                  onClick={() => setSelectedDate(tomorrowStr)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${selectedDate === tomorrowStr
                    ? 'bg-slate-200 text-slate-900 border border-slate-200 shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-[#6e3da291]'
                    }`}
                >
                  <span>{texts.tomorrow} ({tomorrowStr.slice(5)})</span>
                </button>
              </div>

              {/* Prev/Next arrows + Custom Date Picker */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
                <button
                  onClick={() => handleShiftDay(-1)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-100 text-slate-900 transition-colors cursor-pointer"
                  title="اليوم السابق"
                >
                  <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                {/* Custom Date Input */}
                <div className="relative flex items-center">
                  <Calendar className="w-4 h-4 text-emerald-400 absolute left-3 pointer-events-none" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => {
                      if (e.target.value) setSelectedDate(e.target.value);
                    }}
                    className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-900 font-mono font-bold focus:outline-none focus:border-emerald-500 cursor-pointer"
                  />
                </div>

                <button
                  onClick={() => handleShiftDay(1)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-100 text-slate-900 transition-colors cursor-pointer"
                  title="اليوم التالي"
                >
                  <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </button>

                {/* Total matches count */}
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                  {matches.length} {lang === 'ar' ? 'مباراة' : 'matches'}
                </span>
              </div>
            </div>

            {/* 2. LEAGUE FILTER CHIPS + SEARCH BAR */}
            <div className="flex flex-col md:flex-row items-center gap-3">
              {/* Search input */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder={texts.searchPlaceholder}
                  value={matchSearch}
                  onChange={(e) => setMatchSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              {/* Competitions Pills Scroll */}
              <div className="flex items-center gap-2 overflow-x-auto w-full pb-1 scrollbar-none">
                <button
                  onClick={() => setSelectedLeagueFilter('ALL')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${selectedLeagueFilter === 'ALL'
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                >
                  {texts.allCompetitions}
                </button>

                {ALL_COMPETITIONS.map((comp) => (
                  <button
                    key={comp.code}
                    onClick={() => setSelectedLeagueFilter(comp.code)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${selectedLeagueFilter === comp.code
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                      }`}
                  >
                    <span>{comp.countryFlag}</span>
                    <span>{lang === 'ar' ? comp.nameAr : lang === 'fr' ? comp.nameFr : comp.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. MATCHES GROUPED BY COMPETITION */}
            {isMatchesLoading ? (
              <div className="py-24 rounded-3xl bg-white border border-slate-200 flex flex-col items-center justify-center space-y-3">
                <RotateCw className="w-8 h-8 animate-spin text-emerald-400" />
                <span className="text-xs text-slate-600 font-bold">
                  {lang === 'ar' ? 'جاري تحميل جدول المباريات الحقيقية...' : 'Loading live football schedule...'}
                </span>
              </div>
            ) : groupedMatches.length === 0 ? (
              <div className="py-20 rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-4 max-w-lg mx-auto backdrop-blur-md shadow-xl">
                <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto text-2xl">
                  ⚽
                </div>
                <h3 className="text-lg font-bold text-slate-900">{texts.noMatchesTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{texts.noMatchesDesc}</p>
                <div className="pt-2">
                  <button
                    onClick={() => setSelectedDate(todayStr)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {texts.viewTodayMatches}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {groupedMatches.map(({ comp, matches }) => (
                  <div
                    key={comp.code}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xl backdrop-blur-sm"
                  >
                    {/* League Header Banner */}
                    <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-white/10 via-white/5 to-transparent border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0">
                          <img
                            src={comp.emblem}
                            alt={`${comp.name} — iptvltd Live Football`}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-black text-slate-900">
                              {lang === 'ar' ? comp.nameAr : lang === 'fr' ? comp.nameFr : comp.name}
                            </span>
                            <span className="text-xs">{comp.countryFlag}</span>
                          </div>
                          <span className="text-[10px] text-slate-600">
                            {comp.country} • {comp.channelName}
                          </span>
                        </div>
                      </div>

                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {matches.length} {lang === 'ar' ? 'مباريات' : 'matches'}
                      </span>
                    </div>

                    {/* Match Rows List */}
                    <div className="divide-y divide-slate-200">
                      {matches.map((m) => {
                        const isLive = m.status === 'IN_PLAY' || m.status === 'PAUSED';
                        const isFinished = m.status === 'FINISHED';
                        const kickoffTime = formatMatchTime(m.utcDate);

                        return (
                          <div
                            key={m.id}
                            className={`p-3.5 sm:p-4 hover:bg-slate-50 transition-colors flex flex-col md:flex-row items-center justify-between gap-3 ${isLive ? 'bg-[#551e90]/[0.04]' : ''
                              }`}
                          >
                            {/* Scoreboard Block (Home - Center - Away) */}
                            <div
                              onClick={() => setSelectedMatchForDetail(m)}
                              className="grid grid-cols-12 items-center gap-2 w-full md:flex-1 cursor-pointer group/card"
                              title={lang === 'ar' ? 'انقر لعرض تفاصيل المباراة والإحصائيات' : 'Click to view match details & statistics'}
                            >
                              {/* Home Team */}
                              <div className="col-span-5 flex items-center justify-end gap-2 text-right">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover/card:text-emerald-400 transition-colors truncate max-w-[140px] sm:max-w-[200px]">
                                  {m.homeTeam.shortName || m.homeTeam.name}
                                </span>
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0 group-hover/card:scale-105 transition-transform">
                                  <img
                                    src={m.homeTeam.crest}
                                    alt={`${m.homeTeam.name} — iptvltd Football Stream`}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      (e.target as HTMLElement).style.display = 'none';
                                    }}
                                  />
                                </div>
                              </div>

                              {/* Center Score / Status */}
                              <div className="col-span-2 flex flex-col items-center justify-center">
                                {isLive ? (
                                  <div className="flex flex-col items-center space-y-0.5">
                                    <div className="flex items-center gap-1.5 text-lg sm:text-xl font-black text-slate-900 font-mono">
                                      <span className="text-emerald-400">{m.score.fullTime.home ?? 0}</span>
                                      <span className="text-white/40">-</span>
                                      <span className="text-slate-900">{m.score.fullTime.away ?? 0}</span>
                                    </div>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#551e90] text-white text-[9px] font-black uppercase tracking-wider animate-pulse">
                                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                      <span>{m.minute}&apos;</span>
                                    </span>
                                  </div>
                                ) : isFinished ? (
                                  <div className="flex flex-col items-center space-y-0.5">
                                    <div className="flex items-center gap-1.5 text-base sm:text-lg font-black text-slate-900 font-mono">
                                      <span className={m.score.fullTime.home! > m.score.fullTime.away! ? 'text-emerald-400' : 'text-slate-900'}>
                                        {m.score.fullTime.home ?? 0}
                                      </span>
                                      <span className="text-white/40">-</span>
                                      <span className={m.score.fullTime.away! > m.score.fullTime.home! ? 'text-emerald-400' : 'text-slate-900'}>
                                        {m.score.fullTime.away ?? 0}
                                      </span>
                                    </div>
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 text-[9px] font-mono font-bold">
                                      {texts.finishedBadge} FT
                                    </span>
                                  </div>
                                ) : (
                                  <div className="flex flex-col items-center space-y-0.5">
                                    <span className="px-3 py-1 rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/25 text-amber-600 text-xs font-mono font-bold">
                                      {kickoffTime}
                                    </span>
                                    <span className="text-[9px] text-slate-600">
                                      {formatMatchDate(m.utcDate, lang)}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Away Team */}
                              <div className="col-span-5 flex items-center justify-start gap-2 text-left">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0 group-hover/card:scale-105 transition-transform">
                                  <img
                                    src={m.awayTeam.crest}
                                    alt={`${m.awayTeam.name} — iptvltd Football Stream`}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      (e.target as HTMLElement).style.display = 'none';
                                    }}
                                  />
                                </div>
                                <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover/card:text-emerald-400 transition-colors truncate max-w-[140px] sm:max-w-[200px]">
                                  {m.awayTeam.shortName || m.awayTeam.name}
                                </span>
                              </div>

                              {/* Mini Goal Summary if goals exist */}
                              {m.goals && m.goals.length > 0 && (
                                <div className="col-span-12 flex flex-wrap items-center justify-center gap-2 pt-1.5 text-[10px] text-slate-600">
                                  <span className="text-white/60">⚽ {lang === 'ar' ? 'الأهداف' : 'Goals'}:</span>
                                  {m.goals.map((g, gIdx) => (
                                    <span key={gIdx} className="font-semibold text-slate-800">
                                      {g.scorer} ({g.minute}&apos;)
                                      {gIdx < m.goals!.length - 1 ? '،' : ''}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Broadcast Info & Action Buttons */}
                            <div className="flex items-center justify-between md:justify-end gap-2.5 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-200 shrink-0">
                              <button
                                type="button"
                                onClick={() => setSelectedMatchForDetail(m)}
                                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#6e3da291] hover:text-white text-slate-700 hover:text-slate-900 border border-slate-200 text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                                <span>{lang === 'ar' ? 'التفاصيل والإحصائيات' : 'Stats & Details'}</span>
                              </button>

                              <button
                                type="button"
                                onClick={handleOpenCheckout}
                                className="px-3.5 py-1.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-xs shadow-md shadow-[#551e90]/30 transition-all hover:scale-105 flex items-center gap-1.5 cursor-pointer shrink-0"
                              >
                                <Play className="w-3 h-3 fill-white" />
                                <span>{texts.stream4k}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: LEAGUE STANDINGS                                           */}
        {/* ================================================================= */}
        {activeTab === 'standings' && (
          <div className="space-y-6">
            {/* League Selection Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {ALL_COMPETITIONS.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setSelectedCompCode(c.code)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${selectedCompCode === c.code
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                >
                  <span>{c.countryFlag}</span>
                  <span>{lang === 'ar' ? c.nameAr : lang === 'fr' ? c.nameFr : c.name}</span>
                </button>
              ))}
            </div>

            {/* Standings Table Card */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xl backdrop-blur-md">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-base font-black text-slate-900">
                    {texts.tabStandings} — {ALL_COMPETITIONS.find((c) => c.code === selectedCompCode)?.name}
                  </h3>
                </div>
                <span className="text-xs text-slate-600">
                  4K Live Channels Included
                </span>
              </div>

              {isStandingsLoading ? (
                <div className="py-24 flex justify-center">
                  <RotateCw className="w-8 h-8 animate-spin text-emerald-400" />
                </div>
              ) : standings.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-600">
                  {texts.noMatchesDesc}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4 w-12 text-center">#</th>
                        <th className="py-3 px-4">{texts.club}</th>
                        <th className="py-3 px-3 text-center">{texts.pld}</th>
                        <th className="py-3 px-3 text-center">{texts.won}</th>
                        <th className="py-3 px-3 text-center">{texts.draw}</th>
                        <th className="py-3 px-3 text-center">{texts.lost}</th>
                        <th className="py-3 px-3 text-center">{texts.goalsDiff}</th>
                        <th className="py-3 px-4 text-center font-black text-slate-900">{texts.pts}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium">
                      {standings.map((st) => {
                        const isUcl = st.position <= 4;
                        const isUel = st.position === 5;
                        const isRel = st.position >= standings.length - 2;

                        return (
                          <tr
                            key={st.team.id}
                            className="hover:bg-slate-50 transition-colors"
                          >
                            {/* Position */}
                            <td className="py-3 px-4 text-center">
                              <span
                                className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-mono font-bold ${isUcl
                                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                  : isUel
                                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                                    : isRel
                                      ? 'bg-[#551e90]/20 text-[#551e90] border border-[#551e90]/30'
                                      : 'text-slate-600'
                                  }`}
                              >
                                {st.position}
                              </span>
                            </td>

                            {/* Club */}
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-6 h-6 rounded-md bg-slate-100 border border-slate-200 p-0.5 flex items-center justify-center shrink-0">
                                  <img
                                    src={st.team.crest}
                                    alt={`${st.team.name} Crest — iptvltd Standings`}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      (e.target as HTMLElement).style.display = 'none';
                                    }}
                                  />
                                </div>
                                <span className="font-bold text-slate-900 truncate max-w-[180px] sm:max-w-none">
                                  {st.team.name}
                                </span>
                              </div>
                            </td>

                            {/* Pld / Won / Draw / Lost / GD / Pts */}
                            <td className="py-3 px-3 text-center font-mono text-slate-600">{st.playedGames}</td>
                            <td className="py-3 px-3 text-center font-mono text-emerald-400">{st.won}</td>
                            <td className="py-3 px-3 text-center font-mono text-slate-600">{st.draw}</td>
                            <td className="py-3 px-3 text-center font-mono text-[#551e90]">{st.lost}</td>
                            <td className="py-3 px-3 text-center font-mono text-slate-800">
                              {st.goalDifference > 0 ? `+${st.goalDifference}` : st.goalDifference}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className="font-mono font-black text-sm text-emerald-400">
                                {st.points}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: TOP GOALSCORERS                                            */}
        {/* ================================================================= */}
        {activeTab === 'scorers' && (
          <div className="space-y-6">
            {/* League Selection Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {ALL_COMPETITIONS.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setSelectedCompCode(c.code)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${selectedCompCode === c.code
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                >
                  <span>{c.countryFlag}</span>
                  <span>{lang === 'ar' ? c.nameAr : lang === 'fr' ? c.nameFr : c.name}</span>
                </button>
              ))}
            </div>

            {/* Scorers Grid Card */}
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xl backdrop-blur-md p-4 sm:p-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-400" />
                  <h3 className="text-base font-black text-slate-900">
                    {texts.tabScorers} — {ALL_COMPETITIONS.find((c) => c.code === selectedCompCode)?.name}
                  </h3>
                </div>
                <span className="text-xs text-amber-600 font-mono font-bold px-3 py-1 rounded-full bg-[#FFB800]/10 border border-[#FFB800]/25">
                  Top Scorers
                </span>
              </div>

              {isScorersLoading ? (
                <div className="py-24 flex justify-center">
                  <RotateCw className="w-8 h-8 animate-spin text-emerald-400" />
                </div>
              ) : scorers.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-600">
                  {texts.noMatchesDesc}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {scorers.map((s, idx) => {
                    const rank = idx + 1;
                    const isPodium = rank <= 3;

                    return (
                      <div
                        key={s.player.id || idx}
                        className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${isPodium
                          ? 'bg-gradient-to-r from-amber-50 to-white border-[#FFB800]/30 shadow-lg'
                          : 'bg-white border-slate-200 hover:bg-[#6e3da291] hover:border-[#6a3ba2] hover:text-white'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs ${rank === 1
                              ? 'bg-[#FFB800] text-black shadow-md'
                              : rank === 2
                                ? 'bg-slate-300 text-black'
                                : rank === 3
                                  ? 'bg-amber-600 text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                          >
                            {rank}
                          </span>

                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0">
                            <img
                              src={s.team.crest}
                              alt={`${s.team.name} Crest — iptvltd Top Scorers`}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          </div>

                          <div>
                            <span className="text-sm font-black text-slate-900 block line-clamp-1">
                              {s.player.name}
                            </span>
                            <span className="text-[11px] text-slate-600 block truncate max-w-[120px]">
                              {s.team.shortName || s.team.name} • {s.player.nationality}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xl font-mono font-black text-emerald-400 block">
                            {s.goals}
                          </span>
                          <span className="text-[10px] text-slate-600 uppercase font-bold tracking-wider">
                            {texts.goals}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* 4. BOTTOM STREAMING VIP CALL TO ACTION                            */}
        {/* ================================================================= */}
        <div className="rounded-3xl bg-gradient-to-r from-[#f6f1fc] via-white to-[#f6f1fc] border border-[#6a3ba2]/30 p-6 sm:p-10 shadow-xl relative overflow-hidden backdrop-blur-md">
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black">
                <Sparkles className="w-3.5 h-3.5" />
                <span>iptvltd 4K Anti-Freeze Technology</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900">
                {texts.vipCtaTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                {texts.vipCtaDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={handleOpenCheckout}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-black text-sm shadow-xl shadow-[#551e90]/30 transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{texts.subscribeNow}</span>
              </button>

              <Link
                href="/pricing"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-sm border border-slate-200 transition-all text-center"
              >
                {texts.allCompetitions}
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
          onStreamClick={handleOpenCheckout}
        />
      )}

      {/* Checkout Modal */}
      {checkoutPlan && (
        <CheckoutModal
          plan={checkoutPlan}
          onClose={() => setCheckoutPlan(null)}
        />
      )}
    </div>
  );
}

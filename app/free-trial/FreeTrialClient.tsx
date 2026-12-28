'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  Tv,
  Smartphone,
  ShieldCheck,
  Clock,
  Flame,
  ArrowRight,
  Copy,
  Check,
  MessageSquare,
  HelpCircle,
  Play,
  MonitorPlay,
  Laptop,
  ChevronDown,
  Star,
  Film,
  Trophy,
  Server,
  Activity,
  Layers,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';

interface DeviceOption {
  id: string;
  name: string;
  iconSrc?: string;
  badge: string;
  appRecommended: string;
}

const DEVICES: DeviceOption[] = [
  {
    id: 'firestick',
    name: 'Amazon Firestick 4K',
    iconSrc: '/fire-tv.svg',
    badge: 'Most Popular',
    appRecommended: 'iptvltd IPTV Player / Smarters Pro',
  },
  {
    id: 'samsung',
    name: 'Samsung Smart TV (Tizen)',
    iconSrc: '/samsung.svg',
    badge: 'Native App',
    appRecommended: 'IBO Player / Smart IPTV',
  },
  {
    id: 'lg',
    name: 'LG Smart TV (webOS)',
    iconSrc: '/lg.svg',
    badge: 'Direct Install',
    appRecommended: 'IBO Player / IPTV Smarters',
  },
  {
    id: 'appletv',
    name: 'Apple TV 4K / iOS',
    iconSrc: '/apple-tv.svg',
    badge: 'HDR & 60FPS',
    appRecommended: 'IBO Pro / IPTV Smarters / GSE',
  },
  {
    id: 'android',
    name: 'Android TV / Google TV',
    iconSrc: '/google-tv.svg',
    badge: 'Play Store Ready',
    appRecommended: 'TiviMate / iptvltd IPTV / XCIPTV',
  },
  {
    id: 'pc',
    name: 'Windows PC & Mac',
    iconSrc: '/microsoft.svg',
    badge: 'VLC / Web',
    appRecommended: 'IPTV Smarters / Web Player / VLC',
  },
];

const PLAYERS = [
  { id: 'iptvltd', name: 'iptvltd IPTV Player', badge: 'Official', code: 'Downloader: 481220' },
  { id: 'smarters', name: 'IPTV Smarters Pro', badge: 'Top Rated', code: 'Code: 78522' },
  { id: 'tivimate', name: 'TiviMate Premium', badge: 'Pro EPG', code: 'Google Play Store' },
  { id: 'ibo', name: 'IBO Player Pro', badge: 'Smart TV', code: 'Samsung & LG Store' },
  { id: 'xciptv', name: 'XCIPTV Player', badge: 'Fast UI', code: 'Play Store / APK' },
];

const CONTENT_PREFERENCES = [
  { id: 'sports', label: '🏈 Live Sports & PPV (NFL, NBA, UFC, Soccer)' },
  { id: 'movies', label: '🍿 Blockbuster 4K Movies & VOD TV Shows' },
  { id: 'us-uk-tv', label: '📺 USA, UK, Canada & Global Live Cable Channels' },
];

const COMPARISON_ROWS = [
  {
    feature: 'Stream Quality & Framerate',
    freePublic: '480p / 720p blurry (25 FPS)',
    cable: '1080i compressed',
    iptvltd: 'True 4K UHD & 1080p 60FPS',
  },
  {
    feature: 'Anti-Freeze Server Stability',
    freePublic: 'Frequent buffering & crashes',
    cable: 'High stability (cable only)',
    iptvltd: 'Anti-Freeze CDN v4.2 (99.9% Uptime)',
  },
  {
    feature: 'Live Sports & NFL Sunday Ticket',
    freePublic: 'Blackouts & dead links',
    cable: '$80/mo extra sports add-on',
    iptvltd: '100% Zero Blackouts Included',
  },
  {
    feature: 'Device Compatibility',
    freePublic: 'Unreliable on Smart TVs',
    cable: 'Requires proprietary TV box rental',
    iptvltd: 'All Devices (Firestick, Smart TV, iOS, PC)',
  },
  {
    feature: 'VOD Movies & Series Library',
    freePublic: 'Zero movies included',
    cable: '$4.99 per movie rental',
    iptvltd: '120,000+ blockbusters & Netflix/HBO shows',
  },
  {
    feature: 'Trial Cost & Credit Card Requirement',
    freePublic: 'Free with scam pop-ups',
    cable: 'No free trial + 2-year contract',
    iptvltd: '100% Free 24 Hours • No Card Needed',
  },
];

const REVIEWS = [
  {
    name: 'Marcus Sterling',
    location: 'Miami, Florida',
    rating: 5,
    device: 'Fire TV Stick 4K Max',
    text: 'I requested the 24-hour trial to watch UFC 312 on Saturday night. The stream did not buffer once in full 60FPS. I bought the 12-month package the next morning. Customer service responded on WhatsApp within 3 minutes.',
  },
  {
    name: 'Brian Kowalski',
    location: 'Chicago, Illinois',
    rating: 5,
    device: 'Apple TV 4K',
    text: 'Tired of paying $140/mo for Comcast with hidden fees. iptvltd trial took 2 minutes to set up on IPTV Smarters Pro. NFL Sunday Ticket and RedZone looked sharper than my old cable box. Highly recommended!',
  },
  {
    name: 'David Reynolds',
    location: 'Dallas, Texas',
    rating: 5,
    device: 'Samsung 65" QLED (Tizen)',
    text: 'Installed IBO Player directly from the Samsung TV App Store, sent the MAC address to iptvltd support, and they activated the trial instantly. Over 25,000 channels including all European football.',
  },
];

const FAQS = [
  {
    q: 'Is the 24-hour IPTV trial really 100% free with no credit card required?',
    a: 'Yes! Our 24-hour trial is completely free. We never ask for credit card numbers, billing information, or recurring contracts. You simply test our live channels and 4K stability risk-free on your preferred device.',
  },
  {
    q: 'How quickly will I receive my trial credentials?',
    a: 'Credentials are delivered within 2 to 5 minutes via WhatsApp or email. Our human technical support desk is online 24/7 to provision your Xtream Codes API credentials and guide your player setup.',
  },
  {
    q: 'Can I watch live sports, NFL, and PPV events during the trial?',
    a: 'Yes. The 24-hour test line includes 100% unrestricted access to all 25,000+ channels, including NFL Sunday Ticket, NBA League Pass, Premier League, UEFA Champions League, and Pay-Per-View feeds in native 4K 60FPS.',
  },
  {
    q: 'What devices are compatible with the trial line?',
    a: 'The test line works seamlessly on Amazon Firestick 4K, Samsung Smart TV (Tizen), LG Smart TV (webOS), Apple TV 4K, iPhone, iPad, Android TV boxes (Nvidia Shield, Chromecast), and Windows/Mac computers.',
  },
  {
    q: 'What happens when my 24-hour trial expires?',
    a: 'Your trial will expire automatically. You will never be charged anything. If you loved the quality, you can choose one of our flexible subscription packages starting at $10.99/mo without losing your customized favorites list.',
  },
];

export default function FreeTrialClient() {
  const [selectedDevice, setSelectedDevice] = useState<string>('firestick');
  const [selectedPlayer, setSelectedPlayer] = useState<string>('iptvltd');
  const [selectedPref, setSelectedPref] = useState<string>('sports');
  const [userContact, setUserContact] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [isGenerated, setIsGenerated] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedDeviceObj = DEVICES.find((d) => d.id === selectedDevice) || DEVICES[0];
  const selectedPlayerObj = PLAYERS.find((p) => p.id === selectedPlayer) || PLAYERS[0];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerated(true);

    // Build prefilled WhatsApp message
    const nameStr = userName.trim() ? `Hello, my name is ${userName.trim()}.` : 'Hello!';
    const message = encodeURIComponent(
      `${nameStr} I would like to request an instant 24-Hour Free Trial for iptvltd IPTV.\n\n` +
      `📱 Device: ${selectedDeviceObj.name}\n` +
      `📺 Preferred Player: ${selectedPlayerObj.name}\n` +
      `🎯 Content Focus: ${CONTENT_PREFERENCES.find((p) => p.id === selectedPref)?.label}\n` +
      (userContact.trim() ? `📧 Contact / WhatsApp: ${userContact.trim()}\n` : '') +
      `\nPlease send my Xtream Codes test credentials. Thank you!`
    );

    const waLink = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
    window.open(waLink, '_blank');
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#ededed] text-slate-900">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(16,185,129,0.18),transparent_70%)]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Free Trial' }]} />

        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto mt-6 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-5 shadow-lg shadow-emerald-500/10">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>100% Free • No Credit Card Required • Instant Activation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
            Get Your 24-Hour{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Free IPTV Trial
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-8">
            Experience 25,000+ live 4K channels, NFL Sunday Ticket, Premier League, PPV, and 120,000+ VOD movies on your Firestick, Smart TV, or phone with zero lag and zero risk.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-emerald-400 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Fast Access</span>
              </div>
              <p className="text-base font-extrabold text-slate-900">Under 2 Mins</p>
              <p className="text-[11px] text-slate-600">WhatsApp / Email</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-teal-400 mb-1">
                <Tv className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Live Channels</span>
              </div>
              <p className="text-base font-extrabold text-slate-900">25,000+ Streams</p>
              <p className="text-[11px] text-slate-600">USA, UK, CA, World</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sky-400 mb-1">
                <Activity className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Quality</span>
              </div>
              <p className="text-base font-extrabold text-slate-900">4K UHD @ 60FPS</p>
              <p className="text-[11px] text-slate-600">Anti-Freeze CDN</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Risk-Free</span>
              </div>
              <p className="text-base font-extrabold text-slate-900">$0.00 Total</p>
              <p className="text-[11px] text-slate-600">No Credit Card</p>
            </div>
          </div>
        </div>

        {/* INTERACTIVE TRIAL LINE GENERATOR */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xl shadow-slate-900/10 relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-emerald-500/30">
              1
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Customize Your Instant 24-Hour Test Line
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select your device and player so our engineers provision the optimal M3U & Xtream Codes line for your setup.
              </p>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-8">
            {/* Step 1: Device Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                Step 1: Choose Your Primary Streaming Device
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DEVICES.map((dev) => {
                  const isSelected = selectedDevice === dev.id;
                  return (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => setSelectedDevice(dev.id)}
                      className={`group relative p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${isSelected
                          ? 'bg-[#6e3da291] border-[#6a3ba2] shadow-lg shadow-[#6a3ba2]/20 text-white'
                          : 'bg-white border-slate-200 hover:bg-[#6e3da291] hover:border-[#6a3ba2] text-slate-800 hover:text-white'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        {dev.iconSrc ? (
                          <div className="w-8 h-8 rounded-lg bg-white p-1 relative flex items-center justify-center shadow-xs">
                            <Image
                              src={dev.iconSrc}
                              alt={`iptvltd IPTV on ${dev.name}`}
                              width={24}
                              height={24}
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <Tv className="w-6 h-6 text-slate-900" />
                        )}
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isSelected
                              ? 'bg-[#6a3ba2] text-white font-extrabold'
                              : 'bg-[#ededed] text-slate-700 group-hover:bg-[#6a3ba2] group-hover:text-white'
                            }`}
                        >
                          {dev.badge}
                        </span>
                      </div>
                      <div>
                        <p className={`text-xs sm:text-sm font-bold leading-tight ${isSelected ? 'text-white' : 'text-slate-900 group-hover:text-white'}`}>
                          {dev.name}
                        </p>
                        <p className={`text-[10px] mt-0.5 truncate ${isSelected ? 'text-white/90' : 'text-slate-600 group-hover:text-white/90'}`}>
                          {dev.appRecommended}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Preferred Player */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                Step 2: Choose Your IPTV Player App
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {PLAYERS.map((player) => {
                  const isSelected = selectedPlayer === player.id;
                  return (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => setSelectedPlayer(player.id)}
                      className={`group p-3 rounded-xl border text-center transition-all cursor-pointer ${isSelected
                          ? 'bg-[#6e3da291] border-[#6a3ba2] text-white font-bold shadow-md'
                          : 'bg-white border-slate-200 hover:bg-[#6e3da291] hover:border-[#6a3ba2] text-slate-800 hover:text-white'
                        }`}
                    >
                      <p className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-900 group-hover:text-white'}`}>{player.name}</p>
                      <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-white/90' : 'text-[#6a3ba2] group-hover:text-white/90'}`}>{player.badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Content Interest */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                Step 3: What Do You Plan to Watch First?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {CONTENT_PREFERENCES.map((pref) => {
                  const isSelected = selectedPref === pref.id;
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      onClick={() => setSelectedPref(pref.id)}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${isSelected
                          ? 'bg-[#6e3da291] border-[#6a3ba2] text-white shadow-md'
                          : 'bg-white border-slate-200 hover:bg-[#6e3da291] hover:border-[#6a3ba2] text-slate-800 hover:text-white'
                        }`}
                    >
                      {pref.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Contact details (Optional Name & WhatsApp / Email) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  Your WhatsApp or Email (Optional)
                </label>
                <input
                  type="text"
                  placeholder="+1 (xxx) xxx-xxxx or you@email.com"
                  value={userContact}
                  onChange={(e) => setUserContact(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-base sm:text-lg flex items-center justify-center gap-3 shadow-xl shadow-emerald-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <Zap className="w-5 h-5 fill-white" />
                <span>Request 24-Hour Free Trial via WhatsApp (Instant Delivery)</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-center text-xs text-slate-600 mt-3">
                🔒 No credit card required • Instant 2-5 minute WhatsApp delivery to{' '}
                <span className="text-slate-900 font-bold">{SITE_CONFIG.phone}</span>
              </p>
            </div>
          </form>

          {/* On-screen Preview Card (Shown after request or always visible as demo) */}
          <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-slate-100 border border-emerald-500/30">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                  Xtream Codes Test Line Preview
                </span>
              </div>
              <span className="text-[11px] text-slate-600">
                Optimized for: <strong className="text-slate-900">{selectedDeviceObj.name}</strong> •{' '}
                <strong className="text-emerald-400">{selectedPlayerObj.name}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-600 uppercase block">Server URL</span>
                  <span className="text-slate-900 font-mono font-bold">http://line.iptvltd.com:8080</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard('http://line.iptvltd.com:8080', 'server')}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-100 text-slate-900"
                  title="Copy Server URL"
                >
                  {copiedField === 'server' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-600" />
                  )}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-600 uppercase block">Demo Username</span>
                  <span className="text-slate-900 font-mono font-bold">iptvltd_trial24</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard('iptvltd_trial24', 'user')}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-100 text-slate-900"
                  title="Copy Demo Username"
                >
                  {copiedField === 'user' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-600" />
                  )}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-600 uppercase block">Password</span>
                  <span className="text-emerald-400 font-mono font-bold">●●●●●●●● (Sent via WhatsApp)</span>
                </div>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=Hi%2C%20please%20send%20my%20password%20for%20the%2024h%20free%20trial`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 font-bold text-[11px]"
                >
                  Unlock
                </a>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Need setup instructions for {selectedDeviceObj.name}?</span>
              </div>
              <Link
                href="/installation-guides"
                className="text-emerald-400 hover:text-[#5b318d] font-bold flex items-center gap-1"
              >
                <span>View 3-Minute Setup Tutorials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* COMPARISON MATRIX */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Honest Comparison
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">
              Why iptvltd Beats Free Internet Playlists & Cable
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl mx-auto">
              See how our dedicated USA-hosted server infrastructure compares to buffering public M3U lists and overpriced cable contracts.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-slate-50">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 sm:p-5 font-bold text-slate-900">Feature</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-600">Free Web Playlists</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-600">Traditional Cable</th>
                  <th className="p-4 sm:p-5 font-black text-emerald-400 bg-emerald-500/10">
                    iptvltd 24H Trial
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">{row.feature}</td>
                    <td className="p-4 sm:p-5 text-slate-600">{row.freePublic}</td>
                    <td className="p-4 sm:p-5 text-slate-600">{row.cable}</td>
                    <td className="p-4 sm:p-5 font-bold text-slate-900 bg-emerald-500/5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <span>{row.iptvltd}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3-STEP SETUP INSTRUCTIONS */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Quick Setup
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">
              How to Activate Your Trial in 3 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-black text-lg flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Request Trial Line</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Click the WhatsApp trial button above. Our automated desk instantly assigns your unique username, password, and M3U link.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 font-black text-lg flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Install Your App</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Download iptvltd IPTV Player, IPTV Smarters Pro, or IBO Player on your Firestick, Smart TV, or Apple TV.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 font-black text-lg flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Login & Stream</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter your Xtream Codes API details. Channels and 4K VOD movies load within seconds. Enjoy uninterrupted streaming!
              </p>
            </div>
          </div>
        </div>

        {/* VERIFIED CUSTOMER REVIEWS */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Verified Feedback
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">
              What Streamers Say After Their 24-Hour Trial
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic mb-4">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{rev.name}</p>
                    <p className="text-[11px] text-slate-600">{rev.location}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] text-emerald-400 border border-emerald-500/20">
                    {rev.device}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ ACCORDION */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Questions & Answers
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM FINAL CTA */}
        <div className="max-w-4xl mx-auto text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#f6f1fc] via-white to-[#f6f1fc] border border-[#6a3ba2]/30 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 mb-4">
              Ready to Test 25,000+ Live Channels for Free?
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8">
              No credit card. No contracts. Just pure 4K streaming quality with 99.9% uptime.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20get%20my%2024-Hour%20Free%20IPTV%20Trial%20now`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 transition-all"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Claim Free 24H Trial on WhatsApp</span>
              </a>
              <Link
                href="/channels"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-base transition-colors"
              >
                Browse Channel Lineup (25k+)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

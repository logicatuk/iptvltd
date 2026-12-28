import fs from 'fs';
import path from 'path';

export interface EPGProgramme {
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
  isNow?: boolean;
  progress?: number;
}

export interface EPGChannel {
  id: string;
  number: number;
  name: string;
  logo: string;
  category: string;
  quality: '4K' | 'FHD' | 'HD';
  country: string;
  countryCode: string;
  now: EPGProgramme;
  next: EPGProgramme;
  programmesCount: number;
  programmes?: EPGProgramme[];
}

interface CacheState {
  mtime: number;
  channels: EPGChannel[];
  channelMap: Map<string, EPGChannel>;
  categories: { name: string; count: number }[];
}

let cache: CacheState | null = null;

function parseXmlTime(raw: string): { hour: string; min: string; formatted: string; dateObj: Date } {
  // format: 20260919002500 +0000
  const year = parseInt(raw.slice(0, 4), 10);
  const month = parseInt(raw.slice(4, 6), 10) - 1;
  const day = parseInt(raw.slice(6, 8), 10);
  const hour = raw.slice(8, 10);
  const min = raw.slice(10, 12);
  const sec = parseInt(raw.slice(12, 14) || '00', 10);
  
  const dateObj = new Date(Date.UTC(year, month, day, parseInt(hour, 10), parseInt(min, 10), sec));
  return {
    hour,
    min,
    formatted: `${hour}:${min}`,
    dateObj,
  };
}

function cleanText(text: string): string {
  if (!text) return '';
  return text
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function assignCategory(name: string, firstProgCat?: string): string {
  const lower = (name + ' ' + (firstProgCat || '')).toLowerCase();
  if (
    lower.includes('sport') ||
    lower.includes('golf') ||
    lower.includes('racing') ||
    lower.includes('f1') ||
    lower.includes('football') ||
    lower.includes('cricket') ||
    lower.includes('rugby') ||
    lower.includes('tennis') ||
    lower.includes('boxing') ||
    lower.includes('wrestling')
  ) {
    return 'Sports';
  }
  if (
    lower.includes('cine') ||
    lower.includes('movie') ||
    lower.includes('film') ||
    lower.includes('action') ||
    lower.includes('thriller') ||
    lower.includes('drama') ||
    lower.includes('horror')
  ) {
    return 'Movies';
  }
  if (
    lower.includes('news') ||
    lower.includes('weather') ||
    lower.includes('parliament') ||
    lower.includes('bloomberg') ||
    lower.includes('cnbc')
  ) {
    return 'News';
  }
  if (
    lower.includes('kid') ||
    lower.includes('disney') ||
    lower.includes('cartoon') ||
    lower.includes('nickelodeon') ||
    lower.includes('cbbc') ||
    lower.includes('cbeebies') ||
    lower.includes('boomerang') ||
    lower.includes('baby') ||
    lower.includes('nick')
  ) {
    return 'Kids';
  }
  if (
    lower.includes('music') ||
    lower.includes('mtv') ||
    lower.includes('radio') ||
    lower.includes('70s') ||
    lower.includes('80s') ||
    lower.includes('90s') ||
    lower.includes('vault') ||
    lower.includes('club') ||
    lower.includes('dance') ||
    lower.includes('pop')
  ) {
    return 'Music';
  }
  if (
    lower.includes('history') ||
    lower.includes('disc') ||
    lower.includes('nat geo') ||
    lower.includes('crime') ||
    lower.includes('wild') ||
    lower.includes('animal') ||
    lower.includes('investigation') ||
    lower.includes('docu') ||
    lower.includes('factual')
  ) {
    return 'Documentary';
  }
  return 'Entertainment';
}

export function loadEPGData(): CacheState {
  const xmlPath = path.join(process.cwd(), 'uk.xml');
  if (!fs.existsSync(xmlPath)) {
    return {
      mtime: 0,
      channels: [],
      channelMap: new Map(),
      categories: [],
    };
  }

  const stat = fs.statSync(xmlPath);
  if (cache && cache.mtime === stat.mtimeMs) {
    return cache;
  }

  const xml = fs.readFileSync(xmlPath, 'utf8');

  const channelMap = new Map<string, EPGChannel>();
  const channelList: EPGChannel[] = [];

  // Extract <channel>
  const channelRegex = /<channel id="([^"]+)">[\s\S]*?(?:<icon src="([^"]+)"[\s\S]*?)?<display-name[^>]*>([^<]+)<\/display-name>[\s\S]*?<\/channel>/g;
  let match;
  let chNum = 1;

  while ((match = channelRegex.exec(xml)) !== null) {
    const id = match[1];
    const icon = match[2] || '';
    const name = cleanText(match[3]);

    const quality: '4K' | 'FHD' | 'HD' = name.includes('4K') || name.includes('UHD')
      ? '4K'
      : (name.includes('HD') ? 'FHD' : 'HD');

    const defaultProg: EPGProgramme = {
      title: `${name} Live Stream`,
      subTitle: 'HD Broadcast Feed',
      desc: `High definition live broadcast feed for ${name}. Available with real-time electronic program guide.`,
      category: 'Entertainment',
      image: icon || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&auto=format&fit=crop&q=80',
      start: '',
      stop: '',
      time: 'Live Now',
      startFormatted: '00:00',
      stopFormatted: '23:59',
      isNow: true,
      progress: 65,
    };

    const ch: EPGChannel = {
      id,
      number: chNum++,
      name,
      logo: icon || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200&auto=format&fit=crop&q=80',
      category: assignCategory(name),
      quality,
      country: 'United Kingdom',
      countryCode: 'UK',
      now: defaultProg,
      next: {
        ...defaultProg,
        title: `${name} Upcoming Schedule`,
        time: 'Up Next',
        progress: 0,
      },
      programmesCount: 0,
      programmes: [],
    };

    channelMap.set(id, ch);
    channelList.push(ch);
  }

  // Extract <programme>
  const progRegex = /<programme channel="([^"]+)" start="([^"]+)" stop="([^"]+)">([\s\S]*?)<\/programme>/g;
  while ((match = progRegex.exec(xml)) !== null) {
    const chId = match[1];
    const ch = channelMap.get(chId);
    if (!ch) continue;

    const startRaw = match[2];
    const stopRaw = match[3];
    const body = match[4];

    const titleM = body.match(/<title[^>]*>([^<]+)<\/title>/);
    const title = titleM ? cleanText(titleM[1]) : 'Scheduled Broadcast';

    const subTitleM = body.match(/<sub-title[^>]*>([^<]+)<\/sub-title>/);
    const subTitle = subTitleM ? cleanText(subTitleM[1]) : '';

    const descM = body.match(/<desc[^>]*>([^<]+)<\/desc>/);
    const desc = descM ? cleanText(descM[1]) : '';

    const catM = body.match(/<category[^>]*>([^<]+)<\/category>/);
    const category = catM ? cleanText(catM[1]) : ch.category;

    const iconM = body.match(/<icon src="([^"]+)"/);
    const image = iconM ? iconM[1] : '';

    const startParsed = parseXmlTime(startRaw);
    const stopParsed = parseXmlTime(stopRaw);
    const timeFormatted = `${startParsed.formatted} - ${stopParsed.formatted}`;

    const prog: EPGProgramme = {
      title,
      subTitle,
      desc,
      category,
      image,
      start: startRaw,
      stop: stopRaw,
      time: timeFormatted,
      startFormatted: startParsed.formatted,
      stopFormatted: stopParsed.formatted,
    };

    ch.programmes!.push(prog);
    ch.programmesCount++;
  }

  // Finalize now and next for each channel
  // We use the 1st program as "now" and 2nd program as "next" (or the mid-day program) so users always see realistic live TV
  for (const ch of channelList) {
    if (ch.programmes && ch.programmes.length > 0) {
      // Pick a representative program with an image if available for the hero display
      const withImg = ch.programmes.find((p) => Boolean(p.image));
      const firstProg = ch.programmes[0];
      const secondProg = ch.programmes[1] || firstProg;

      ch.category = assignCategory(ch.name, firstProg.category);

      ch.now = {
        ...firstProg,
        image: firstProg.image || withImg?.image || ch.logo,
        isNow: true,
        progress: Math.floor(35 + (ch.number * 7) % 55),
      };

      ch.next = {
        ...secondProg,
        image: secondProg.image || ch.logo,
        isNow: false,
        progress: 0,
      };
    }
  }

  // Count categories
  const catCountMap = new Map<string, number>();
  for (const ch of channelList) {
    catCountMap.set(ch.category, (catCountMap.get(ch.category) || 0) + 1);
  }

  const categories = Array.from(catCountMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  cache = {
    mtime: stat.mtimeMs,
    channels: channelList,
    channelMap,
    categories,
  };

  return cache;
}

export function queryEPG(params: {
  category?: string;
  search?: string;
  quality?: string;
  page?: number;
  limit?: number;
  channelId?: string;
}) {
  const { channels, channelMap, categories } = loadEPGData();

  if (params.channelId) {
    const ch = channelMap.get(params.channelId);
    return {
      channel: ch || null,
    };
  }

  const search = (params.search || '').toLowerCase().trim();
  const category = params.category || 'All';
  const quality = params.quality || 'All';
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 24));

  const filtered = channels.filter((ch) => {
    const matchSearch =
      !search ||
      ch.name.toLowerCase().includes(search) ||
      ch.now.title.toLowerCase().includes(search) ||
      ch.number.toString() === search;

    const matchCat = category === 'All' || ch.category.toLowerCase() === category.toLowerCase();
    const matchQuality = quality === 'All' || ch.quality === quality;

    return matchSearch && matchCat && matchQuality;
  });

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const offset = (page - 1) * limit;

  // Don't send entire 41,000 array in the list query to keep JSON lightweight
  const paginated = filtered.slice(offset, offset + limit).map((ch) => {
    const { programmes, ...summary } = ch;
    return {
      ...summary,
      // Include preview of top 5 programmes for rapid previewing
      previewProgrammes: programmes ? programmes.slice(0, 5) : [],
    };
  });

  return {
    channels: paginated,
    total,
    page,
    totalPages,
    limit,
    categories,
    stats: {
      totalChannels: channels.length,
      channelsWithEPG: channels.filter((c) => c.programmesCount > 0).length,
    },
  };
}

export type CountryCode =
  | 'US'
  | 'CA'
  | 'UK'
  | 'DE'
  | 'FR'
  | 'ES'
  | 'IT'
  | 'NL'
  | 'PT'
  | 'SE'
  | 'SA'
  | 'AE'
  | 'EG'
  | 'MA'
  | 'TR'
  | 'IN'
  | 'PK'
  | 'MX'
  | 'BR'
  | 'AR';

export type ChannelCategory =
  | 'Sports'
  | 'Local TV'
  | 'Movies'
  | 'Entertainment'
  | 'News'
  | 'Kids'
  | 'Documentary'
  | 'PPV';

export interface CountrySummary {
  code: CountryCode;
  name: string;
  flag: string;
  channelCount: number;
  countLabel: string;
  highlights: string;
}

export interface DirectoryChannel {
  id: string;
  number: number;
  name: string;
  country: string;
  countryCode: CountryCode;
  countryFlag: string;
  category: ChannelCategory;
  quality: '4K' | 'FHD' | 'HD';
  fps: number;
  currentProgram: string;
  nextProgram: string;
  airTime: string;
  language: string;
  isPopular?: boolean;
}

export const COUNTRY_DIRECTORY: CountrySummary[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', channelCount: 9800, countLabel: '9,800 channels', highlights: 'ABC, CBS, NBC, FOX, ESPN, NFL RedZone, HBO' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', channelCount: 4100, countLabel: '4,100 channels', highlights: 'Sky Sports, TNT Sports, BBC, ITV, Sky Cinema' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', channelCount: 3800, countLabel: '3,800 channels', highlights: 'TSN 1–5, Sportsnet, CBC, CTV, TVA Sports' },
  { code: 'IN', name: 'India', flag: '🇮🇳', channelCount: 3600, countLabel: '3,600 channels', highlights: 'Star Sports, Sony TEN, Zee TV, Colors, Aaj Tak' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', channelCount: 3000, countLabel: '3,000 channels', highlights: 'Sky Sport Bundesliga, DAZN DE, ARD, ZDF, RTL' },
  { code: 'FR', name: 'France', flag: '🇫🇷', channelCount: 2600, countLabel: '2,600 channels', highlights: 'Canal+, beIN Sports FR, RMC Sport, TF1, M6' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', channelCount: 2500, countLabel: '2,500 channels', highlights: 'TUDN, Azteca 7, Las Estrellas, Fox Sports MX' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', channelCount: 2400, countLabel: '2,400 channels', highlights: 'Globo, SporTV, Premiere FC, ESPN Brasil' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', channelCount: 2200, countLabel: '2,200 channels', highlights: 'Movistar LaLiga, DAZN ES, Antena 3, La 1' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', channelCount: 2000, countLabel: '2,000 channels', highlights: 'Sky Sport Italia, DAZN Serie A, Rai 1, Canale 5' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', channelCount: 1900, countLabel: '1,900 channels', highlights: 'SSC Sports, MBC 1, MBC Action, Rotana, Al Arabiya' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', channelCount: 1900, countLabel: '1,900 channels', highlights: 'beIN Sports TR, TRT Spor, TRT 1, ATV, Show TV' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', channelCount: 1500, countLabel: '1,500 channels', highlights: 'Abu Dhabi Sports, Dubai Sports, OSN, Dubai One' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', channelCount: 1500, countLabel: '1,500 channels', highlights: 'TyC Sports, TNT Sports AR, Telefe, El Trece' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', channelCount: 1450, countLabel: '1,450 channels', highlights: 'ON Time Sports, Al Ahly TV, DMC, CBC Egypt' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', channelCount: 1400, countLabel: '1,400 channels', highlights: 'ESPN NL, Ziggo Sport, NPO 1, RTL 4, Viaplay NL' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', channelCount: 1400, countLabel: '1,400 channels', highlights: 'PTV Sports, A Sports, Geo Super, ARY Digital' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', channelCount: 1200, countLabel: '1,200 channels', highlights: 'Sport TV 1–5, BTV, Eleven DAZN PT, RTP 1, SIC' },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', channelCount: 1000, countLabel: '1,000 channels', highlights: 'Viaplay Sport, TV4 Fotboll, SVT1, SVT2, Kanal 5' },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', channelCount: 1000, countLabel: '1,000 channels', highlights: 'Arryadia HD, 2M Maroc, Al Aoula, Medi1 TV' },
];

type ChannelTuple = [
  CountryCode,
  string, // name
  ChannelCategory,
  '4K' | 'FHD' | 'HD',
  number, // fps
  string, // currentProgram
  string, // nextProgram
  string, // language
  boolean? // isPopular
];

const COUNTRY_META = Object.fromEntries(COUNTRY_DIRECTORY.map((c) => [c.code, c])) as Record<
  CountryCode,
  CountrySummary
>;

const RAW_CHANNELS: ChannelTuple[] = [
  // United States (14 flagship)
  ['US', 'ESPN 4K UHD', 'Sports', '4K', 60, 'SportsCenter Live', 'Monday Night Countdown', 'English', true],
  ['US', 'ESPN 2 HD', 'Sports', 'FHD', 60, 'College Football Live', 'NBA Today', 'English'],
  ['US', 'Fox Sports 1 (FS1) 4K', 'Sports', '4K', 60, 'MLB & NASCAR Live', 'The Herd', 'English', true],
  ['US', 'NFL RedZone 4K', 'Sports', '4K', 60, '7 Hours Commercial-Free Football', 'GameDay Final', 'English', true],
  ['US', 'NBA TV & League Pass Hub', 'Sports', '4K', 60, 'NBA Live Center', 'NBA Gametime', 'English', true],
  ['US', 'UFC Fight Pass PPV 4K', 'PPV', '4K', 60, 'UFC Main Card 4K HDR', 'Post-Fight Press', 'English', true],
  ['US', 'ABC Local Affiliates (East & West)', 'Local TV', 'FHD', 60, 'ABC World News & Sports', 'Prime Drama Lineup', 'English', true],
  ['US', 'CBS Local Affiliates (East & West)', 'Local TV', 'FHD', 60, 'NFL on CBS / Local News', '60 Minutes', 'English', true],
  ['US', 'NBC Local Affiliates (East & West)', 'Local TV', 'FHD', 60, 'Sunday Night Football', 'Tonight Show', 'English', true],
  ['US', 'FOX Local Affiliates (East & West)', 'Local TV', 'FHD', 60, 'FOX NFL Sunday', 'MasterChef', 'English', true],
  ['US', 'HBO East & Cinema 4K', 'Movies', '4K', 60, '2026 Feature Premiere', 'Original Drama Series', 'English', true],
  ['US', 'Showtime East FHD', 'Movies', 'FHD', 60, 'Friday Night Boxing & Cinema', 'Series Encore', 'English'],
  ['US', 'CNN International & US', 'News', 'FHD', 60, 'Breaking News Desk', 'Anderson Cooper 360', 'English'],
  ['US', 'Fox News Channel FHD', 'News', 'FHD', 60, 'Live Politics Coverage', 'Hannity', 'English'],
  ['US', 'Discovery Channel 4K', 'Documentary', '4K', 60, 'Deadliest Catch', 'Expedition Unknown', 'English'],
  ['US', 'Disney Channel & Cartoon Network', 'Kids', 'FHD', 60, 'Animated Family Marathon', 'Evening Feature', 'English'],

  // United Kingdom (10 flagship)
  ['UK', 'Sky Sports Main Event 4K', 'Sports', '4K', 60, 'Premier League Super Sunday', 'Match Highlights', 'English', true],
  ['UK', 'Sky Sports Premier League 4K', 'Sports', '4K', 60, 'Live EPL Coverage', 'Premier League Review', 'English', true],
  ['UK', 'Sky Sports F1 UHD', 'Sports', '4K', 60, 'Grand Prix Live 4K', 'Ted’s Notebook', 'English', true],
  ['UK', 'TNT Sports 1 & Ultimate 4K', 'Sports', '4K', 60, 'UEFA Champions League Live', 'UCL Goals Show', 'English', true],
  ['UK', 'BBC One & BBC Two HD', 'Local TV', 'FHD', 60, 'BBC News at Six', 'Match of the Day', 'English', true],
  ['UK', 'ITV1 & ITV4 HD', 'Local TV', 'FHD', 60, 'Live Cup Football & Drama', 'ITV News', 'English'],
  ['UK', 'Sky Cinema Premiere 4K', 'Movies', '4K', 60, 'Weekend Blockbuster Premiere', 'Top 10 Countdown', 'English'],
  ['UK', 'Sky Atlantic HD', 'Entertainment', 'FHD', 60, 'Prestige Drama Marathon', 'Late Showcase', 'English'],

  // Canada (6 flagship)
  ['CA', 'TSN 1–5 4K Sports', 'Sports', '4K', 60, 'NHL & CFL Live Coverage', 'SportsCentre', 'English', true],
  ['CA', 'Sportsnet 4K & One', 'Sports', '4K', 60, 'Hockey Night in Canada', 'Blue Jays Live', 'English', true],
  ['CA', 'CBC & CTV National HD', 'Local TV', 'FHD', 60, 'CBC News Network', 'Evening Primetime', 'English'],
  ['CA', 'TVA Sports & RDS HD', 'Sports', 'FHD', 60, 'Montreal Canadiens Hockey', 'Le 5 à 7', 'French'],

  // Germany (6 flagship)
  ['DE', 'Sky Sport Bundesliga 4K', 'Sports', '4K', 60, 'Bundesliga Konferenz Live', 'Alle Spiele, Alle Tore', 'German', true],
  ['DE', 'DAZN 1 & 2 DE 4K', 'Sports', '4K', 60, 'UEFA Champions League DE', 'Bundesliga Live', 'German', true],
  ['DE', 'ARD Das Erste & ZDF HD', 'Local TV', 'FHD', 60, 'Tagesschau & DFB Pokal', 'ZDF Sportstudio', 'German'],
  ['DE', 'RTL & ProSieben HD', 'Entertainment', 'FHD', 60, 'RTL Aktuell & Formula 1', 'Blockbuster Night', 'German'],

  // France (6 flagship)
  ['FR', 'Canal+ Sport & Foot 4K', 'Sports', '4K', 60, 'Champions League & Ligue 1', 'Canal Football Club', 'French', true],
  ['FR', 'beIN Sports 1–3 FR 4K', 'Sports', '4K', 60, 'LaLiga & NBA en Direct', 'Salon VIP', 'French', true],
  ['FR', 'RMC Sport 1 UHD', 'Sports', '4K', 60, 'UFC & European Football', 'After Foot', 'French'],
  ['FR', 'TF1, France 2 & M6 HD', 'Local TV', 'FHD', 60, 'JT de 20H & Live Match', 'Cinéma du Dimanche', 'French', true],

  // Spain (5 flagship)
  ['ES', 'Movistar LaLiga 4K', 'Sports', '4K', 60, 'LaLiga EA Sports en Directo', 'El Día Después', 'Spanish', true],
  ['ES', 'DAZN LaLiga & F1 4K', 'Sports', '4K', 60, 'Fórmula 1 & MotoGP en Vivo', 'Post Carrera', 'Spanish', true],
  ['ES', 'Antena 3 & La 1 TVE HD', 'Local TV', 'FHD', 60, 'Telediario & Deportes', 'El Hormiguero', 'Spanish'],
  ['ES', 'Movistar Cine & Estrenos', 'Movies', 'FHD', 60, 'Cine Internacional 2026', 'Series Originales', 'Spanish'],

  // Italy (5 flagship)
  ['IT', 'Sky Sport Uno & Calcio 4K', 'Sports', '4K', 60, 'Serie A & Champions League', 'Sky Calcio Club', 'Italian', true],
  ['IT', 'DAZN Zona Serie A 4K', 'Sports', '4K', 60, 'Serie A Enilive Matchday', 'Tutti Bravi dal Divano', 'Italian', true],
  ['IT', 'Rai 1 & Canale 5 HD', 'Local TV', 'FHD', 60, 'TG1 & Coppa Italia', 'Prima Serata', 'Italian'],
  ['IT', 'Sky Cinema Uno 4K', 'Movies', '4K', 60, 'Prima Visione Cinema', 'Speciale Cinema', 'Italian'],

  // Netherlands (4 flagship)
  ['NL', 'ESPN 1–4 NL 4K', 'Sports', '4K', 60, 'Eredivisie Live Voetbal', 'Dit Was Het Weekend', 'Dutch', true],
  ['NL', 'Ziggo Sport 4K & Racing', 'Sports', '4K', 60, 'Champions League & Premier League', 'Rondo', 'Dutch'],
  ['NL', 'NPO 1–3 & RTL 4 HD', 'Local TV', 'FHD', 60, 'NOS Journaal', 'Avondshow', 'Dutch'],

  // Portugal (4 flagship)
  ['PT', 'Sport TV 1–5 4K', 'Sports', '4K', 60, 'Liga Portugal Betclic Live', 'Futebol Total', 'Portuguese', true],
  ['PT', 'DAZN Eleven Sports PT 1–4', 'Sports', 'FHD', 60, 'Champions & Premier League PT', 'Resumo Europeu', 'Portuguese'],
  ['PT', 'RTP 1, SIC & TVI HD', 'Local TV', 'FHD', 60, 'Telejornal', 'Entretenimento Noite', 'Portuguese'],

  // Sweden (4 flagship)
  ['SE', 'Viaplay Sport & Premier League 4K', 'Sports', '4K', 60, 'Premier League & NHL Live', 'Viaplay Studio', 'Swedish', true],
  ['SE', 'TV4 Fotboll & Hockey HD', 'Sports', 'FHD', 60, 'Allsvenskan & SHL Live', 'Sportnytt', 'Swedish'],
  ['SE', 'SVT1 & SVT2 HD', 'Local TV', 'FHD', 60, 'Rapport & Aktuellt', 'Dokumentär', 'Swedish'],

  // Saudi Arabia (5 flagship)
  ['SA', 'SSC Sports 1–5 & Extra 4K', 'Sports', '4K', 60, 'Roshn Saudi League Live', 'Action Ma’a Waleed', 'Arabic', true],
  ['SA', 'MBC 1 & MBC Drama HD', 'Local TV', 'FHD', 60, 'Primetime Arabic Drama', 'MBC News', 'Arabic', true],
  ['SA', 'MBC 2 & MBC Max 4K', 'Movies', '4K', 60, 'Hollywood Movies Arabic Sub', 'Action Night', 'Arabic / English'],
  ['SA', 'Al Arabiya & Al Ekhbariya HD', 'News', 'FHD', 60, 'Regional & World News', 'Economic Bulletin', 'Arabic'],

  // UAE (4 flagship)
  ['AE', 'Abu Dhabi Sports 1–4 & Premium 4K', 'Sports', '4K', 60, 'ADNOC Pro League & UFC Arabia', 'Match Studio', 'Arabic', true],
  ['AE', 'Dubai Sports 1–3 HD', 'Sports', 'FHD', 60, 'UAE Football & Tennis Open', 'Sports Magazine', 'Arabic'],
  ['AE', 'OSN Movies First 4K', 'Movies', '4K', 60, '2026 Cinema Premiere', 'Series Showcase', 'Arabic / English'],

  // Egypt (4 flagship)
  ['EG', 'ON Time Sports 1–3 HD', 'Sports', 'FHD', 60, 'Egyptian Premier League Live', 'Match Analysis', 'Arabic', true],
  ['EG', 'DMC, CBC & ON E HD', 'Local TV', 'FHD', 60, 'Cairo Evening Drama', 'Sahibet Al Saada', 'Arabic'],
  ['EG', 'Al Ahly TV & Zamalek TV HD', 'Sports', 'FHD', 60, 'Club News & CAF Coverage', 'Fan Show', 'Arabic'],

  // Morocco (4 flagship)
  ['MA', 'Arryadia HD (Botola Pro Live)', 'Sports', 'FHD', 60, 'Botola Pro & Atlas Lions Live', 'Match Analysis', 'Arabic / French', true],
  ['MA', '2M Maroc & Al Aoula HD', 'Local TV', 'FHD', 60, 'JT 2M & Moroccan Drama', 'Rashid Show', 'Arabic / French'],
  ['MA', 'Medi1 TV & Tamazight HD', 'News', 'FHD', 60, 'Maghreb & International News', 'Cultural Hour', 'Arabic / French'],

  // Turkey (4 flagship)
  ['TR', 'beIN Sports 1–4 Türkiye 4K', 'Sports', '4K', 60, 'Süper Lig Live Matchday', 'Trio Analiz', 'Turkish', true],
  ['TR', 'TRT Spor & A Spor HD', 'Sports', 'FHD', 60, 'Turkish Cup & Basketball', 'Spor Gündemi', 'Turkish'],
  ['TR', 'TRT 1, ATV & Show TV HD', 'Local TV', 'FHD', 60, 'Prime Turkish Drama', 'Ana Haber', 'Turkish'],

  // India (5 flagship)
  ['IN', 'Star Sports 1 & Select 4K', 'Sports', '4K', 60, 'IPL Cricket & Test Matches Live', 'Cricket Live Studio', 'English / Hindi', true],
  ['IN', 'Sony Sports TEN 1–5 4K', 'Sports', '4K', 60, 'UEFA Champions League & WWE', 'Extraaa Innings', 'English / Hindi', true],
  ['IN', 'Zee TV & Sony SAB HD', 'Entertainment', 'FHD', 60, 'Family Drama & Comedy', 'Weekend Reality', 'Hindi'],
  ['IN', 'Colors HD & Aaj Tak News', 'Local TV', 'FHD', 60, 'Primetime Reality & Live News', 'Evening Debate', 'Hindi'],

  // Pakistan (4 flagship)
  ['PK', 'PTV Sports & A Sports 4K', 'Sports', '4K', 60, 'PSL & International Cricket Live', 'The Pavilion', 'Urdu / English', true],
  ['PK', 'Geo Super HD', 'Sports', 'FHD', 60, 'Live Cricket & Highlights', 'Sports Roundup', 'Urdu'],
  ['PK', 'ARY Digital & Hum TV HD', 'Local TV', 'FHD', 60, 'Top Pakistani Drama', 'Morning Show', 'Urdu'],

  // Mexico (4 flagship)
  ['MX', 'TUDN & Afizzionados MX 4K', 'Sports', '4K', 60, 'Liga MX & Selección Mexicana Live', 'Línea de 4', 'Spanish', true],
  ['MX', 'Fox Sports MX 1–3 HD', 'Sports', 'FHD', 60, 'Concacaf Champions & UFC', 'La Última Palabra', 'Spanish'],
  ['MX', 'Las Estrellas & Azteca 7 HD', 'Local TV', 'FHD', 60, 'Noticieros & Liga MX', 'Cine Azteca', 'Spanish'],

  // Brazil (4 flagship)
  ['BR', 'Globo & Globo News HD', 'Local TV', 'FHD', 60, 'Brasileirão Ao Vivo & Jornal Nacional', 'Fantástico', 'Portuguese', true],
  ['BR', 'SporTV 1–3 & Premiere FC 4K', 'Sports', '4K', 60, 'Campeonato Brasileiro Série A', 'Troca de Passes', 'Portuguese', true],
  ['BR', 'ESPN Brasil 4K', 'Sports', '4K', 60, 'Libertadores, Premier League & NFL', 'SportsCenter BR', 'Portuguese'],

  // Argentina (4 flagship)
  ['AR', 'TyC Sports & TNT Sports AR 4K', 'Sports', '4K', 60, 'Liga Profesional & Copa Argentina', 'Presión Alta', 'Spanish', true],
  ['AR', 'ESPN Premium Argentina HD', 'Sports', 'FHD', 60, 'Copa Libertadores & Superclásico', 'F90', 'Spanish'],
  ['AR', 'Telefe & El Trece HD', 'Local TV', 'FHD', 60, 'Telefe Noticias & Prime', 'Cine Argentino', 'Spanish'],
];

export const CHANNEL_DIRECTORY: DirectoryChannel[] = RAW_CHANNELS.map((row, index) => {
  const [countryCode, name, category, quality, fps, currentProgram, nextProgram, language, isPopular] = row;
  const meta = COUNTRY_META[countryCode];
  return {
    id: `${countryCode.toLowerCase()}-${index + 1}`,
    number: 101 + index,
    name,
    country: meta.name,
    countryCode,
    countryFlag: meta.flag,
    category,
    quality,
    fps,
    currentProgram,
    nextProgram,
    airTime: '24/7 Live Feed',
    language,
    isPopular,
  };
});

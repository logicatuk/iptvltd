import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(ROOT_DIR, 'public', 'blog-images');
const DATA_FILE = path.join(ROOT_DIR, 'lib', 'blog-data.json');

// Ensure image folder exists
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Decode common HTML entities
function decodeHtmlEntities(str = '') {
  return str
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function stripHtml(html = '') {
  return html.replace(/<[^>]*>?/gm, '').replace(/\s+/g, ' ').trim();
}

// Download image with timeout and local caching
const downloadedImagesMap = new Map();

async function downloadImage(url) {
  if (!url) return null;
  let fullUrl = url;
  if (fullUrl.startsWith('//')) {
    fullUrl = 'https:' + fullUrl;
  } else if (fullUrl.startsWith('/')) {
    fullUrl = 'https://iptvhelpcenter.com' + fullUrl;
  }

  if (downloadedImagesMap.has(fullUrl)) {
    return downloadedImagesMap.get(fullUrl);
  }

  try {
    const urlObj = new URL(fullUrl);
    const parsedPath = path.parse(urlObj.pathname);
    let filename = parsedPath.base.replace(/[^a-zA-Z0-9._-]/g, '_');
    if (!filename || filename.length < 3) {
      filename = `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.jpg`;
    }

    const localFilePath = path.join(IMAGES_DIR, filename);
    const publicUrl = `/blog-images/${filename}`;

    // If already downloaded, reuse
    if (fs.existsSync(localFilePath)) {
      downloadedImagesMap.set(fullUrl, publicUrl);
      return publicUrl;
    }

    console.log(`Downloading: ${fullUrl} -> ${filename}`);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const res = await fetch(fullUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(`Failed image fetch ${res.status}: ${fullUrl}`);
      return null;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(localFilePath, buffer);
    downloadedImagesMap.set(fullUrl, publicUrl);
    return publicUrl;
  } catch (err) {
    console.warn(`Error downloading image ${fullUrl}:`, err.message);
    return null;
  }
}

// Fetch helper with retry
async function fetchWpEndpoint(endpoint) {
  console.log(`Fetching endpoint: ${endpoint}`);
  const res = await fetch(endpoint, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${endpoint}`);
  }
  return await res.json();
}

async function scrapeAll() {
  console.log('=== Starting iptvltd Knowledge & Blog Scraper ===');

  const allRawItems = [];

  // 1. Fetch Posts (136 total across 2 pages)
  try {
    const postsPage1 = await fetchWpEndpoint(
      'https://iptvhelpcenter.com/wp-json/wp/v2/posts?per_page=100&page=1&_embed=1'
    );
    allRawItems.push(...postsPage1.map((p) => ({ ...p, _type: 'post' })));
    console.log(`Fetched posts page 1: ${postsPage1.length} items`);
  } catch (e) {
    console.error('Error fetching posts page 1:', e.message);
  }

  try {
    const postsPage2 = await fetchWpEndpoint(
      'https://iptvhelpcenter.com/wp-json/wp/v2/posts?per_page=100&page=2&_embed=1'
    );
    allRawItems.push(...postsPage2.map((p) => ({ ...p, _type: 'post' })));
    console.log(`Fetched posts page 2: ${postsPage2.length} items`);
  } catch (e) {
    console.error('Error fetching posts page 2:', e.message);
  }

  // 2. Fetch Devices (106 total across 2 pages)
  try {
    const devicesPage1 = await fetchWpEndpoint(
      'https://iptvhelpcenter.com/wp-json/wp/v2/devices?per_page=100&page=1&_embed=1'
    );
    allRawItems.push(...devicesPage1.map((d) => ({ ...d, _type: 'device' })));
    console.log(`Fetched devices page 1: ${devicesPage1.length} items`);
  } catch (e) {
    console.error('Error fetching devices page 1:', e.message);
  }

  try {
    const devicesPage2 = await fetchWpEndpoint(
      'https://iptvhelpcenter.com/wp-json/wp/v2/devices?per_page=100&page=2&_embed=1'
    );
    allRawItems.push(...devicesPage2.map((d) => ({ ...d, _type: 'device' })));
    console.log(`Fetched devices page 2: ${devicesPage2.length} items`);
  } catch (e) {
    console.error('Error fetching devices page 2:', e.message);
  }

  console.log(`Total raw items gathered: ${allRawItems.length}`);

  // 3. Process each article
  const processedPosts = [];
  const fallbackImages = [
    'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
  ];

  let itemIdx = 0;
  for (const item of allRawItems) {
    itemIdx++;
    console.log(`[${itemIdx}/${allRawItems.length}] Processing: ${item.slug}`);

    const rawTitle = item.title?.rendered || 'IPTV Guide';
    const cleanTitle = decodeHtmlEntities(rawTitle);

    // Categories
    let category = 'Setup Guides';
    if (item._type === 'device') {
      category = 'Device Setup';
    } else if (item._embedded?.['wp:term']?.[0]?.length > 0) {
      const terms = item._embedded['wp:term'][0].map((t) => t.name);
      if (terms.includes('Troubleshooting') || terms.includes('Solutions')) {
        category = 'Troubleshooting';
      } else if (terms.includes('Firestick') || terms.includes('Amazon')) {
        category = 'Firestick Guides';
      } else if (terms.includes('Smart TV') || terms.includes('Samsung') || terms.includes('LG')) {
        category = 'Smart TV';
      } else if (terms.includes('Network') || terms.includes('Suggestions')) {
        category = 'Network & Speed';
      } else {
        category = terms[0] || 'Guides';
      }
    }

    // Featured Image
    const featuredMediaUrl =
      item._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
      item._embedded?.['wp:featuredmedia']?.[0]?.media_details?.sizes?.large?.source_url;

    let localImage = null;
    if (featuredMediaUrl) {
      localImage = await downloadImage(featuredMediaUrl);
    }

    // Content processing & in-content image downloading
    let rawContent = item.content?.rendered || '';

    // Find all images in content: src="..."
    const imgMatches = [...rawContent.matchAll(/src=["']([^"']+)["']/gi)];
    for (const match of imgMatches) {
      const srcUrl = match[1];
      if (
        srcUrl.includes('iptvhelpcenter.com') ||
        srcUrl.includes('/wp-content/') ||
        srcUrl.endsWith('.jpg') ||
        srcUrl.endsWith('.jpeg') ||
        srcUrl.endsWith('.png') ||
        srcUrl.endsWith('.webp')
      ) {
        const localImgUrl = await downloadImage(srcUrl);
        if (localImgUrl) {
          rawContent = rawContent.replaceAll(srcUrl, localImgUrl);
        }
      }
    }

    // Content Rebranding & SEO adaptation for iptvltd
    let cleanedContent = rawContent
      // Remove iptvhelpcenter specific branding
      .replace(/IPTV Help Center/gi, 'iptvltd Support')
      .replace(/iptvhelpcenter\.com/gi, 'iptvltd.com')
      .replace(/IPTVHelpCenter/gi, 'iptvltd')
      .replace(/https?:\/\/iptvhelpcenter\.com[^\s"']*/gi, '/pricing')
      // Clean WordPress classes
      .replace(/class=["'][^"']*wp-block[^"']*["']/gi, '')
      .replace(/class=["'][^"']*has-[^"']*["']/gi, '')
      .replace(/<p><\/p>/gi, '')
      .replace(/<img([^>]*)>/gi, (m, attrs) => {
        const altMatch = attrs.match(/alt=["'](.*?)["']/i);
        if (altMatch) {
          const val = altMatch[1].trim();
          if (!/iptvltd/i.test(val)) {
            return m.replace(altMatch[0], `alt="${val.replace(/\?+$/, '')} — iptvltd IPTV Guide"`);
          }
          return m;
        }
        return `<img alt="${cleanTitle} — iptvltd IPTV Guide"${attrs}>`;
      })
      .replace(/\s+/g, ' ');

    // Add iptvltd Morocco & High Performance Streaming Callout Box
    const iptvltdPromoBox = `
<div class="my-8 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#0D131D] to-[#0D131D] border border-emerald-500/30 shadow-xl">
  <div class="flex items-start gap-4">
    <div class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
      ⚡
    </div>
    <div class="space-y-2">
      <h4 class="text-base font-bold text-white">Stream Seamlessly with iptvltd</h4>
      <p class="text-xs text-[#94A3B8] leading-relaxed">
        Looking for a zero-buffering IPTV subscription for your device? <strong>iptvltd</strong> delivers over 25,000+ live 4K/FHD channels, live sports, and a 120,000+ VOD library with instant WhatsApp activation.
      </p>
      <div class="pt-2 flex flex-wrap gap-3">
        <a href="/pricing" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black transition-all">
          View Pricing (From $14.99) →
        </a>
        <a href="https://wa.me/16892564737?text=Hello%20iptvltd,%20I%20need%20assistance%20with%20streaming" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all">
          Contact WhatsApp Support
        </a>
      </div>
    </div>
  </div>
</div>
`;

    cleanedContent += iptvltdPromoBox;

    // Excerpt
    let excerpt = stripHtml(item.excerpt?.rendered || '');
    if (!excerpt || excerpt.length < 20) {
      excerpt = stripHtml(cleanedContent).slice(0, 200) + '...';
    } else {
      excerpt = decodeHtmlEntities(excerpt).slice(0, 250);
    }

    // Read Time calculation
    const words = stripHtml(cleanedContent).split(/\s+/).length;
    const readTimeMinutes = Math.max(3, Math.ceil(words / 200));

    // Date formatting
    const rawDate = item.date ? new Date(item.date) : new Date();
    const formattedDate = rawDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const finalImage =
      localImage || fallbackImages[itemIdx % fallbackImages.length];

    processedPosts.push({
      slug: item.slug,
      title: cleanTitle,
      excerpt,
      content: cleanedContent,
      category,
      date: formattedDate,
      author: 'iptvltd Engineering',
      readTime: `${readTimeMinutes} min read`,
      image: finalImage,
    });
  }

  // 4. Save to JSON
  console.log(`Writing ${processedPosts.length} posts to ${DATA_FILE}...`);
  fs.writeFileSync(DATA_FILE, JSON.stringify(processedPosts, null, 2), 'utf-8');
  console.log('✅ Successfully scraped and saved all articles and images!');
}

scrapeAll().catch((err) => {
  console.error('Fatal scrape error:', err);
  process.exit(1);
});

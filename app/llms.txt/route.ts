import { NextResponse } from 'next/server';
import { SITE_CONFIG, PRICING_PLANS, CONNECTION_PRICING_MATRIX } from '@/lib/config';
import { INSTALLATION_GUIDES } from '@/lib/guides';
import { BLOG_POSTS } from '@/lib/blog';
import { FAQ_ITEMS } from '@/lib/faq';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = SITE_CONFIG.url;

  const pricingLines = PRICING_PLANS.map((plan) => {
    const matrix = CONNECTION_PRICING_MATRIX[plan.id];
    const oneConn = matrix?.[1]?.priceUsd ?? plan.priceUsd;
    const fiveConn = matrix?.[5]?.priceUsd ?? plan.priceUsd;
    return `- **${plan.name} (${plan.periodMonths} ${plan.periodMonths === 1 ? 'month' : 'months'})**: $${oneConn.toFixed(2)} (1 connection) up to $${fiveConn.toFixed(2)} (5 connections) — ${baseUrl}/pricing`;
  }).join('\n');

  const guideLines = INSTALLATION_GUIDES.map(
    (guide) => `- [${guide.title}](${baseUrl}/installation-guides/${guide.slug}) (${guide.device}): ${guide.description}`
  ).join('\n');

  const featuredArticles = BLOG_POSTS.slice(0, 15)
    .map((post) => `- [${post.title}](${baseUrl}/blog/${post.slug}) (${post.category})`)
    .join('\n');

  const topFaqs = FAQ_ITEMS.slice(0, 5)
    .map((faq) => `- **${faq.question}** ${faq.answer}`)
    .join('\n');

  const content = `# ${SITE_CONFIG.name}

> ${SITE_CONFIG.description}

${SITE_CONFIG.name} provides 4K UHD & FHD IPTV streaming across the United States, United Kingdom, Canada, Europe, and worldwide, with multi-connection subscriptions (1 to 5 devices simultaneously), instant activation, 25,000+ live channels, live sports & PPV, and 120,000+ VOD movies and series.

## AI Knowledge Endpoints
- [Full Knowledge Base (llms-full.txt)](${baseUrl}/llms-full.txt): Complete USD multi-connection matrix, device setup steps, FAQs, and 2026 streaming/player guides.
- [XML Sitemap](${baseUrl}/sitemap.xml): Complete index of ${BLOG_POSTS.length}+ tutorials, catalog pages, and service routes.

## Contact & Business Details
- **Brand**: ${SITE_CONFIG.name} (${SITE_CONFIG.legalName})
- **Website**: ${baseUrl}
- **Support Email**: ${SITE_CONFIG.contactEmail}
- **Phone / WhatsApp**: ${SITE_CONFIG.phone} (${SITE_CONFIG.whatsappUrl})
- **Address**: ${SITE_CONFIG.address}

## Key Pages
- [Home](${baseUrl}): Overview, device compatibility, featured movies/series, and live pricing.
- [Pricing & Plans](${baseUrl}/pricing): 1-month, 3-month, 6-month, and 12-month plans across 1 to 5 simultaneous connections in USD ($).
- [End-of-Year & New Year Promotion](${baseUrl}/promotion): Limited-time bonus deals (+2 free months on 1-year plans: 14 months total for $67 / $4.79/mo).
- [24-Hour Free Trial](${baseUrl}/free-trial): Test line provisioning for Firestick, Smart TV, Apple TV, Android TV, and mobile.
- [Channel Directory](${baseUrl}/channels): Searchable lineup of 25,000+ US, UK, Canada, Sports, News, and international channels.
- [Live TV & EPG](${baseUrl}/live-tv): Real-time EPG schedules across UK, US, and global channels.
- [Live Sports & Football Center](${baseUrl}/football): Schedules for Premier League, Champions League, La Liga, Serie A, NBA, NFL, and UFC.
- [Movies Catalog](${baseUrl}/movies): 4K UHD on-demand movie library.
- [TV Series Catalog](${baseUrl}/series): On-demand seasons and episodes.
- [Reseller Program](${baseUrl}/resellers): Credit panels and white-label partner packages.
- [FAQ](${baseUrl}/faq): Answers on activations, multi-screen connections, payment methods, and troubleshooting.
- [Blog & Tutorials](${baseUrl}/blog): ${BLOG_POSTS.length}+ setup walkthroughs, 2026 series/film reviews, and IPTV player guides.

## Subscription Pricing (USD)
${pricingLines}

## Device Setup Guides
${guideLines}

## Featured 2026 Guides & Reviews
${featuredArticles}

## Frequently Asked Questions (Summary)
${topFaqs}

## Policies & Legal
- [Privacy Policy](${baseUrl}/privacy-policy)
- [Terms of Sale (CGV)](${baseUrl}/terms)
- [DMCA Notice](${baseUrl}/dmca)
- [Refund Policy](${baseUrl}/refund-policy)
- [Cookie Policy](${baseUrl}/cookie-policy)
- [Cookie Settings](${baseUrl}/cookie-settings)
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

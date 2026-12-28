import { NextResponse } from 'next/server';
import { SITE_CONFIG, PRICING_PLANS, CONNECTION_PRICING_MATRIX } from '@/lib/config';
import { INSTALLATION_GUIDES } from '@/lib/guides';
import { FAQ_ITEMS } from '@/lib/faq';
import { BLOG_POSTS } from '@/lib/blog';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = SITE_CONFIG.url;

  const pricingMatrixLines = PRICING_PLANS.map((plan) => {
    const matrix = CONNECTION_PRICING_MATRIX[plan.id];
    const tiers = [1, 2, 3, 4, 5]
      .map((conn) => `${conn} ${conn === 1 ? 'Connection' : 'Connections'}: $${(matrix?.[conn]?.priceUsd ?? plan.priceUsd).toFixed(2)}`)
      .join(' | ');
    return `### ${plan.name} (${plan.periodMonths} ${plan.periodMonths === 1 ? 'Month' : 'Months'})\n- Pricing: ${tiers}\n- Features: ${plan.features.join('; ')}\n- Checkout: ${baseUrl}/pricing`;
  }).join('\n\n');

  const guidesFull = INSTALLATION_GUIDES.map((guide) => {
    const steps = guide.steps
      .map((s) => `  ${s.stepNumber}. **${s.title}**: ${s.description}`)
      .join('\n');
    return `### ${guide.title} (${guide.device})\nURL: ${baseUrl}/installation-guides/${guide.slug}\nSummary: ${guide.description}\nSteps:\n${steps}`;
  }).join('\n\n');

  const faqsFull = FAQ_ITEMS.map(
    (faq) => `### Q: ${faq.question}\nCategory: ${faq.category}\nA: ${faq.answer}`
  ).join('\n\n');

  const blogIndex = BLOG_POSTS.slice(0, 60)
    .map((post) => `- [${post.title}](${baseUrl}/blog/${post.slug}) (${post.category}, ${post.readTime}): ${post.excerpt}`)
    .join('\n');

  const content = `# ${SITE_CONFIG.name} — Full AI Crawler Knowledge Base

> ${SITE_CONFIG.description}

## Entity & Official Contact Information
- Brand Name: ${SITE_CONFIG.name}
- Legal Name: ${SITE_CONFIG.legalName}
- Primary Domain: ${baseUrl}
- Support Email: ${SITE_CONFIG.contactEmail}
- Phone & WhatsApp: ${SITE_CONFIG.phone} (${SITE_CONFIG.whatsappUrl})
- Address: ${SITE_CONFIG.address}
- Languages Supported: English, Arabic, French, Spanish, Italian
- Sitemap: ${baseUrl}/sitemap.xml

## Full Subscription Pricing Matrix (USD)
${pricingMatrixLines}

## Step-by-Step Device Setup Guides
${guidesFull}

## Frequently Asked Questions (Complete)
${faqsFull}

## Highlighted 2026 Streaming, Player & Entertainment Guides (Top 60 of ${BLOG_POSTS.length})
${blogIndex}
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

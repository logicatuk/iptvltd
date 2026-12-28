import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.url;
  const privateDisallow = [
    '/api/',
    '/admin/',
    '/checkout-sessions/',
    '/private/',
    '/*?*credentials=*',
    '/*?*token=*',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: privateDisallow,
      },
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'Claude-SearchBot',
          'anthropic-ai',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'CCBot',
          'Amazonbot',
          'DuckAssistBot',
          'YouBot',
          'MistralAI-User',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/sitemap.xml'],
        disallow: privateDisallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

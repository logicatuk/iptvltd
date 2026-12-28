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
          'PerplexityBot',
          'Google-Extended',
        ],
        allow: ['/', '/llms.txt'],
        disallow: privateDisallow,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

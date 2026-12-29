import type { MetadataRoute } from 'next';
import { getEnv } from '@/config/env';

export default function robots(): MetadataRoute.Robots {
  const env = getEnv();
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/shop', '/product/', '/wholesale'],
        disallow: ['/admin', '/account', '/api', '/cart', '/checkout', '/payment'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

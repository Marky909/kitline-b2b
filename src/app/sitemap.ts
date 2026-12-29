import type { MetadataRoute } from 'next';
import { getEnv } from '@/config/env';
import { getRepositories } from '@/repositories';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const env = getEnv();
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, '');
  const repos = getRepositories();
  const products = await repos.catalog.listProducts();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/shop`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/wholesale`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/register`, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}

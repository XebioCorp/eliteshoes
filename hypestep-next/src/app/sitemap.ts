import { MetadataRoute } from 'next';
import { SNEAKERS } from '@/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = 'https://eliteshoes.vercel.app';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE}/kicks`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE}/saved`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 },
    { url: `${BASE}/profile`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.4 },
    { url: `${BASE}/checkout`, lastModified: new Date(), changeFrequency: 'never', priority: 0.3 },
  ];

  const productRoutes: MetadataRoute.Sitemap = SNEAKERS.map(sneaker => ({
    url: `${BASE}/product/${sneaker.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}

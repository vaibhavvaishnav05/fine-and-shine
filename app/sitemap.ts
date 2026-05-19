import type { MetadataRoute } from 'next';
import { site } from '@/lib/utils';

/** Generates /sitemap.xml for the four core pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number; frequency: 'weekly' | 'monthly' }[] = [
    { path: '/', priority: 1, frequency: 'weekly' },
    { path: '/collections', priority: 0.9, frequency: 'weekly' },
    { path: '/about', priority: 0.7, frequency: 'monthly' },
    { path: '/contact', priority: 0.8, frequency: 'monthly' },
  ];

  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));
}

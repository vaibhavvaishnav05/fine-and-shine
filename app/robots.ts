import type { MetadataRoute } from 'next';
import { site } from '@/lib/utils';

/** Generates /robots.txt and points crawlers to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

import type { MetadataRoute } from 'next';
import { REGIONS } from '../data/heritage';
import { SITE_URL } from '../data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/studio', '/stylist', '/planner', '/hi', '/about', '/privacy', '/heritage', '/guides/winter-wedding-guest-outfit-ideas', ...REGIONS.map((r) => `/heritage/${r.slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}

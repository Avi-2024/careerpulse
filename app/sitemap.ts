import type { MetadataRoute } from 'next';
import { CATEGORIES, getAllJobs, getJobsByCategory, SITE_URL } from '@/lib/jobs';

export default function sitemap(): MetadataRoute.Sitemap {
  const jobs = getAllJobs();
  const staticPages = ['/about/', '/contact/', '/privacy-policy/', '/terms-conditions/', '/disclaimer/'];

  return [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1.0 },
    ...CATEGORIES.filter((c) => getJobsByCategory(c.slug).length > 0).map((c) => ({
      url: `${SITE_URL}/category/${c.slug}/`,
      changeFrequency: 'daily' as const,
      priority: 0.7,
    })),
    ...jobs.map((j) => ({
      url: `${SITE_URL}/jobs/${j.slug}/`,
      lastModified: new Date(j.postedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
  ];
}

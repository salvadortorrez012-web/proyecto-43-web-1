import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { experiences } from '@/lib/experiences'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1, lastModified: now },
    { url: `${SITE_URL}/grupos`, changeFrequency: 'monthly', priority: 0.6, lastModified: now },
    { url: `${SITE_URL}/faq`, changeFrequency: 'monthly', priority: 0.4, lastModified: now },
    { url: `${SITE_URL}/legal-notice`, changeFrequency: 'yearly', priority: 0.2, lastModified: now },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.2, lastModified: now },
    { url: `${SITE_URL}/cookies`, changeFrequency: 'yearly', priority: 0.2, lastModified: now },
  ]

  const experienceEntries: MetadataRoute.Sitemap = experiences
    .filter((e) => e.available)
    .map((e) => ({
      url: `${SITE_URL}/experiencias/${e.slug}`,
      changeFrequency: 'weekly',
      priority: 0.8,
      lastModified: now,
    }))

  return [...staticEntries, ...experienceEntries]
}

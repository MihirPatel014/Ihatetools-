import { MetadataRoute } from 'next';
import { TOOLS, SITE_CONFIG } from '@/data/tools';
import { BLOG_POSTS } from '@/data/blog';

// Tools that are listed in data but don't have a built page yet — exclude from sitemap
const COMING_SOON_SLUGS = new Set([
  'compress-pdf',
  'merge-pdf',
  'split-pdf',
  'pdf-to-jpg',
  'meta-tag-generator',
  'schema-generator',
  'whatsapp-link-generator',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  // Use a real approximate launch date for core pages
  const launchDate = '2026-10-01T00:00:00.000Z';

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: launchDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: launchDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: launchDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Tool routes — only include tools that have actual pages built
  const toolRoutes: MetadataRoute.Sitemap = TOOLS.filter(
    (tool) => !COMING_SOON_SLUGS.has(tool.slug)
  ).map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: launchDate,
    changeFrequency: 'weekly' as const,
    priority: tool.isPopular ? 0.9 : 0.8,
  }));

  // Blog post routes
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...blogRoutes];
}

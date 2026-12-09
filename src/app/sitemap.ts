import { MetadataRoute } from 'next';
import { TOOLS, SITE_CONFIG } from '@/data/tools';
import { getAllKeystaticPosts } from '@/lib/blog-reader';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  // Tool routes — all tools have dedicated pages
  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: launchDate,
    changeFrequency: 'weekly' as const,
    priority: tool.isPopular ? 0.9 : 0.8,
  }));

  // Blog post routes
  const posts = await getAllKeystaticPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.modifiedDate || post.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...blogRoutes];
}

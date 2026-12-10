import { createReader } from '@keystatic/core/reader';
import Markdoc from '@markdoc/markdoc';
import keystaticConfig from '../../keystatic.config';

const CATEGORY_COLORS: Record<string, string> = {
  'Developer Tools': '#0EA5E9',
  'E-Commerce Tools': '#F97316',
  Utilities: '#6366F1',
  'PDF Tools': '#F59E0B',
  'SEO & Web Tools': '#EC4899',
  'Text & Formatting': '#10B981',
};

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface KeystaticBlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  modifiedDate: string;
  readingTime: number;
  category: string;
  categoryColor: string;
  tags: string[];
  author: string;
  coverImage: string | null;
  faqs: Array<{ question: string; answer: string }>;
  headings: BlogHeading[];
  htmlContent: string;
}

function addHeadingIds(html: string): { html: string; headings: BlogHeading[] } {
  const headings: BlogHeading[] = [];
  const usedIds = new Map<string, number>();

  const updated = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_, lvlStr, attrs, inner) => {
    const level = (Number(lvlStr) === 3 ? 3 : 2) as 2 | 3;
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const base =
      text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-') || `section-${headings.length + 1}`;
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;
    headings.push({ id, text, level });
    return `<h${level}${attrs} id="${id}" class="scroll-mt-24">${inner}</h${level}>`;
  });

  return { html: updated, headings };
}

const reader = createReader(process.cwd(), keystaticConfig);

function logReaderFailure(operation: string, error: unknown): never {
  console.error(`[blog-reader] Failed to ${operation} Keystatic blog content.`, {
    storage: keystaticConfig.storage.kind,
    contentDirectory: 'src/content/blog',
    error,
  });
  throw error;
}

export async function getAllKeystaticPosts(): Promise<KeystaticBlogPost[]> {
  'use cache';
  let entries;
  try {
    entries = await reader.collections.posts.all();
  } catch (error) {
    logReaderFailure('read collection', error);
  }

  const posts = await Promise.all(
    entries.map(async (entry) => {
      const { node } = await entry.entry.content();
      const transformed = Markdoc.transform(node as unknown as Parameters<typeof Markdoc.transform>[0]);
      const rawHtml = Markdoc.renderers.html(transformed);
      const { html: htmlContent, headings } = addHeadingIds(rawHtml);
      const category = entry.entry.category || 'Developer Tools';

      return {
        slug: entry.slug,
        title: entry.entry.title,
        description: entry.entry.description,
        date: entry.entry.publishedDate,
        modifiedDate: entry.entry.modifiedDate || entry.entry.publishedDate,
        readingTime: entry.entry.readingTime || 5,
        category,
        categoryColor: CATEGORY_COLORS[category] || '#2563EB',
        tags: [...entry.entry.tags],
        author: entry.entry.author || 'ihatetools Team',
        coverImage: entry.entry.coverImage ?? null,
        faqs: entry.entry.faqs.map((f) => ({ question: f.question, answer: f.answer })),
        headings,
        htmlContent,
      };
    })
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getKeystaticPostBySlug(slug: string): Promise<KeystaticBlogPost | null> {
  'use cache';
  let entry;
  try {
    entry = await reader.collections.posts.read(slug);
  } catch (error) {
    logReaderFailure(`read post "${slug}"`, error);
  }
  if (!entry) return null;

  const { node } = await entry.content();
  const transformed = Markdoc.transform(node as unknown as Parameters<typeof Markdoc.transform>[0]);
  const rawHtml = Markdoc.renderers.html(transformed);
  const { html: htmlContent, headings } = addHeadingIds(rawHtml);
  const category = entry.category || 'Developer Tools';

  return {
    slug,
    title: entry.title,
    description: entry.description,
    date: entry.publishedDate,
    modifiedDate: entry.modifiedDate || entry.publishedDate,
    readingTime: entry.readingTime || 5,
    category,
    categoryColor: CATEGORY_COLORS[category] || '#2563EB',
    tags: [...entry.tags],
    author: entry.author || 'ihatetools Team',
    coverImage: entry.coverImage ?? null,
    faqs: entry.faqs.map((f) => ({ question: f.question, answer: f.answer })),
    headings,
    htmlContent,
  };
}

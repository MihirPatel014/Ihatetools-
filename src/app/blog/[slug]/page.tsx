import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, User, Sparkles, Wrench } from 'lucide-react';
import { getAllKeystaticPosts, getKeystaticPostBySlug } from '@/lib/blog-reader';
import { SITE_CONFIG } from '@/data/tools';
import { BlogSidebar } from '@/components/blog/BlogSidebar';

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllKeystaticPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getKeystaticPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | ihatetools',
    };
  }

  const articleUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;

  return {
    title: {
      absolute: post.title.length > 60 ? `${post.title.slice(0, 57)}...` : post.title,
    },
    description: post.description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: articleUrl,
      siteName: SITE_CONFIG.name,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modifiedDate,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.coverImage || '/og-image.png',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.coverImage || '/og-image.png'],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getKeystaticPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const imageUrl = post.coverImage
    ? `${SITE_CONFIG.url}${post.coverImage}`
    : `${SITE_CONFIG.url}/og-image.png`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${SITE_CONFIG.url}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.description,
        image: [imageUrl],
        datePublished: post.date,
        dateModified: post.modifiedDate,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: SITE_CONFIG.url,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${SITE_CONFIG.url}/blog/${post.slug}`,
        },
        keywords: post.tags.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_CONFIG.url}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `${SITE_CONFIG.url}/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Navigation & Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all guides
          </Link>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-semibold text-white"
            style={{ backgroundColor: post.categoryColor }}
          >
            {post.category}
          </span>
        </div>

        {/* Article Header Card */}
        <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 mb-10 shadow-sm">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <User className="w-4 h-4 text-indigo-500" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readingTime} min read
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 transition-colors"
              >
                <Wrench className="w-3.5 h-3.5" />
                Open Tools Directory
              </Link>
            </div>
          </div>
        </header>

        {/* Article Body + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div
            className="prose dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-code:bg-slate-100 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-xs"
            dangerouslySetInnerHTML={{ __html: post.htmlContent }}
          />

          {post.faqs.length > 0 && (
            <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{faq.question}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: post.faqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                    })),
                  }),
                }}
              />
            </div>
          )}

          {/* Tags */}
          <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Related Topics
            </h2>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          </div>

          <div className="lg:col-span-4">
            <BlogSidebar
              url={`${SITE_CONFIG.url}/blog/${post.slug}`}
              title={post.title}
              headings={post.headings}
            />
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              100% Free &amp; Browser-Native
            </div>
            <h2 className="text-2xl font-bold mb-1">Try Our Online Tools</h2>
            <p className="text-indigo-100 text-sm max-w-md">
              Need to test JSON, generate a QR code, decode Base64, or create safe passwords right now?
            </p>
          </div>
          <Link
            href="/tools"
            className="px-6 py-3 rounded-xl bg-white text-indigo-600 font-bold text-sm hover:bg-indigo-50 shadow-md transition-all shrink-0"
          >
            Explore All 24+ Tools →
          </Link>
        </div>
      </div>
    </article>
  );
}

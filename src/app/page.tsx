import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Zap,
  Shield,
  Lock,
  ArrowRight,
  Code2,
  FileText,
  Type,
  Globe,
  MessageSquare,
  ShoppingBag,
  Wrench,
  Star,
  ChevronRight,
} from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS, SITE_CONFIG } from '@/data/tools';
import { getAllKeystaticPosts } from '@/lib/blog-reader';

export const metadata: Metadata = {
  title: 'Free Online Tools — 100% Private & Fast',
  description:
    'Free, private, browser-based online tools: JSON formatter, QR code generator, password maker, PDF tools, and more. Instant results, no signup.',
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE_CONFIG.name} — Free Online Tools for Developers & Everyone`,
    description:
      'Free, private, browser-based online tools: JSON formatter, QR code generator, password maker, PDF tools, and more. Instant results, no signup.',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Free Online Tools for Everyone`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Free Online Tools for Developers & Everyone`,
    description:
      'Free, private, browser-based online tools: JSON formatter, QR code generator, password maker, PDF tools, and more.',
    images: ['/og-image.png'],
  },
};

const categoryIcons: Record<string, React.ElementType> = {
  utilities: Wrench,
  'developer-tools': Code2,
  'text-tools': Type,
  'pdf-tools': FileText,
  'seo-tools': Globe,
  'whatsapp-tools': MessageSquare,
  'ecommerce-tools': ShoppingBag,
};

const featuredTools = TOOLS.filter((t) => t.isFeatured);
const popularTools = TOOLS.filter((t) => t.isPopular).slice(0, 9);

export default async function HomePage() {
  const recentPosts = (await getAllKeystaticPosts()).slice(0, 3);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_CONFIG.url}/#collection`,
        name: `${SITE_CONFIG.name} — Free Online Tools`,
        description: SITE_CONFIG.description,
        url: SITE_CONFIG.url,
        numberOfItems: TOOLS.length,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are all tools completely free?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes, every tool on ${SITE_CONFIG.name} is 100% free with unlimited usage. No paywalls, no subscriptions.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Is my data safe when using these tools?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All processing happens 100% in your browser. Your files and text are never uploaded to any server.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to sign up or create an account?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. You can use every tool instantly without registering.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-20 bg-white overflow-hidden">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #E2E8F0 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Blue glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Split layout — left content, right featured grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold mb-6">
                <Zap size={12} className="text-blue-600" />
                {TOOLS.length}+ free tools — no signup required
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-gray-900 leading-[1.1] mb-5">
                Free Online Tools
                <br />
                <span className="text-blue-600">Built for Speed & Privacy</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Developer utilities, PDF tools, text formatters, and more — all running
                100% in your browser. Your data never leaves your device.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Browse All Tools <ArrowRight size={15} />
                </Link>
                <Link
                  href="/tools/json-formatter"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-gray-800 text-sm font-semibold rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  Try JSON Formatter
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Lock size={12} className="text-emerald-500" />
                  100% private — client-side
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield size={12} className="text-blue-500" />
                  Files never uploaded
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap size={12} className="text-amber-500" />
                  Zero latency
                </span>
              </div>
            </div>

            {/* Right — mini tool showcase grid */}
            <div className="hidden lg:grid grid-cols-2 gap-3">
              {featuredTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group bg-white rounded-2xl p-5 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all tool-card"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      backgroundColor:
                        (TOOL_CATEGORIES.find((c) => c.id === tool.categoryId)?.color ?? '#2563EB') + '15',
                    }}
                  >
                    <Star
                      size={18}
                      style={{
                        color: TOOL_CATEGORIES.find((c) => c.id === tool.categoryId)?.color ?? '#2563EB',
                      }}
                    />
                  </div>
                  <h2 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h2>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </Link>
              ))}
              {/* Placeholder "more" tile */}
              <Link
                href="/tools"
                className="group bg-gray-50 border border-dashed border-gray-300 rounded-2xl p-5 flex flex-col items-center justify-center text-center hover:border-blue-300 hover:bg-blue-50/40 transition-all cursor-pointer"
              >
                <span className="text-3xl font-bold text-gray-300 group-hover:text-blue-400 transition-colors">
                  +{TOOLS.length - featuredTools.length}
                </span>
                <span className="text-xs text-gray-400 group-hover:text-blue-500 transition-colors mt-1 font-medium">
                  more tools
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Category Strip ───────────────────────────────────── */}
      <section className="py-16 bg-[#F8FAFC] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-2">
              Tools by Category
            </h2>
            <p className="text-sm text-gray-500">Browse by what you need to accomplish.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {TOOL_CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Wrench;
              return (
                <Link
                  key={cat.id}
                  href={`/tools?category=${cat.id}`}
                  className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all text-center tool-card"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cat.color + '15' }}
                  >
                    <Icon size={22} style={{ color: cat.color }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {cat.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{cat.count} tools</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Popular Tools Grid ───────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Popular Tools
              </h2>
              <p className="text-sm text-gray-500 mt-1">Most-used by developers and creators.</p>
            </div>
            <Link
              href="/tools"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              View all <ChevronRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularTools.map((tool) => {
              const cat = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  className="group flex flex-col bg-white rounded-2xl p-5 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all tool-card"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: (cat?.color ?? '#2563EB') + '15' }}
                    >
                      <Zap size={18} style={{ color: cat?.color ?? '#2563EB' }} />
                    </div>
                    {tool.badge && (
                      <span
                        className="px-2 py-0.5 text-[10px] font-bold rounded-md border"
                        style={{
                          backgroundColor: (cat?.color ?? '#2563EB') + '10',
                          color: cat?.color ?? '#2563EB',
                          borderColor: (cat?.color ?? '#2563EB') + '30',
                        }}
                      >
                        {tool.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-900 text-base mb-1.5 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed flex-1 line-clamp-2">
                    {tool.shortDescription}
                  </p>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">{tool.categoryName}</span>
                    <span className="text-xs font-semibold text-blue-600 flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                      Use tool <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View all {TOOLS.length} tools <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Why ihatetools ─────────────────────────────── */}
      <section className="py-16 bg-[#F8FAFC] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-3">
              Why developers choose {SITE_CONFIG.name}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              Browser-native tools built for modern workflows — zero friction, maximum privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Lock,
                color: '#10B981',
                title: '100% Client-Side Privacy',
                body: 'All formatting, conversion, and generation runs exclusively inside your browser. No server requests. No logs. GDPR-safe by design.',
              },
              {
                icon: Zap,
                color: '#F59E0B',
                title: 'Zero Latency',
                body: "Processing happens in JavaScript's V8 engine on your machine. Results appear instantly — no round-trips to a cloud server.",
              },
              {
                icon: Shield,
                color: '#2563EB',
                title: 'No Signup, Ever',
                body: 'No account, no email, no credit card. Open a tool, use it, done. Unlimited usage for every tool.',
              },
            ].map((feat) => (
              <div key={feat.title} className="bg-white rounded-2xl p-6 border border-gray-200">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: feat.color + '15' }}
                >
                  <feat.icon size={20} style={{ color: feat.color }} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog Highlights ──────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                From the Blog
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Guides, tutorials, and tips for every tool.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View all articles <ChevronRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-md transition-all tool-card"
              >
                {/* Category bar */}
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: post.categoryColor }}
                />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                      style={{
                        backgroundColor: post.categoryColor + '15',
                        color: post.categoryColor,
                      }}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.readingTime} min read</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed flex-1 line-clamp-3">
                    {post.description}
                  </p>
                  <div className="mt-4 text-xs font-semibold text-blue-600 flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                    Read article <ArrowRight size={11} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ───────────────────────────────────────── */}
      <section className="py-16 bg-[#0F172A]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
            Every tool you need. All free. Always.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            {TOOLS.length}+ tools available today. No ads on tool pages. No rate limits. Just open and use.
          </p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-500 transition-colors shadow-lg"
          >
            Explore All Tools <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Clock, Wrench, Bell } from 'lucide-react';
import { TOOLS, SITE_CONFIG } from '@/data/tools';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const COMING_SOON_SLUGS = [
  'compress-pdf',
  'merge-pdf',
  'split-pdf',
  'pdf-to-jpg',
  'meta-tag-generator',
  'schema-generator',
  'whatsapp-link-generator',
];

export async function generateStaticParams() {
  return COMING_SOON_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    return {
      title: `Tool Not Found | ${SITE_CONFIG.name}`,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${tool.name} — Coming Soon | ${SITE_CONFIG.name}`,
    description: `${tool.name} is under development. Check back soon for this free browser-based tool.`,
    robots: { index: false, follow: false }, // Don't index coming-soon pages
  };
}

export default async function ComingSoonToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);

  if (!tool || !COMING_SOON_SLUGS.includes(slug)) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-6">
            <Wrench className="w-8 h-8 text-slate-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Tool Not Found</h1>
          <p className="text-slate-500 mb-6">This tool doesn&apos;t exist or may have been moved.</p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Browse All Tools
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full text-center">
          {/* Back */}
          <div className="mb-8">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all tools
            </Link>
          </div>

          {/* Icon */}
          <div className="relative inline-block mb-6">
            <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center mx-auto">
              <Clock className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          {/* Content */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold mb-4">
            Coming Soon
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-3">{tool.name}</h1>
          <p className="text-slate-500 text-base leading-relaxed mb-8 max-w-sm mx-auto">
            {tool.shortDescription}
          </p>

          <p className="text-sm text-slate-400 mb-8">
            We&apos;re building this tool right now. Check back soon — it&apos;ll be free and run 100% in your
            browser, like all our other tools.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              <Wrench className="w-4 h-4" />
              Browse Available Tools
            </Link>
            <a
              href={`https://twitter.com/${SITE_CONFIG.twitterHandle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <Bell className="w-4 h-4" />
              Follow for Updates
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

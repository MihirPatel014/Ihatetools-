'use client';

import Link from 'next/link';
import { ArrowLeft, Clock, Bell, ArrowRight, Wrench } from 'lucide-react';
import { ToolItem, TOOLS, TOOL_CATEGORIES } from '@/data/tools';

interface Props {
  tool: ToolItem;
}

export function ComingSoonTool({ tool }: Props) {
  const cat = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
  const accentColor = cat?.color ?? '#2563EB';

  // Related tools: same category, excluding current
  const relatedTools = TOOLS.filter(
    (t) => t.categoryId === tool.categoryId && t.id !== tool.id
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Back link */}
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          Back to all tools
        </Link>

        {/* Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1" style={{ backgroundColor: accentColor }} />

          <div className="p-8 sm:p-10 text-center">
            {/* Category chip */}
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{ backgroundColor: accentColor + '15', color: accentColor }}
            >
              <Wrench size={11} />
              {tool.categoryName}
            </span>

            {/* Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ backgroundColor: accentColor + '15' }}
            >
              <Clock size={28} style={{ color: accentColor }} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-3">
              {tool.name}
            </h1>

            <p className="text-sm text-gray-500 leading-relaxed mb-4 max-w-sm mx-auto">
              {tool.description}
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-medium mb-6">
              <Clock size={14} />
              Coming Soon — This tool is being built
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
              {tool.tags.slice(0, 6).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs text-gray-500 bg-gray-100 rounded-lg border border-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Browse available tools <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Related tools */}
        {relatedTools.length > 0 && (
          <div className="mt-10">
            <h2 className="text-base font-bold text-gray-900 mb-4">
              More {cat?.name} tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedTools.map((t) => (
                <Link
                  key={t.id}
                  href={t.href}
                  className="group p-4 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                    {t.name}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {t.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

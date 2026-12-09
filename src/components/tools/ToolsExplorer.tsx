'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Search,
  Code2,
  FileCode2,
  Binary,
  KeyRound,
  Database,
  SearchCode,
  Hash,
  Minimize2,
  Layers,
  Scissors,
  Image as ImageIcon,
  FileSpreadsheet,
  Baseline,
  Sparkles,
  Code,
  MessageSquare,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  Cpu,
  X,
  Wrench,
  QrCode,
  Shield,
  LayoutTemplate,
  MessageCircle,
  FileCheck,
  Volume2,
  Mail,
  Type,
  Globe,
  FileText,
  ShoppingBag,
  Calculator,
  Package,
  Tag,
  Crop,
  LayoutGrid,
  Link2,
  Clock,
  CalendarClock,
  FileCode,
  MonitorSmartphone,
  Server,
  LayoutDashboard,
  Tags,
  Wallet,
  RefreshCw,
  Landmark,
  Undo2,
} from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS, ToolItem, SITE_CONFIG } from '@/data/tools';

// Icon map
const iconMap: Record<string, React.ElementType> = {
  Code2,
  FileCode2,
  Binary,
  KeyRound,
  Database,
  SearchCode,
  Hash,
  Minimize2,
  Layers,
  Scissors,
  Image: ImageIcon,
  FileSpreadsheet,
  Baseline,
  Sparkles,
  Code,
  MessageSquare,
  Wrench,
  QrCode,
  Shield,
  LayoutTemplate,
  MessageCircle,
  FileCheck,
  Volume2,
  Mail,
  Type,
  Globe,
  FileText,
  ShoppingBag,
  Calculator,
  Package,
  Tag,
  Crop,
  LayoutGrid,
  Link2,
  Clock,
  CalendarClock,
  FileCode,
  MonitorSmartphone,
  Server,
  LayoutDashboard,
  Tags,
  Wallet,
  RefreshCw,
  Landmark,
  Undo2,
};

const categoryIconMap: Record<string, React.ElementType> = {
  utilities: Wrench,
  'developer-tools': Code2,
  'text-tools': Type,
  'pdf-tools': FileText,
  'seo-tools': Globe,
  'whatsapp-tools': MessageSquare,
  'ecommerce-tools': ShoppingBag,
};

function ToolCard({ tool }: { tool: ToolItem }) {
  const Icon = iconMap[tool.iconName] || Code2;
  const cat = TOOL_CATEGORIES.find((c) => c.id === tool.categoryId);
  const accentColor = cat?.color ?? '#2563EB';

  return (
    <Link
      href={tool.href}
      className="group flex flex-col bg-white rounded-2xl p-5 border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all tool-card"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
          style={{ backgroundColor: accentColor + '15' }}
        >
          <Icon size={18} style={{ color: accentColor }} />
        </div>
        <div className="flex items-center gap-1.5">
          {tool.isNew && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded-md">
              New
            </span>
          )}
          {tool.isPopular && !tool.isNew && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 rounded-md">
              Popular
            </span>
          )}
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm mb-1">
        {tool.name}
      </h3>
      <p className="text-xs text-gray-500 leading-relaxed flex-1 line-clamp-2">
        {tool.shortDescription}
      </p>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[11px] font-medium text-gray-400">{tool.categoryName}</span>
        <span className="text-xs font-semibold text-blue-600 flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
          Open <ArrowRight size={11} />
        </span>
      </div>
    </Link>
  );
}

export function ToolsExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      router.push('/tools', { scroll: false });
    } else {
      router.push(`/tools?category=${catId}`, { scroll: false });
    }
  };

  const filteredTools = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesCategory =
        selectedCategory === 'all' || tool.categoryId === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const popularTools = useMemo(() => TOOLS.filter((t) => t.isPopular), []);

  const faqs = [
    {
      q: `Are all tools on ${SITE_CONFIG.name} 100% free to use?`,
      a: `Yes, every tool is 100% free with unlimited usage. No paywalls, subscriptions, or hidden rate limits.`,
    },
    {
      q: 'Is my data secure and private?',
      a: 'All formatting, validation, encoding, and conversion logic runs strictly within your browser via JavaScript. Your text and files are never uploaded to any remote server.',
    },
    {
      q: 'Do I need to install software or sign up?',
      a: 'No installation or account registration required. Access any tool directly from any modern browser.',
    },
    {
      q: 'Can I request a new tool?',
      a: "Yes! We actively expand our suite based on community feedback. Open an issue or contact us with your tool suggestion.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 sm:pt-28 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
          <Sparkles size={13} className="text-amber-500" />
          {TOOLS.length}+ Free Online Tools
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-3">
          Free Online Tools
        </h1>
        <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
          Boost your productivity with developer & business tools. No signup. No data upload. Instant results.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-gray-600">
          {[
            { icon: Lock, color: 'text-emerald-600', label: '100% Private' },
            { icon: ShieldCheck, color: 'text-blue-600', label: 'Files Never Leave Your Device' },
            { icon: Zap, color: 'text-amber-500', label: 'No Signup Required' },
          ].map(({ icon: Icon, color, label }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm"
            >
              <Icon size={13} className={color} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile search + category pills */}
      <div className="lg:hidden max-w-7xl mx-auto px-4 mb-6">
        <div className="relative bg-white rounded-2xl p-2 shadow-sm border border-gray-200 mb-3">
          <div className="relative flex items-center">
            <Search size={15} className="absolute left-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tools..."
              aria-label="Search tools"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 text-sm bg-transparent border-none focus:outline-none text-gray-900 placeholder:text-gray-400"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="absolute right-3 text-gray-400 hover:text-gray-600">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all ${
              selectedCategory === 'all'
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            All ({TOOLS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all ${
                selectedCategory === cat.id
                  ? 'text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
              style={selectedCategory === cat.id ? { backgroundColor: cat.color } : {}}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-4 lg:sticky lg:top-24">
            {/* Search */}
            <div className="relative bg-white rounded-2xl p-2 shadow-sm border border-gray-200">
              <div className="relative flex items-center">
                <Search size={16} className="absolute left-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tools..."
                  aria-label="Search tools"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-8 py-2 text-sm bg-transparent border-none focus:outline-none text-gray-900 placeholder:text-gray-400"
                />
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery('')} className="absolute right-3 text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-200">
              <div className="px-3 py-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Categories
              </div>
              <div className="space-y-0.5 mt-1">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('all')}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Cpu size={15} className={selectedCategory === 'all' ? 'text-blue-400' : 'text-gray-400'} />
                    All Tools
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                    selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {TOOLS.length}
                  </span>
                </button>

                {TOOL_CATEGORIES.map((cat) => {
                  const Icon = categoryIconMap[cat.id] || Code2;
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isSelected ? 'text-white' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      style={isSelected ? { backgroundColor: cat.color } : {}}
                    >
                      <div className="flex items-center gap-2.5 truncate pr-2">
                        <Icon size={15} className={isSelected ? 'text-white' : 'text-gray-400'} />
                        <span className="truncate">{cat.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                        isSelected ? 'bg-white/25 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Info card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-5 text-white">
              <h3 className="font-bold text-sm mb-1">100% Private Tools</h3>
              <p className="text-xs text-blue-100 leading-relaxed mb-3">
                Every tool runs in your browser. No uploads. No accounts. No tracking.
              </p>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/80">
                <CheckCircle2 size={12} className="text-white" />
                GDPR-safe by design
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-9 space-y-8">
            {/* Popular tools (show on all-tools, no search) */}
            {selectedCategory === 'all' && searchQuery.trim() === '' && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={17} className="text-amber-500" />
                  <h2 className="text-lg font-bold text-gray-900">Popular Tools</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {popularTools.slice(0, 6).map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            )}

            {/* Tool catalog */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-blue-600" />
                  <h2 className="text-lg font-bold text-gray-900">
                    {selectedCategory === 'all'
                      ? searchQuery
                        ? `Results for "${searchQuery}"`
                        : 'All Tools'
                      : TOOL_CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Tools'}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                  {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>

              {filteredTools.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-300">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Search size={20} className="text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">No tools found</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Try adjusting your search or category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      router.push('/tools', { scroll: false });
                    }}
                    className="px-4 py-2 bg-blue-50 text-blue-600 text-xs font-semibold rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              )}
            </section>

            {/* Why section */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
              <h2 className="text-xl font-bold text-gray-900">
                Why use {SITE_CONFIG.name} free tools?
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Browser-native tools execute directly in your V8 JavaScript engine for sub-millisecond
                results. All processing is local — your data never leaves your device, making these
                tools 100% GDPR-safe without any configuration.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Zap, color: '#F59E0B', label: 'Zero Server Latency', desc: 'Runs locally in your browser for instant results.' },
                  { icon: Lock, color: '#10B981', label: '100% Client Privacy', desc: 'Your data never leaves your device.' },
                  { icon: CheckCircle2, color: '#6366F1', label: 'Mobile & Desktop', desc: 'Responsive layouts with touch-friendly controls.' },
                ].map(({ icon: Icon, color, label, desc }) => (
                  <div key={label} className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1" style={{ color }}>
                      <Icon size={15} />
                      <span className="font-semibold text-sm text-gray-900">{label}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle size={18} className="text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-2">
                {faqs.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={faq.q} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight
                          size={16}
                          className={`text-gray-400 transition-transform duration-200 shrink-0 ml-4 ${isOpen ? 'rotate-90 text-blue-600' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Globe,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Search,
  Share2,
  Code2,
  HelpCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

interface MetaState {
  title: string;
  description: string;
  keywords: string;
  url: string;
  image: string;
  author: string;
  robots: string;
  type: string;
  twitterCard: string;
  twitterHandle: string;
  siteName: string;
  themeColor: string;
}

const INITIAL_STATE: MetaState = {
  title: 'ihatetools — Free Online Developer & Marketing Tools',
  description: '100% client-side, ultra-fast online utilities for developers, designers, and marketers. No signup, no tracking.',
  keywords: 'online tools, developer utilities, seo generator, qr code generator, formatters',
  url: 'https://ihatetools.online',
  image: 'https://ihatetools.online/og-image.png',
  author: 'ihatetools Team',
  robots: 'index, follow',
  type: 'website',
  twitterCard: 'summary_large_image',
  twitterHandle: '@ihatetools',
  siteName: 'ihatetools',
  themeColor: '#2563EB',
};

export function MetaTagGeneratorTool() {
  const { trigger } = useWebHaptics();
  const [form, setForm] = useState<MetaState>(INITIAL_STATE);
  const [copied, setCopied] = useState(false);
  const [activePreview, setActivePreview] = useState<'google' | 'social'>('google');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const update = (key: keyof MetaState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    try { trigger?.(); } catch {}
    setForm(INITIAL_STATE);
    toast.info('Reset to default values');
  };

  const handleClear = () => {
    try { trigger?.(); } catch {}
    setForm({
      title: '',
      description: '',
      keywords: '',
      url: '',
      image: '',
      author: '',
      robots: 'index, follow',
      type: 'website',
      twitterCard: 'summary_large_image',
      twitterHandle: '',
      siteName: '',
      themeColor: '#2563EB',
    });
    toast.info('Form cleared');
  };

  const generatedCode = useMemo(() => {
    const lines: string[] = [
      '<!-- Primary Meta Tags -->',
      `<title>${form.title || 'Your Page Title'}</title>`,
      `<meta name="title" content="${form.title}">`,
      `<meta name="description" content="${form.description}">`,
    ];

    if (form.keywords) {
      lines.push(`<meta name="keywords" content="${form.keywords}">`);
    }
    if (form.author) {
      lines.push(`<meta name="author" content="${form.author}">`);
    }
    if (form.robots) {
      lines.push(`<meta name="robots" content="${form.robots}">`);
    }
    if (form.themeColor) {
      lines.push(`<meta name="theme-color" content="${form.themeColor}">`);
    }
    if (form.url) {
      lines.push(`<link rel="canonical" href="${form.url}">`);
    }

    lines.push('');
    lines.push('<!-- Open Graph / Facebook -->');
    lines.push(`<meta property="og:type" content="${form.type}">`);
    if (form.url) lines.push(`<meta property="og:url" content="${form.url}">`);
    if (form.siteName) lines.push(`<meta property="og:site_name" content="${form.siteName}">`);
    lines.push(`<meta property="og:title" content="${form.title}">`);
    lines.push(`<meta property="og:description" content="${form.description}">`);
    if (form.image) lines.push(`<meta property="og:image" content="${form.image}">`);

    lines.push('');
    lines.push('<!-- Twitter Cards -->');
    lines.push(`<meta name="twitter:card" content="${form.twitterCard}">`);
    if (form.twitterHandle) lines.push(`<meta name="twitter:creator" content="${form.twitterHandle}">`);
    if (form.url) lines.push(`<meta name="twitter:url" content="${form.url}">`);
    lines.push(`<meta name="twitter:title" content="${form.title}">`);
    lines.push(`<meta name="twitter:description" content="${form.description}">`);
    if (form.image) lines.push(`<meta name="twitter:image" content="${form.image}">`);

    return lines.join('\n');
  }, [form]);

  const handleCopy = async () => {
    try { trigger?.(); } catch {}
    await navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    toast.success('Meta tags copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const parsedDomain = useMemo(() => {
    try {
      if (!form.url) return 'yourwebsite.com';
      const u = new URL(form.url.startsWith('http') ? form.url : `https://${form.url}`);
      return u.hostname;
    } catch {
      return 'yourwebsite.com';
    }
  }, [form.url]);

  const faqs = [
    {
      q: 'What are HTML meta tags and why do they matter?',
      a: 'Meta tags are HTML elements placed inside the <head> of a webpage. They provide search engines like Google and social media platforms like X, Facebook, and LinkedIn with vital context about your page content, controlling snippets, titles, and preview cards.',
    },
    {
      q: 'What is the optimal length for title and meta description?',
      a: 'Google typically displays the first 50–60 characters of a title tag and 150–160 characters of a meta description. Staying within these limits prevents your snippets from being truncated in search results.',
    },
    {
      q: 'What is Open Graph and Twitter Card markup?',
      a: 'Open Graph (og:) tags dictate how your link looks when shared on Facebook, LinkedIn, WhatsApp, and Slack. Twitter Card tags provide dedicated formatting specifically for posts on X (Twitter).',
    },
    {
      q: 'Where do I paste these generated tags in my project?',
      a: 'Paste them inside the <head> section of your HTML document, or into your CMS template (WordPress, Shopify, Webflow) or framework layout (Next.js, Astro, Remix).',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <Link href="/tools" className="hover:text-blue-600 transition-colors">Tools</Link>
          <ChevronRight size={13} />
          <span className="text-slate-900 font-medium">Meta Tag Generator</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
                <Globe size={13} />
                SEO &amp; Social Previews
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Meta Tag Generator
              </h1>
              <p className="text-slate-500 text-sm mt-1 max-w-2xl">
                Generate clean, Google-friendly SEO meta tags, Facebook Open Graph, and Twitter Cards with real-time SERP and social share previews.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Sparkles size={14} className="text-blue-600" />
                Reset Sample
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <RotateCcw size={14} />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Inputs Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary SEO info card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Search size={16} className="text-blue-600" />
                Primary SEO Tags
              </h2>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-700">Page Title *</label>
                    <span className={`text-[11px] ${form.title.length > 60 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                      {form.title.length} / 60 chars
                    </span>
                  </div>
                  <input aria-label="Page Title"
                    type="text"
                    value={form.title}
                    onChange={(e) => update('title', e.target.value)}
                    placeholder="Enter descriptive page title..."
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-700">Meta Description *</label>
                    <span className={`text-[11px] ${form.description.length > 160 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                      {form.description.length} / 160 chars
                    </span>
                  </div>
                  <textarea aria-label="Meta Description"
                    rows={3}
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    placeholder="Brief summary of your page for search engines..."
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                  />
                </div>

                {/* Keywords & Author */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Keywords (comma-separated)</label>
                    <input aria-label="Keywords (comma-separated)"
                      type="text"
                      value={form.keywords}
                      onChange={(e) => update('keywords', e.target.value)}
                      placeholder="e.g. tools, developer, online"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Author Name</label>
                    <input aria-label="Author Name"
                      type="text"
                      value={form.author}
                      onChange={(e) => update('author', e.target.value)}
                      placeholder="e.g. John Doe / Team"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                {/* Canonical URL & Robots */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Canonical URL</label>
                    <input aria-label="Canonical URL"
                      type="url"
                      value={form.url}
                      onChange={(e) => update('url', e.target.value)}
                      placeholder="https://example.com/page"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Robots Directive</label>
                    <select aria-label="Robots Directive"
                      value={form.robots}
                      onChange={(e) => update('robots', e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    >
                      <option value="index, follow">index, follow (Default / Recommended)</option>
                      <option value="noindex, follow">noindex, follow</option>
                      <option value="index, nofollow">index, nofollow</option>
                      <option value="noindex, nofollow">noindex, nofollow</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Share & Open Graph card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Share2 size={16} className="text-indigo-600" />
                Social Previews (Open Graph &amp; Twitter)
              </h2>

              <div className="space-y-4">
                {/* OG Image URL */}
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">OG Image URL (1200x630 recommended)</label>
                  <input aria-label="OG Image URL (1200x630 recommended)"
                    type="url"
                    value={form.image}
                    onChange={(e) => update('image', e.target.value)}
                    placeholder="https://example.com/og-image.png"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Site Name</label>
                    <input aria-label="Site Name"
                      type="text"
                      value={form.siteName}
                      onChange={(e) => update('siteName', e.target.value)}
                      placeholder="e.g. ihatetools"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Page Type</label>
                    <select aria-label="Page Type"
                      value={form.type}
                      onChange={(e) => update('type', e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    >
                      <option value="website">website</option>
                      <option value="article">article</option>
                      <option value="product">product</option>
                      <option value="profile">profile</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Twitter Card Style</label>
                    <select aria-label="Twitter Card Style"
                      value={form.twitterCard}
                      onChange={(e) => update('twitterCard', e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    >
                      <option value="summary_large_image">summary_large_image (Large Card)</option>
                      <option value="summary">summary (Compact Card)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Twitter Creator / Handle</label>
                    <input aria-label="Twitter Creator / Handle"
                      type="text"
                      value={form.twitterHandle}
                      onChange={(e) => update('twitterHandle', e.target.value)}
                      placeholder="@yourhandle"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Previews + Code Output (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Preview Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Live Preview</span>
                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setActivePreview('google')}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      activePreview === 'google'
                        ? 'bg-white text-blue-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Google SERP
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePreview('social')}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      activePreview === 'social'
                        ? 'bg-white text-blue-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Social Card
                  </button>
                </div>
              </div>

              {activePreview === 'google' ? (
                /* Google SERP Preview */
                <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1.5 font-sans">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                      {parsedDomain.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-xs text-slate-800 font-medium truncate">
                      {form.siteName || parsedDomain}
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {form.url || `https://${parsedDomain}`}
                  </div>
                  <div className="text-base text-blue-800 font-medium hover:underline cursor-pointer line-clamp-1 leading-snug">
                    {form.title || 'Page Title Appears Here'}
                  </div>
                  <div className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {form.description || 'Provide a meta description to preview how your search result summary will appear to prospective visitors.'}
                  </div>
                </div>
              ) : (
                /* Social Card Preview */
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  <div className="h-36 bg-gradient-to-tr from-slate-200 to-slate-100 flex items-center justify-center text-slate-400 text-xs relative overflow-hidden">
                    {form.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={form.image}
                        alt="OG Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : null}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-400">
                      <span className="bg-black/50 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-xs">
                        1200 x 630 Preview
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-white space-y-1">
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block tracking-wider">
                      {parsedDomain}
                    </span>
                    <h3 className="text-xs font-bold text-slate-900 line-clamp-1">
                      {form.title || 'Your Title Goes Here'}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2">
                      {form.description || 'Description snippet shown on social media.'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Generated Code Output */}
            <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-lg border border-slate-800">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200">Generated HTML Tags</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  {copied ? <Check size={13} className="text-white" /> : <Copy size={13} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>

              <div className="relative">
                <pre className="text-xs text-emerald-400 font-mono overflow-x-auto p-3 bg-slate-950/80 rounded-xl max-h-96 leading-relaxed">
                  <code>{generatedCode}</code>
                </pre>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={13} className="text-blue-400" />
                  Paste in your document &lt;head&gt;
                </span>
                <span>{generatedCode.split('\n').length} lines</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-4xl mx-auto shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <HelpCircle size={20} className="text-blue-600" />
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:bg-slate-50 transition-colors text-sm"
                >
                  <span>{faq.q}</span>
                  <ChevronRight
                    size={16}
                    className={`text-slate-400 transition-transform ${openFaq === idx ? 'rotate-90' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


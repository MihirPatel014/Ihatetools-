'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Code,
  Copy,
  Check,
  Plus,
  Trash2,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  FileQuestion,
  FileText,
  Building2,
  Laptop,
  Layers,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

type SchemaType = 'faq' | 'article' | 'organization' | 'software' | 'breadcrumb';

interface FaqItem {
  question: string;
  answer: string;
}

interface BreadcrumbStep {
  name: string;
  url: string;
}

export function SchemaGeneratorTool() {
  const { trigger } = useWebHaptics();
  const [activeType, setActiveType] = useState<SchemaType>('faq');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // FAQ Schema State
  const [faqs, setFaqs] = useState<FaqItem[]>([
    {
      question: 'Is ihatetools completely free to use?',
      answer: 'Yes, every tool on ihatetools is 100% free with unlimited usage and zero signup required.',
    },
    {
      question: 'Does ihatetools store or upload my files?',
      answer: 'No. All processing occurs locally inside your web browser. Nothing is ever sent to any remote server.',
    },
  ]);

  // Article Schema State
  const [article, setArticle] = useState({
    headline: '10 Essential Developer Tools to Boost Productivity in 2026',
    description: 'A comprehensive guide to modern browser-native utilities and formatting tools.',
    author: 'Alex River',
    publisher: 'ihatetools Media',
    datePublished: '2026-10-15',
    url: 'https://ihatetools.online/blog/developer-productivity',
    image: 'https://ihatetools.online/og-image.png',
  });

  // Organization Schema State
  const [org, setOrg] = useState({
    name: 'ihatetools',
    url: 'https://ihatetools.online',
    logo: 'https://ihatetools.online/logo.png',
    description: 'Provider of private, browser-based online tools and utilities.',
    email: 'contact@ihatetools.online',
    sameAs: 'https://twitter.com/ihatetools\nhttps://github.com/MihirPatel014/Ihatetools-',
  });

  // SoftwareApplication Schema State
  const [software, setSoftware] = useState({
    name: 'ihatetools Web Utilities',
    operatingSystem: 'All Modern Web Browsers',
    applicationCategory: 'UtilitiesApplication',
    price: '0',
    currency: 'USD',
    description: 'Comprehensive suite of free developer and marketer web utilities.',
    url: 'https://ihatetools.online',
  });

  // Breadcrumb Schema State
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbStep[]>([
    { name: 'Home', url: 'https://ihatetools.online' },
    { name: 'Developer Tools', url: 'https://ihatetools.online/tools?category=developer-tools' },
    { name: 'JSON Formatter', url: 'https://ihatetools.online/tools/json-formatter' },
  ]);

  // FAQ handlers
  const addFaq = () => {
    try { trigger?.(); } catch {}
    setFaqs((prev) => [...prev, { question: '', answer: '' }]);
  };
  const updateFaq = (idx: number, field: keyof FaqItem, val: string) => {
    setFaqs((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };
  const removeFaq = (idx: number) => {
    try { trigger?.(); } catch {}
    if (faqs.length <= 1) {
      toast.error('You need at least one FAQ item');
      return;
    }
    setFaqs((prev) => prev.filter((_, i) => i !== idx));
  };

  // Breadcrumb handlers
  const addBreadcrumb = () => {
    try { trigger?.(); } catch {}
    setBreadcrumbs((prev) => [...prev, { name: '', url: '' }]);
  };
  const updateBreadcrumb = (idx: number, field: keyof BreadcrumbStep, val: string) => {
    setBreadcrumbs((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };
  const removeBreadcrumb = (idx: number) => {
    try { trigger?.(); } catch {}
    if (breadcrumbs.length <= 1) {
      toast.error('You need at least one breadcrumb item');
      return;
    }
    setBreadcrumbs((prev) => prev.filter((_, i) => i !== idx));
  };

  // Generate JSON-LD object
  const schemaJson = useMemo(() => {
    if (activeType === 'faq') {
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs
          .filter((f) => f.question.trim() && f.answer.trim())
          .map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
      };
    }

    if (activeType === 'article') {
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        image: article.image || undefined,
        datePublished: article.datePublished,
        author: {
          '@type': 'Person',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: article.publisher,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': article.url,
        },
      };
    }

    if (activeType === 'organization') {
      const sameAsArr = org.sameAs
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: org.name,
        url: org.url,
        logo: org.logo || undefined,
        description: org.description,
        email: org.email || undefined,
        sameAs: sameAsArr.length > 0 ? sameAsArr : undefined,
      };
    }

    if (activeType === 'software') {
      return {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: software.name,
        operatingSystem: software.operatingSystem,
        applicationCategory: software.applicationCategory,
        description: software.description,
        url: software.url,
        offers: {
          '@type': 'Offer',
          price: software.price,
          priceCurrency: software.currency,
        },
      };
    }

    if (activeType === 'breadcrumb') {
      return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs
          .filter((b) => b.name.trim() && b.url.trim())
          .map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            item: b.url,
          })),
      };
    }

    return {};
  }, [activeType, faqs, article, org, software, breadcrumbs]);

  const jsonString = useMemo(() => {
    return JSON.stringify(schemaJson, null, 2);
  }, [schemaJson]);

  const htmlOutput = useMemo(() => {
    return `<script type="application/ld+json">\n${jsonString}\n</script>`;
  }, [jsonString]);

  const handleCopy = async () => {
    try { trigger?.(); } catch {}
    await navigator.clipboard.writeText(htmlOutput);
    setCopied(true);
    toast.success('JSON-LD schema script copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPureJson = async () => {
    try { trigger?.(); } catch {}
    await navigator.clipboard.writeText(jsonString);
    toast.success('Pure JSON copied to clipboard!');
  };

  const toolFaqs = [
    {
      q: 'What is Schema.org JSON-LD structured data?',
      a: 'JSON-LD (JavaScript Object Notation for Linked Data) is Google’s recommended format for structured data. It gives search crawlers explicit signals about the meaning and context of a page, enabling rich snippets, FAQs, and knowledge panels.',
    },
    {
      q: 'How does FAQ schema help my SEO?',
      a: 'FAQ schema lets your questions and answers appear directly under your Google search listing in expandable accordion cards, drastically increasing your search real estate and click-through rates (CTR).',
    },
    {
      q: 'Where do I put this JSON-LD script?',
      a: 'Paste the generated <script type="application/ld+json"> tag into the <head> or anywhere in the <body> of your webpage. In Next.js, place it inside <head> or return it inside your page JSX.',
    },
    {
      q: 'How do I test if my schema is valid?',
      a: 'Copy the output and paste it into Google’s official Rich Results Test (search.google.com/test/rich-results) or Schema Markup Validator (validator.schema.org).',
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
          <span className="text-slate-900 font-medium">Schema JSON-LD Builder</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Code size={13} />
            Google Rich Results Markup
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Schema JSON-LD Builder
          </h1>
          <p className="text-slate-500 text-sm mt-1 max-w-2xl">
            Create validated, Google-compliant structured data markup for FAQs, Articles, Organizations, Software, and Breadcrumbs with one-click copy.
          </p>
        </div>

        {/* Schema Type Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          {[
            { id: 'faq', label: 'FAQ Schema', icon: FileQuestion },
            { id: 'article', label: 'Article / Blog', icon: FileText },
            { id: 'organization', label: 'Organization', icon: Building2 },
            { id: 'software', label: 'Software App', icon: Laptop },
            { id: 'breadcrumb', label: 'Breadcrumbs', icon: Layers },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  try { trigger?.(); } catch {}
                  setActiveType(tab.id as SchemaType);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              {/* FAQ Schema Form */}
              {activeType === 'faq' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">FAQ Questions &amp; Answers</h2>
                      <p className="text-xs text-slate-500">Each Q&amp;A pair renders as a Google rich expandable snippet.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addFaq}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Plus size={14} />
                      Add Question
                    </button>
                  </div>

                  <div className="space-y-4">
                    {faqs.map((item, idx) => (
                      <div key={idx} className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl space-y-3 relative group">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-blue-600">Question #{idx + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeFaq(idx)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
                            title="Delete question"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <input aria-label="SchemaGenerator text"
                          type="text"
                          value={item.question}
                          onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                          placeholder="e.g. Is ihatetools free to use?"
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-medium"
                        />
                        <textarea aria-label="SchemaGenerator textarea"
                          rows={2}
                          value={item.answer}
                          onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                          placeholder="Provide the answer here..."
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Article Schema Form */}
              {activeType === 'article' && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                    Article &amp; Blog Post Properties
                  </h2>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Headline / Article Title *</label>
                    <input aria-label="Headline / Article Title"
                      type="text"
                      value={article.headline}
                      onChange={(e) => setArticle({ ...article, headline: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Description / Summary</label>
                    <textarea aria-label="Description / Summary"
                      rows={2}
                      value={article.description}
                      onChange={(e) => setArticle({ ...article, description: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Author Name</label>
                      <input aria-label="Author Name"
                        type="text"
                        value={article.author}
                        onChange={(e) => setArticle({ ...article, author: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Publisher Name</label>
                      <input aria-label="Publisher Name"
                        type="text"
                        value={article.publisher}
                        onChange={(e) => setArticle({ ...article, publisher: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Date Published</label>
                      <input aria-label="Date Published"
                        type="date"
                        value={article.datePublished}
                        onChange={(e) => setArticle({ ...article, datePublished: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Article URL</label>
                      <input aria-label="Article URL"
                        type="url"
                        value={article.url}
                        onChange={(e) => setArticle({ ...article, url: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Image / Thumbnail URL</label>
                    <input aria-label="Image / Thumbnail URL"
                      type="url"
                      value={article.image}
                      onChange={(e) => setArticle({ ...article, image: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>
              )}

              {/* Organization Schema Form */}
              {activeType === 'organization' && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                    Organization &amp; Brand Details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Organization Name *</label>
                      <input aria-label="Organization Name"
                        type="text"
                        value={org.name}
                        onChange={(e) => setOrg({ ...org, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Official Website URL *</label>
                      <input aria-label="Official Website URL"
                        type="url"
                        value={org.url}
                        onChange={(e) => setOrg({ ...org, url: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Logo URL</label>
                      <input aria-label="Logo URL"
                        type="url"
                        value={org.logo}
                        onChange={(e) => setOrg({ ...org, logo: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Contact Email</label>
                      <input aria-label="Contact Email"
                        type="email"
                        value={org.email}
                        onChange={(e) => setOrg({ ...org, email: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Description</label>
                    <textarea aria-label="Description"
                      rows={2}
                      value={org.description}
                      onChange={(e) => setOrg({ ...org, description: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Social Profiles (sameAs - one per line)</label>
                    <textarea aria-label="Social Profiles (sameAs - one per line)"
                      rows={3}
                      value={org.sameAs}
                      onChange={(e) => setOrg({ ...org, sameAs: e.target.value })}
                      placeholder="https://twitter.com/yourbrand&#10;https://github.com/yourbrand"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-mono text-xs resize-none"
                    />
                  </div>
                </div>
              )}

              {/* SoftwareApplication Schema Form */}
              {activeType === 'software' && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                    Software Application Properties
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Application Name *</label>
                      <input aria-label="Application Name"
                        type="text"
                        value={software.name}
                        onChange={(e) => setSoftware({ ...software, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Application Category</label>
                      <select aria-label="Application Category"
                        value={software.applicationCategory}
                        onChange={(e) => setSoftware({ ...software, applicationCategory: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      >
                        <option value="UtilitiesApplication">UtilitiesApplication</option>
                        <option value="DeveloperApplication">DeveloperApplication</option>
                        <option value="BusinessApplication">BusinessApplication</option>
                        <option value="SecurityApplication">SecurityApplication</option>
                        <option value="BrowserApplication">BrowserApplication</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Operating System</label>
                      <input aria-label="Operating System"
                        type="text"
                        value={software.operatingSystem}
                        onChange={(e) => setSoftware({ ...software, operatingSystem: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Application URL</label>
                      <input aria-label="Application URL"
                        type="url"
                        value={software.url}
                        onChange={(e) => setSoftware({ ...software, url: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Price (0 for free)</label>
                      <input aria-label="Price (0 for free)"
                        type="text"
                        value={software.price}
                        onChange={(e) => setSoftware({ ...software, price: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Currency Code</label>
                      <input aria-label="Currency Code"
                        type="text"
                        value={software.currency}
                        onChange={(e) => setSoftware({ ...software, currency: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Description</label>
                    <textarea aria-label="Description"
                      rows={2}
                      value={software.description}
                      onChange={(e) => setSoftware({ ...software, description: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Breadcrumb Schema Form */}
              {activeType === 'breadcrumb' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Breadcrumb Navigation Steps</h2>
                      <p className="text-xs text-slate-500">Defines hierarchical navigation trail for Google SERP.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addBreadcrumb}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Plus size={14} />
                      Add Step
                    </button>
                  </div>

                  <div className="space-y-3">
                    {breadcrumbs.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50/70 border border-slate-200 rounded-xl">
                        <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <input aria-label="SchemaGenerator text"
                          type="text"
                          value={step.name}
                          onChange={(e) => updateBreadcrumb(idx, 'name', e.target.value)}
                          placeholder="Label (e.g. Home)"
                          className="w-1/3 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                        />
                        <input aria-label="SchemaGenerator url"
                          type="url"
                          value={step.url}
                          onChange={(e) => updateBreadcrumb(idx, 'url', e.target.value)}
                          placeholder="https://example.com/step"
                          className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                        />
                        <button
                          type="button"
                          onClick={() => removeBreadcrumb(idx)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Code Output Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-lg border border-slate-800">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Code size={16} className="text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200">Ready-to-Paste JSON-LD</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyPureJson}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                  >
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    {copied ? <Check size={13} className="text-white" /> : <Copy size={13} />}
                    {copied ? 'Copied!' : 'Copy Script'}
                  </button>
                </div>
              </div>

              <div className="relative">
                <pre className="text-xs text-emerald-400 font-mono overflow-x-auto p-3.5 bg-slate-950/80 rounded-xl max-h-[460px] leading-relaxed">
                  <code>{htmlOutput}</code>
                </pre>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  Valid Schema.org syntax
                </span>
                <a
                  href="https://search.google.com/test/rich-results"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                >
                  Test on Google <ExternalLink size={11} />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">How to install</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                Paste the generated code into the <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded">&lt;head&gt;</code> section of your HTML, or embed it directly in your Next.js / Astro / WordPress page.
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
                <ShieldCheck size={14} />
                100% Free &amp; Client-Side Generated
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
            {toolFaqs.map((faq, idx) => (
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


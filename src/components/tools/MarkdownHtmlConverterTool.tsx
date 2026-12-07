'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { FileCode, ChevronRight, Copy, Check, ArrowLeftRight } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

function markdownToHtml(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inList = false;
  let inCode = false;

  const inline = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(inCode ? '</code></pre>' : '<pre><code>');
      inCode = !inCode;
      continue;
    }
    if (inCode) {
      out.push(line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      if (inList) { out.push('</ul>'); inList = false; }
      const lvl = h[1].length;
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
      continue;
    }
    const li = line.match(/^[-*+]\s+(.*)$/);
    if (li) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`  <li>${inline(li[1])}</li>`);
      continue;
    }
    if (inList && !line.trim()) {
      out.push('</ul>');
      inList = false;
      continue;
    }
    if (line.trim().startsWith('> ')) {
      out.push(`<blockquote>${inline(line.trim().slice(2))}</blockquote>`);
      continue;
    }
    if (line.trim()) {
      out.push(`<p>${inline(line.trim())}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  if (inCode) out.push('</code></pre>');
  return out.join('\n');
}

function htmlToMarkdown(html: string): string {
  return html
    .replace(/\r\n/g, '\n')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, '*$1*')
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<\/?(?:ul|ol)[^>]*>/gi, '\n')
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, '> $1\n\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, '$1\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function MarkdownHtmlConverterTool() {
  const [mode, setMode] = useState<'md2html' | 'html2md'>('md2html');
  const [input, setInput] = useState<string>(
    '# Hello Developer\n\nConvert **Markdown** to clean *HTML* and back.\n\n- Fast\n- Client-side\n- [Visit ihatetools](https://www.ihatetools.online)'
  );
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () => (mode === 'md2html' ? markdownToHtml(input) : htmlToMarkdown(input)),
    [input, mode]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      trackToolUse('markdown_html_converter', 'developer-tools');
      trackCopyResult('markdown_html_converter');
      toast.success('Copied output');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=developer-tools" className="hover:text-gray-900">Developer Tools</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Markdown &amp; HTML Converter</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <FileCode className="w-3.5 h-3.5" />
            <span>Bidirectional Converter</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Markdown to HTML &amp; HTML to Markdown
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Convert Markdown into clean semantic HTML or convert HTML markup back into readable Markdown locally.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-gray-100 p-1">
              <button
                type="button"
                onClick={() => setMode('md2html')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer ${
                  mode === 'md2html' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                Markdown → HTML
              </button>
              <button
                type="button"
                onClick={() => setMode('html2md')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer ${
                  mode === 'html2md' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                HTML → Markdown
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setInput(output);
                setMode((m) => (m === 'md2html' ? 'html2md' : 'md2html'));
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Swap
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="md-html-in" className="block text-sm font-medium text-gray-700 mb-1.5">
                {mode === 'md2html' ? 'Markdown Input' : 'HTML Input'}
              </label>
              <textarea
                id="md-html-in"
                rows={12}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-gray-300 font-mono text-sm text-gray-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="md-html-out" className="block text-sm font-medium text-gray-700">
                  {mode === 'md2html' ? 'HTML Output' : 'Markdown Output'}
                </label>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:text-sky-700 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <textarea
                id="md-html-out"
                rows={12}
                readOnly
                value={output}
                className="w-full p-3.5 rounded-xl border border-gray-200 bg-gray-50 font-mono text-sm text-gray-900 outline-none"
              />
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Convert Between Markdown and HTML"
          steps={[
            { title: 'Select Direction', description: 'Choose Markdown → HTML or HTML → Markdown.' },
            { title: 'Paste Your Content', description: 'Headings, bold/italic text, code blocks, links, blockquotes, and lists convert instantly.' },
            { title: 'Copy Clean Output', description: 'Copy the converted markup with one click.' },
          ]}
          tipsTitle="Clean Markup Tips"
          tips={[
            'Use fenced code blocks (```) in Markdown for multi-line code snippets.',
            'HTML → Markdown strips wrapper tags while preserving headings, links, emphasis, and lists.',
            'Great for migrating CMS articles, READMEs, and documentation.',
            'Zero data leaves your browser.',
          ]}
          faqs={[
            {
              question: 'Does this support both Markdown to HTML and HTML to Markdown?',
              answer: 'Yes, use the toggle at the top or click Swap to convert in either direction.',
            },
            {
              question: 'Is any input uploaded to a server?',
              answer: 'No, all parsing and conversion run locally in your browser.',
            },
          ]}
          relatedTools={[
            { name: 'JSON Formatter', href: '/tools/json-formatter', description: 'Format and validate JSON payloads.' },
            { name: 'URL Encoder', href: '/tools/url-encoder-decoder', description: 'Encode and decode URLs.' },
            { name: 'Text Cleaner', href: '/tools/text-cleaner', description: 'Strip HTML and clean whitespace.' },
            { name: 'Meta Tag Generator', href: '/tools/meta-tag-generator', description: 'Generate SEO & Open Graph tags.' },
          ]}
        />
      </div>
    </div>
  );
}

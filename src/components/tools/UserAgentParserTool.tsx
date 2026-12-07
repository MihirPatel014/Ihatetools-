'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MonitorSmartphone, ChevronRight, Copy, Check, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

function parseUserAgent(ua: string) {
  const s = ua.trim();
  const isBot = /bot|crawl|spider|slurp|googlebot|bingbot|yandex/i.test(s);

  let browser = 'Unknown';
  let browserVersion = '';
  const browserChecks: Array<[string, RegExp]> = [
    ['Edge', /Edg(?:e|A|iOS)?\/([\d.]+)/],
    ['Opera', /(?:OPR|Opera)\/([\d.]+)/],
    ['Chrome', /Chrome\/([\d.]+)/],
    ['Firefox', /Firefox\/([\d.]+)/],
    ['Safari', /Version\/([\d.]+).*Safari/],
  ];
  for (const [name, rx] of browserChecks) {
    const m = s.match(rx);
    if (m) {
      browser = name;
      browserVersion = m[1];
      break;
    }
  }

  let engine = 'Unknown';
  if (/AppleWebKit/i.test(s)) engine = /Chrome|Edg|OPR/.test(s) ? 'Blink' : 'WebKit';
  else if (/Gecko\//i.test(s) && /Firefox/i.test(s)) engine = 'Gecko';

  let os = 'Unknown';
  if (/Windows NT 10\.0/i.test(s)) os = 'Windows 10 / 11';
  else if (/Windows NT/i.test(s)) os = 'Windows';
  else if (/Android\s([\d.]+)/i.test(s)) os = `Android ${s.match(/Android\s([\d.]+)/i)?.[1] ?? ''}`.trim();
  else if (/iPhone OS ([\d_]+)/i.test(s)) os = `iOS ${(s.match(/iPhone OS ([\d_]+)/i)?.[1] ?? '').replace(/_/g, '.')}`;
  else if (/Mac OS X ([\d_]+)/i.test(s)) os = `macOS ${(s.match(/Mac OS X ([\d_]+)/i)?.[1] ?? '').replace(/_/g, '.')}`;
  else if (/Linux/i.test(s)) os = 'Linux';

  let device = 'Desktop';
  if (isBot) device = 'Bot / Crawler';
  else if (/iPad|Tablet/i.test(s)) device = 'Tablet';
  else if (/Mobile|iPhone|Android/i.test(s)) device = 'Mobile';

  return { browser, browserVersion, engine, os, device, isBot };
}

export function UserAgentParserTool() {
  const [ua, setUa] = useState<string>(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  );
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => parseUserAgent(ua), [ua]);

  const detectMine = () => {
    if (typeof navigator !== 'undefined') {
      setUa(navigator.userAgent);
      trackToolUse('user_agent_parser', 'developer-tools');
      toast.success('Loaded your current browser User-Agent');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(parsed, null, 2));
      setCopied(true);
      trackCopyResult('user_agent_parser');
      toast.success('Parsed JSON copied');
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
          <span className="text-gray-900 font-medium">User Agent Parser</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <MonitorSmartphone className="w-3.5 h-3.5" />
            <span>HTTP Header Inspector</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            User Agent Parser
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Parse any HTTP User-Agent header into browser name, version, rendering engine, operating system, and device type.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="ua-input" className="text-sm font-medium text-gray-700">
              User-Agent String
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={detectMine}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Detect My User-Agent
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                Copy JSON
              </button>
            </div>
          </div>

          <textarea
            id="ua-input"
            rows={3}
            value={ua}
            onChange={(e) => setUa(e.target.value)}
            className="w-full p-3.5 rounded-xl border border-gray-300 font-mono text-sm text-gray-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {[
              { label: 'Browser', value: `${parsed.browser} ${parsed.browserVersion}`.trim() },
              { label: 'Engine', value: parsed.engine },
              { label: 'Operating System', value: parsed.os },
              { label: 'Device Type', value: parsed.device },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-xs text-gray-500">{item.label}</div>
                <div className="text-base font-semibold text-gray-900 mt-1">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How User-Agent Parsing Works"
          steps={[
            { title: 'Paste Any User-Agent', description: 'Paste a User-Agent from server logs, analytics, or click Detect My User-Agent.' },
            { title: 'Inspect Extracted Fields', description: 'View browser, version, rendering engine, OS, and desktop/mobile/bot classification.' },
            { title: 'Export JSON Summary', description: 'Copy the structured JSON breakdown for debugging or documentation.' },
          ]}
          tipsTitle="User-Agent Tips"
          tips={[
            'Modern Chrome, Edge, and Opera all use the Blink rendering engine while keeping Safari/AppleWebKit tokens for compatibility.',
            'Search crawlers like Googlebot and Bingbot identify themselves in the User-Agent string.',
            'Never rely solely on User-Agent for security decisions since headers can be spoofed.',
            'Runs 100% client-side with zero logging.',
          ]}
          faqs={[
            {
              question: 'Why does Chrome User-Agent include Safari and Mozilla?',
              answer: 'Historical browser compatibility led browsers to include Mozilla/5.0 and Safari tokens so legacy servers would serve modern pages.',
            },
            {
              question: 'Can it detect search engine bots?',
              answer: 'Yes, common crawler tokens such as Googlebot, Bingbot, and spider/crawl signatures are flagged under Device Type.',
            },
          ]}
          relatedTools={[
            { name: 'URL Encoder', href: '/tools/url-encoder-decoder', description: 'Encode and decode URLs and query strings.' },
            { name: 'JWT Debugger', href: '/tools/jwt-debugger', description: 'Decode and inspect JWT tokens.' },
            { name: 'Nginx Config', href: '/tools/nginx-config-generator', description: 'Generate Nginx server blocks.' },
            { name: 'Regex Tester', href: '/tools/regex-tester', description: 'Test regular expressions live.' },
          ]}
        />
      </div>
    </div>
  );
}

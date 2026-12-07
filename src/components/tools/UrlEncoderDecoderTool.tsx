'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Link2, ChevronRight, Copy, Check, ArrowLeftRight, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

export function UrlEncoderDecoderTool() {
  const [input, setInput] = useState<string>(
    'https://www.ihatetools.online/tools?category=developer-tools&q=json formatter'
  );
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [encodeMode, setEncodeMode] = useState<'component' | 'full'>('component');
  const [copied, setCopied] = useState(false);

  const { output, error, queryParams } = useMemo(() => {
    let res = '';
    let errMsg = '';
    try {
      if (mode === 'encode') {
        res = encodeMode === 'component' ? encodeURIComponent(input) : encodeURI(input);
      } else {
        res = decodeURIComponent(input.replace(/\+/g, ' '));
      }
    } catch {
      errMsg = 'Invalid percent-encoded sequence in input.';
    }

    const params: Array<[string, string]> = [];
    try {
      const candidate = mode === 'decode' && res ? res : input;
      const url = new URL(candidate);
      url.searchParams.forEach((v, k) => params.push([k, v]));
    } catch {
      // Not a full URL; ignore query param table
    }

    return { output: res, error: errMsg, queryParams: params };
  }, [input, mode, encodeMode]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      trackToolUse('url_encoder_decoder', 'developer-tools');
      trackCopyResult('url_encoder_decoder');
      toast.success('Copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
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
          <span className="text-gray-900 font-medium">URL Encoder &amp; Decoder</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <Link2 className="w-3.5 h-3.5" />
            <span>Developer Utility · 100% Client-Side</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            URL Encoder &amp; Decoder
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Percent-encode or decode URLs, URI components, and query strings with automatic parameter inspection.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-gray-100 p-1">
              <button
                type="button"
                onClick={() => setMode('encode')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  mode === 'encode' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                Encode
              </button>
              <button
                type="button"
                onClick={() => setMode('decode')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  mode === 'decode' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
                }`}
              >
                Decode
              </button>
            </div>

            <div className="flex items-center gap-3">
              {mode === 'encode' && (
                <select
                  aria-label="Encoding scope"
                  value={encodeMode}
                  onChange={(e) => setEncodeMode(e.target.value as 'component' | 'full')}
                  className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-medium bg-white text-gray-700"
                >
                  <option value="component">encodeURIComponent (All Special Chars)</option>
                  <option value="full">encodeURI (Preserve URL Structure)</option>
                </select>
              )}
              <button
                type="button"
                onClick={() => {
                  if (output) {
                    setInput(output);
                    setMode((m) => (m === 'encode' ? 'decode' : 'encode'));
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                Swap
              </button>
              <button
                type="button"
                onClick={() => setInput('')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-1.5">
                Input
              </label>
              <textarea
                id="url-input"
                rows={7}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste URL or text here..."
                className="w-full p-3.5 rounded-xl border border-gray-300 font-mono text-sm text-gray-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="url-output" className="block text-sm font-medium text-gray-700">
                  Output
                </label>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!output}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:text-sky-700 disabled:opacity-40 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <textarea
                id="url-output"
                rows={7}
                readOnly
                value={error || output}
                className={`w-full p-3.5 rounded-xl border font-mono text-sm outline-none ${
                  error ? 'border-rose-300 bg-rose-50 text-rose-700' : 'border-gray-200 bg-gray-50 text-gray-900'
                }`}
              />
            </div>
          </div>

          {queryParams.length > 0 && (
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900 mb-2.5">Parsed Query Parameters</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-600">
                    <tr>
                      <th className="px-3.5 py-2 font-semibold">Key</th>
                      <th className="px-3.5 py-2 font-semibold">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {queryParams.map(([k, v], i) => (
                      <tr key={`${k}-${i}`}>
                        <td className="px-3.5 py-2 font-mono font-medium text-gray-900">{k}</td>
                        <td className="px-3.5 py-2 font-mono text-gray-700 break-all">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How URL Encoding & Decoding Works"
          steps={[
            {
              title: 'Paste URL or Text',
              description: 'Enter any raw URL, query parameter value, or percent-encoded string into the input box.',
            },
            {
              title: 'Choose Encode or Decode',
              description: 'Use encodeURIComponent for parameter values or encodeURI to preserve :// and ? delimiters.',
            },
            {
              title: 'Inspect & Copy Result',
              description: 'Copy the encoded/decoded string or inspect parsed query parameters in the table below.',
            },
          ]}
          tipsTitle="URL Encoding Best Practices"
          tips={[
            'Always use encodeURIComponent() when embedding user input inside query parameter values.',
            'Use encodeURI() when encoding an entire URL while keeping protocol and path separators intact.',
            'Spaces become %20 in standard percent-encoding and + in application/x-www-form-urlencoded forms.',
            'All encoding and decoding runs locally in your browser with zero data sent to servers.',
          ]}
          faqs={[
            {
              question: 'What is the difference between encodeURI and encodeURIComponent?',
              answer:
                'encodeURI preserves URL structural characters like :, /, ?, &, and =, whereas encodeURIComponent encodes those characters too — making it safe for query parameter values.',
            },
            {
              question: 'Why does decoding show an error on some strings?',
              answer:
                'A stray % sign not followed by two valid hex digits (like %20 or %2F) is invalid percent-encoding.',
            },
          ]}
          relatedTools={[
            { name: 'JSON Formatter', href: '/tools/json-formatter', description: 'Format and validate JSON payloads.' },
            { name: 'Base64 Converter', href: '/tools/base64-converter', description: 'Encode and decode Base64 strings.' },
            { name: 'JWT Debugger', href: '/tools/jwt-debugger', description: 'Decode and inspect JWT tokens.' },
            { name: 'User Agent Parser', href: '/tools/user-agent-parser', description: 'Parse browser & OS from UA strings.' },
          ]}
        />
      </div>
    </div>
  );
}

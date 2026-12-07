'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, ChevronRight, Copy, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

export function UnixTimestampTool() {
  const [nowSec, setNowSec] = useState<number>(0);
  const [epochInput, setEpochInput] = useState<string>('1796622000');
  const [dateInput, setDateInput] = useState<string>('2026-12-07T06:00');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const current = Math.floor(Date.now() / 1000);
    setNowSec(current);
    setEpochInput(String(current));
    setDateInput(new Date().toISOString().slice(0, 16));
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const parsedFromEpoch = useMemo(() => {
    const raw = Number(epochInput.trim());
    if (!epochInput.trim() || !Number.isFinite(raw)) return null;
    // Treat >= 1e12 as milliseconds
    const ms = Math.abs(raw) >= 1e12 ? raw : raw * 1000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return null;
    return {
      unit: Math.abs(raw) >= 1e12 ? 'Milliseconds' : 'Seconds',
      utc: d.toUTCString(),
      iso: d.toISOString(),
      local: d.toLocaleString(),
      seconds: Math.floor(d.getTime() / 1000),
      millis: d.getTime(),
    };
  }, [epochInput]);

  const parsedFromDate = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return null;
    return {
      seconds: Math.floor(d.getTime() / 1000),
      millis: d.getTime(),
      iso: d.toISOString(),
      utc: d.toUTCString(),
    };
  }, [dateInput]);

  const copyText = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      trackToolUse('unix_timestamp_converter', 'developer-tools');
      trackCopyResult('unix_timestamp_converter');
      toast.success('Copied to clipboard');
      setTimeout(() => setCopiedKey(null), 1800);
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
          <span className="text-gray-900 font-medium">Unix Timestamp Converter</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <Clock className="w-3.5 h-3.5" />
            <span>Live Epoch Clock · Seconds &amp; Milliseconds</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Unix Timestamp Converter
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Convert Unix epoch timestamps (seconds or milliseconds) to readable UTC, ISO 8601, and local dates — and
            convert human dates back to epoch timestamps.
          </p>
        </div>

        {/* Live Clock Banner */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Current Unix Epoch</div>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-gray-900 mt-0.5">{nowSec}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEpochInput(String(nowSec))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Use Current
            </button>
            <button
              type="button"
              onClick={() => copyText('now', String(nowSec))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium cursor-pointer"
            >
              {copiedKey === 'now' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              Copy Epoch
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Epoch -> Date */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Timestamp to Date</h2>
            <div>
              <label htmlFor="epoch-input" className="block text-sm font-medium text-gray-700 mb-1.5">
                Unix Timestamp (seconds or ms)
              </label>
              <input
                id="epoch-input"
                type="text"
                value={epochInput}
                onChange={(e) => setEpochInput(e.target.value)}
                placeholder="e.g. 1796622000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 font-mono text-sm text-gray-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            {parsedFromEpoch ? (
              <div className="space-y-2.5 text-sm pt-2 border-t border-gray-100">
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">Detected Unit</span>
                  <span className="font-medium text-gray-900">{parsedFromEpoch.unit}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">UTC</span>
                  <span className="font-mono text-gray-900 text-right">{parsedFromEpoch.utc}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">Local Time</span>
                  <span className="font-mono text-gray-900 text-right">{parsedFromEpoch.local}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">ISO 8601</span>
                  <button
                    type="button"
                    onClick={() => copyText('iso', parsedFromEpoch.iso)}
                    className="font-mono text-sky-600 hover:underline text-right cursor-pointer"
                  >
                    {parsedFromEpoch.iso}
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-rose-600">Enter a valid numeric Unix timestamp.</p>
            )}
          </div>

          {/* Date -> Epoch */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Date to Timestamp</h2>
            <div>
              <label htmlFor="date-input" className="block text-sm font-medium text-gray-700 mb-1.5">
                Local Date &amp; Time
              </label>
              <input
                id="date-input"
                type="datetime-local"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            {parsedFromDate && (
              <div className="space-y-2.5 text-sm pt-2 border-t border-gray-100">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-gray-500">Unix (Seconds)</span>
                  <button
                    type="button"
                    onClick={() => copyText('sec', String(parsedFromDate.seconds))}
                    className="font-mono font-semibold text-sky-600 hover:underline cursor-pointer"
                  >
                    {parsedFromDate.seconds}
                  </button>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-gray-500">Unix (Milliseconds)</span>
                  <button
                    type="button"
                    onClick={() => copyText('ms', String(parsedFromDate.millis))}
                    className="font-mono font-semibold text-sky-600 hover:underline cursor-pointer"
                  >
                    {parsedFromDate.millis}
                  </button>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">UTC</span>
                  <span className="font-mono text-gray-900 text-right">{parsedFromDate.utc}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Convert Unix Timestamps"
          steps={[
            {
              title: 'Paste an Epoch Value',
              description: 'Enter a 10-digit (seconds) or 13-digit (milliseconds) Unix timestamp to inspect its UTC, local, and ISO 8601 values.',
            },
            {
              title: 'Pick a Human Date',
              description: 'Use the date & time picker on the right to compute the exact Unix seconds and milliseconds.',
            },
            {
              title: 'Click to Copy',
              description: 'Click any timestamp or ISO string to copy it directly to your clipboard.',
            },
          ]}
          tipsTitle="Epoch Timestamp Tips for Developers"
          tips={[
            'Unix time counts seconds elapsed since 1970-01-01T00:00:00Z (UTC), ignoring leap seconds.',
            'JavaScript Date.now() returns milliseconds (13 digits), while Python time.time() and JWT exp claims use seconds (10 digits).',
            'Store timestamps in UTC/epoch in databases and format to the user timezone only in the UI.',
            'Click "Use Current" anytime to snapshot the live clock.',
          ]}
          faqs={[
            {
              question: 'How does the tool tell seconds apart from milliseconds?',
              answer:
                'Values with an absolute magnitude of 1,000,000,000,000 (1e12) or greater are automatically treated as milliseconds; smaller values are treated as seconds.',
            },
            {
              question: 'Are timestamps affected by daylight saving time?',
              answer: 'No. Unix timestamps are always anchored to UTC and never shift for daylight saving time.',
            },
          ]}
          relatedTools={[
            { name: 'JWT Debugger', href: '/tools/jwt-debugger', description: 'Inspect JWT exp & iat timestamps.' },
            { name: 'Cron Generator', href: '/tools/cron-expression-generator', description: 'Build 5-field cron schedules.' },
            { name: 'JSON Formatter', href: '/tools/json-formatter', description: 'Format and validate JSON payloads.' },
            { name: 'UUID Generator', href: '/tools/uuid-generator', description: 'Generate UUID v4 identifiers.' },
          ]}
        />
      </div>
    </div>
  );
}

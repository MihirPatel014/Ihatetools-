'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarClock, ChevronRight, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

const PRESETS = [
  { label: 'Every Minute', expr: '* * * * *' },
  { label: 'Every 5 Minutes', expr: '*/5 * * * *' },
  { label: 'Hourly', expr: '0 * * * *' },
  { label: 'Daily at Midnight', expr: '0 0 * * *' },
  { label: 'Weekdays 9:00 AM', expr: '0 9 * * 1-5' },
  { label: 'Monthly (1st at 00:00)', expr: '0 0 1 * *' },
];

function matchesField(field: string, value: number, min: number, max: number): boolean {
  if (field === '*') return true;
  return field.split(',').some((part) => {
    const [rangePart, stepStr] = part.split('/');
    const step = stepStr ? Math.max(1, parseInt(stepStr, 10) || 1) : 1;
    if (rangePart === '*') return (value - min) % step === 0;
    if (rangePart.includes('-')) {
      const [s, e] = rangePart.split('-').map((n) => parseInt(n, 10));
      if (Number.isNaN(s) || Number.isNaN(e)) return false;
      return value >= Math.max(min, s) && value <= Math.min(max, e) && (value - s) % step === 0;
    }
    const exact = parseInt(rangePart, 10);
    return !Number.isNaN(exact) && value === exact;
  });
}

function describeCron(parts: string[]): string {
  if (parts.length !== 5) return 'Invalid 5-field cron expression.';
  const [m, h, dom, mon, dow] = parts;
  if (parts.join(' ') === '* * * * *') return 'Runs every minute.';
  if (m.startsWith('*/') && h === '*' && dom === '*' && mon === '*' && dow === '*') {
    return `Runs every ${m.slice(2)} minutes.`;
  }
  const timePart =
    h === '*' && m === '0'
      ? 'At minute 0 of every hour'
      : h !== '*' && m !== '*'
        ? `At ${h.padStart(2, '0')}:${m.padStart(2, '0')}`
        : `At minute ${m}, hour ${h}`;
  const dayPart =
    dow === '1-5'
      ? 'Monday through Friday'
      : dow !== '*'
        ? `on weekday ${dow}`
        : dom !== '*'
          ? `on day ${dom} of the month`
          : 'every day';
  const monPart = mon === '*' ? '' : ` in month ${mon}`;
  return `${timePart}, ${dayPart}${monPart}.`;
}

export function CronExpressionTool() {
  const [expr, setExpr] = useState<string>('*/5 * * * *');
  const [copied, setCopied] = useState(false);
  const [nextRuns, setNextRuns] = useState<string[]>([]);

  const parts = useMemo(() => expr.trim().split(/\s+/), [expr]);
  const isValid = parts.length === 5 && parts.every((p) => /^[\d*,\-/]+$/.test(p));

  useEffect(() => {
    if (!isValid) {
      setNextRuns([]);
      return;
    }
    const [mF, hF, domF, monF, dowF] = parts;
    const runs: string[] = [];
    const cursor = new Date();
    cursor.setSeconds(0, 0);
    cursor.setMinutes(cursor.getMinutes() + 1);

    // Search up to 30 days ahead (43,200 minutes)
    for (let i = 0; i < 43200 && runs.length < 5; i++) {
      const m = cursor.getMinutes();
      const h = cursor.getHours();
      const dom = cursor.getDate();
      const mon = cursor.getMonth() + 1;
      const dow = cursor.getDay();

      if (
        matchesField(mF, m, 0, 59) &&
        matchesField(hF, h, 0, 23) &&
        matchesField(domF, dom, 1, 31) &&
        matchesField(monF, mon, 1, 12) &&
        matchesField(dowF, dow, 0, 6)
      ) {
        runs.push(cursor.toLocaleString());
      }
      cursor.setMinutes(cursor.getMinutes() + 1);
    }
    setNextRuns(runs);
  }, [isValid, parts]);

  const updatePart = (idx: number, val: string) => {
    const next = [...(parts.length === 5 ? parts : ['*', '*', '*', '*', '*'])];
    next[idx] = val || '*';
    setExpr(next.join(' '));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(expr.trim());
      setCopied(true);
      trackToolUse('cron_expression_generator', 'developer-tools');
      trackCopyResult('cron_expression_generator');
      toast.success('Cron expression copied');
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
          <span className="text-gray-900 font-medium">Cron Expression Generator</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>5-Field Crontab Builder</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Cron Expression Generator &amp; Tester
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Build and validate 5-field cron schedule expressions with human-readable summaries and next run previews.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="cron-expr" className="sr-only">Cron expression</label>
            <input
              id="cron-expr"
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              className="flex-1 min-w-[220px] px-4 py-3 rounded-xl border border-gray-300 font-mono text-xl font-bold text-center text-gray-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy Cron'}
            </button>
          </div>

          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm font-medium text-sky-900">
            {isValid ? describeCron(parts) : 'Enter 5 space-separated fields: minute hour day month weekday.'}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: 'Minute (0-59)', idx: 0 },
              { label: 'Hour (0-23)', idx: 1 },
              { label: 'Day (1-31)', idx: 2 },
              { label: 'Month (1-12)', idx: 3 },
              { label: 'Weekday (0-6)', idx: 4 },
            ].map((f) => (
              <div key={f.label}>
                <label htmlFor={`cron-part-${f.idx}`} className="block text-xs font-medium text-gray-600 mb-1">
                  {f.label}
                </label>
                <input
                  id={`cron-part-${f.idx}`}
                  type="text"
                  value={parts[f.idx] ?? '*'}
                  onChange={(e) => updatePart(f.idx, e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono text-sm text-center text-gray-900"
                />
              </div>
            ))}
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Common Presets</div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setExpr(p.expr)}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 hover:border-sky-300 hover:bg-sky-50 text-xs font-medium text-gray-700 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {nextRuns.length > 0 && (
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-sm font-semibold text-gray-900 mb-2">Next 5 Scheduled Runs (Local Time)</h2>
              <ul className="space-y-1.5 text-sm font-mono text-gray-700">
                {nextRuns.map((run, i) => (
                  <li key={`${run}-${i}`}>{run}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Build a 5-Field Cron Schedule"
          steps={[
            {
              title: 'Pick a Preset or Edit Fields',
              description: 'Start from a common preset like Every 5 Minutes or Weekdays 9:00 AM, or edit any of the 5 fields.',
            },
            {
              title: 'Verify the Next 5 Runs',
              description: 'Check the live human-readable summary and next 5 scheduled execution times.',
            },
            {
              title: 'Copy Into Crontab or CI',
              description: 'Copy the expression into Linux crontab, GitHub Actions, Kubernetes CronJobs, or Vercel Cron.',
            },
          ]}
          tipsTitle="Cron Syntax Quick Reference"
          tips={[
            '* matches every value; */5 means every 5 units (e.g., every 5 minutes).',
            'Use commas for lists (1,15) and hyphens for ranges (1-5 for Monday through Friday).',
            'Weekday 0 and 7 both represent Sunday in standard Unix crontab.',
            'Cloud schedulers like Vercel Cron and GitHub Actions evaluate cron expressions in UTC.',
          ]}
          faqs={[
            {
              question: 'What do the 5 stars in a cron expression mean?',
              answer: 'From left to right: Minute (0–59), Hour (0–23), Day of Month (1–31), Month (1–12), and Day of Week (0–6).',
            },
            {
              question: 'How do I run a job every weekday at 9:30 AM?',
              answer: 'Use 30 9 * * 1-5.',
            },
          ]}
          relatedTools={[
            { name: 'Unix Timestamp', href: '/tools/unix-timestamp-converter', description: 'Convert epoch timestamps to dates.' },
            { name: 'Nginx Config', href: '/tools/nginx-config-generator', description: 'Generate Nginx server blocks.' },
            { name: 'JSON Formatter', href: '/tools/json-formatter', description: 'Format and validate JSON.' },
            { name: 'Regex Tester', href: '/tools/regex-tester', description: 'Test regular expressions live.' },
          ]}
        />
      </div>
    </div>
  );
}

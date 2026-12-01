'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';
import {
  ChevronLeft,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
  List,
  AlignLeft,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

// ─── Country codes ────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code: '+1',   flag: '🇺🇸', name: 'US' },
  { code: '+44',  flag: '🇬🇧', name: 'UK' },
  { code: '+91',  flag: '🇮🇳', name: 'IN' },
  { code: '+61',  flag: '🇦🇺', name: 'AU' },
  { code: '+49',  flag: '🇩🇪', name: 'DE' },
  { code: '+33',  flag: '🇫🇷', name: 'FR' },
  { code: '+55',  flag: '🇧🇷', name: 'BR' },
  { code: '+81',  flag: '🇯🇵', name: 'JP' },
  { code: '+86',  flag: '🇨🇳', name: 'CN' },
  { code: '+971', flag: '🇦🇪', name: 'AE' },
];

const MAX_MSG_CHARS = 1000;

// ─── Helpers ──────────────────────────────────────────────────────────────────
function buildWaLink(dialCode: string, number: string, message: string): string {
  const digits = (dialCode + number).replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  if (!message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

async function copyToClipboard(text: string) {
  await navigator.clipboard.writeText(text);
}

// ─── QR Code placeholder ──────────────────────────────────────────────────────
function QrPlaceholder({ url }: { url: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-40 h-40 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50
                   flex flex-col items-center justify-center gap-2 text-slate-400 select-none"
        title={url}
      >
        {/* Simple decorative QR-like grid */}
        <div className="grid grid-cols-5 gap-0.5">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-sm ${
                [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,6,12,18].includes(i)
                  ? 'bg-slate-300'
                  : 'bg-slate-100'
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-slate-400 mt-1">QR Preview</span>
      </div>
      <p className="text-xs text-slate-400 text-center max-w-[160px]">
        QR code support coming soon
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function WhatsAppLinkGeneratorTool() {
  const haptics = useWebHaptics();

  // Single mode state
  const [dialCode, setDialCode] = useState('+1');
  const [phone, setPhone]       = useState('');
  const [message, setMessage]   = useState('');

  // Bulk mode state
  const [bulkMode, setBulkMode]     = useState(false);
  const [bulkNumbers, setBulkNumbers] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // ── Single link ──
  const singleLink = useMemo(
    () => buildWaLink(dialCode, phone, message),
    [dialCode, phone, message],
  );

  const phoneIsValid = phone.replace(/\D/g, '').length >= 4;

  // ── Bulk links ──
  const bulkLinks = useMemo(() => {
    return bulkNumbers
      .split('\n')
      .map((raw) => raw.trim())
      .filter(Boolean)
      .map((num) => {
        const link = buildWaLink(dialCode, num, message);
        return { num, link };
      });
  }, [bulkNumbers, dialCode, message]);

  // ── Handlers ──
  async function handleCopySingle() {
    if (!singleLink) return;
    try {
      await copyToClipboard(singleLink);
      haptics.trigger('medium');
      toast.success('Link copied to clipboard!');
    } catch {
      toast.error('Failed to copy link');
    }
  }

  async function handleCopyBulk(link: string, index: number) {
    try {
      await copyToClipboard(link);
      haptics.trigger('light');
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
      toast.success('Link copied!');
    } catch {
      toast.error('Failed to copy');
    }
  }

  async function handleCopyAllBulk() {
    const all = bulkLinks.map((b) => `${b.num}\t${b.link}`).join('\n');
    try {
      await copyToClipboard(all);
      haptics.trigger('medium');
      toast.success(`Copied ${bulkLinks.length} links!`);
    } catch {
      toast.error('Failed to copy');
    }
  }

  const msgChars = message.length;
  const msgOver  = msgChars > MAX_MSG_CHARS;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            All Tools
          </Link>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center flex-shrink-0 shadow-sm">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                WhatsApp Link Generator
              </h1>
              <p className="text-slate-500 text-sm mt-0.5">
                Create click-to-chat wa.me links with a pre-filled message — no need to save a contact.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">

        {/* ── Trust badge ── */}
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2 w-fit">
          <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
          All processing is 100% in your browser. No data is sent to any server.
        </div>

        {/* ── Mode Toggle ── */}
        <div className="flex gap-2">
          <button
            onClick={() => { setBulkMode(false); haptics.trigger('light'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !bulkMode
                ? 'bg-green-500 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Phone className="w-4 h-4" />
            Single Link
          </button>
          <button
            onClick={() => { setBulkMode(true); haptics.trigger('light'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              bulkMode
                ? 'bg-green-500 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <List className="w-4 h-4" />
            Bulk Mode
          </button>
        </div>

        {/* ── Main card ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Inputs */}
          <div className="p-6 space-y-5">

            {/* Phone number */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {bulkMode ? 'Country Code (applied to all numbers)' : 'Phone Number'}
              </label>
              <div className={`flex gap-2 ${bulkMode ? 'mb-4' : ''}`}>
                {/* Country code selector */}
                <div className="relative">
                  <select aria-label="WhatsAppLinkGenerator select"
                    value={dialCode}
                    onChange={(e) => setDialCode(e.target.value)}
                    className="appearance-none h-11 pl-3 pr-8 bg-slate-50 border border-slate-200 rounded-xl
                               text-sm font-medium text-slate-700 cursor-pointer focus:outline-none
                               focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.code} {c.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Phone input (single mode only) */}
                {!bulkMode && (
                  <input aria-label="WhatsAppLinkGenerator tel"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number (e.g. 9876543210)"
                    className="flex-1 h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm
                               text-slate-800 placeholder:text-slate-400 focus:outline-none
                               focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                )}
              </div>

              {/* Bulk numbers textarea */}
              {bulkMode && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Phone Numbers <span className="text-slate-400 font-normal">(one per line, without country code)</span>
                  </label>
                  <textarea aria-label="Phone Numbers (one per line, without country code)"
                    rows={6}
                    value={bulkNumbers}
                    onChange={(e) => setBulkNumbers(e.target.value)}
                    placeholder={"9876543210\n5551234567\n7890123456"}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm
                               text-slate-800 placeholder:text-slate-400 focus:outline-none resize-none font-mono
                               focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    {bulkNumbers.split('\n').filter((l) => l.trim()).length} numbers entered
                  </p>
                </div>
              )}
            </div>

            {/* Message */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                  <AlignLeft className="w-4 h-4 text-slate-400" />
                  Pre-filled Message
                  <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <span className={`text-xs font-mono ${msgOver ? 'text-red-500' : 'text-slate-400'}`}>
                  {msgChars}/{MAX_MSG_CHARS}
                </span>
              </div>
              <textarea aria-label="WhatsAppLinkGenerator textarea"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hello! I'd like to inquire about..."
                className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-slate-800
                           placeholder:text-slate-400 focus:outline-none resize-none
                           focus:ring-2 focus:ring-green-400 focus:border-transparent ${
                  msgOver ? 'border-red-300' : 'border-slate-200'
                }`}
              />
              {msgOver && (
                <p className="text-xs text-red-500 mt-1">
                  Message exceeds the recommended 1,000-character limit — links may behave unexpectedly on some devices.
                </p>
              )}
            </div>
          </div>

          {/* ── Single mode output ── */}
          {!bulkMode && (
            <div className="border-t border-slate-100 px-6 pb-6 pt-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-700">Generated Link</h2>

              {singleLink && phoneIsValid ? (
                <>
                  {/* Link display */}
                  <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 break-all text-sm
                                  font-mono text-green-800 select-all">
                    {singleLink}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={handleCopySingle}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-600
                                 text-white text-sm font-semibold transition-colors shadow-sm"
                    >
                      <Copy className="w-4 h-4" />
                      Copy Link
                    </button>
                    <a
                      href={singleLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200
                                 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open in WhatsApp
                    </a>
                  </div>

                  {/* QR code */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2">
                    <QrPlaceholder url={singleLink} />
                    <div className="text-sm text-slate-500 space-y-1">
                      <p className="font-medium text-slate-700">Share this link anywhere</p>
                      <p>• Paste on your website or landing page</p>
                      <p>• Include in email signatures</p>
                      <p>• Add to social media bios</p>
                      <p>• Print the QR code on business cards</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-6 text-center text-slate-400 text-sm">
                  Enter a phone number above to generate your WhatsApp link.
                </div>
              )}
            </div>
          )}

          {/* ── Bulk mode output ── */}
          {bulkMode && bulkLinks.length > 0 && (
            <div className="border-t border-slate-100 px-6 pb-6 pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-700">
                  Generated Links <span className="text-slate-400 font-normal">({bulkLinks.length})</span>
                </h2>
                <button
                  onClick={handleCopyAllBulk}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-green-500 hover:bg-green-600
                             text-white font-semibold transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy All
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wide w-6">#</th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Number</th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">WhatsApp Link</th>
                      <th className="px-4 py-2.5 w-20"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkLinks.map(({ num, link }, i) => (
                      <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-slate-400 font-mono text-xs">{i + 1}</td>
                        <td className="px-4 py-3 font-mono text-slate-700">{dialCode}{num}</td>
                        <td className="px-4 py-3">
                          <span className="text-green-700 font-mono text-xs break-all line-clamp-1">
                            {link}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1 justify-end">
                            <button
                              onClick={() => handleCopyBulk(link, i)}
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-green-600 transition-colors"
                              title="Copy link"
                            >
                              {copiedIndex === i ? (
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                            <a
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-green-600 transition-colors"
                              title="Open in WhatsApp"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* ── How it works ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-bold text-slate-900 mb-4">How WhatsApp Click-to-Chat Links Work</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                step: '1',
                title: 'Enter phone number',
                desc: 'Select the country code and type the recipient\'s number — no need to save their contact.',
              },
              {
                step: '2',
                title: 'Add a pre-filled message',
                desc: 'Optionally write the opening message so recipients see it ready to send when they tap the link.',
              },
              {
                step: '3',
                title: 'Share the link',
                desc: 'Drop the wa.me link on your website, bio, email footer, or any digital channel.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center
                                text-sm font-bold flex-shrink-0 mt-0.5">
                  {step}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{title}</p>
                  <p className="text-slate-500 text-sm mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-bold text-slate-900 mb-5">Frequently Asked Questions</h2>
          <dl className="space-y-5">
            {[
              {
                q: 'Does the recipient need to be in my contacts to use a wa.me link?',
                a: 'No. That\'s the whole point of click-to-chat links. Anyone who clicks the link can start a conversation with the number — even if neither party has saved the other as a contact.',
              },
              {
                q: 'What is the maximum message length for a WhatsApp pre-filled message?',
                a: 'WhatsApp itself doesn\'t enforce a strict character limit on the link\'s text parameter, but very long URLs can be truncated by some platforms (email clients, social networks, SMS). We recommend staying under 1,000 characters to ensure compatibility across all surfaces.',
              },
              {
                q: 'Do I need to include the "+" in the phone number?',
                a: 'No — this tool automatically strips all non-digit characters and prepends the correct country dial code. Just type the local number (without leading zeros or the country code) in the input field; the tool handles formatting.',
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-slate-800 text-sm mb-1">{q}</dt>
                <dd className="text-slate-500 text-sm leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

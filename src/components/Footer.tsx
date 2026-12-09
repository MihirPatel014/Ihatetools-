'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap } from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '@/data/tools';

// Evaluated at build time — avoids unstable new Date() in Client Component during prerender
const CURRENT_YEAR = 2026;

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/keystatic')) {
    return null;
  }
  const currentYear = CURRENT_YEAR;

  const toolLinks = [
    { label: 'JSON Formatter', href: '/tools/json-formatter' },
    { label: 'QR Code Generator', href: '/tools/qr-code' },
    { label: 'Password Generator', href: '/tools/password-generator' },
    { label: 'Base64 Encoder', href: '/tools/base64-converter' },
    { label: 'Word Counter', href: '/tools/word-counter' },
    { label: 'UUID Generator', href: '/tools/uuid-generator' },
    { label: 'JWT Debugger', href: '/tools/jwt-debugger' },
    { label: 'Meta Tag Generator', href: '/tools/meta-tag-generator' },
  ];

  const blogLinks = [
    { label: 'JSON Formatting Guide', href: '/blog/json-formatter-guide' },
    { label: 'QR Code Creation Guide', href: '/blog/qr-code-generator-guide' },
    { label: 'Password Security Tips', href: '/blog/password-generator-best-practices' },
    { label: 'Base64 Explained', href: '/blog/base64-encode-decode-guide' },
    { label: 'SEO Meta Tags Guide', href: '/blog/seo-meta-tags-guide' },
  ];

  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="ftr-iht-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#1E40AF" />
                  </linearGradient>
                </defs>
                <rect width="64" height="64" rx="16" fill="url(#ftr-iht-grad)" />
                <rect x="16" y="26" width="8" height="24" rx="4" fill="#FFFFFF" />
                <circle cx="20" cy="17" r="4.5" fill="#FBBF24" />
                <path d="M31 14C31 11.7909 32.7909 10 35 10C37.2091 10 39 11.7909 39 14V28.5C40.5 26.8 42.8 25.8 45.4 25.8C50.4 25.8 54 29.3 54 35.2V46C54 48.2091 52.2091 50 50 50C47.7909 50 46 48.2091 46 46V36C46 33.4 44.5 32 42.4 32C40.3 32 39 33.5 39 36.1V46C39 48.2091 37.2091 50 35 50C32.7909 50 31 48.2091 31 46V14Z" fill="#FFFFFF" />
              </svg>
              <span className="text-xl font-bold tracking-tight">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Free, private, and instant online tools for developers, marketers, and business owners.
              No signup. No data leaks.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={`https://twitter.com/${SITE_CONFIG.twitterHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="X / Twitter"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Tool Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2.5">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/tools?category=${cat.id}`}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Popular Tools</h3>
            <ul className="space-y-2.5">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {blogLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  View all articles →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {currentYear} {SITE_CONFIG.name}. All tools are free and run 100% in your browser.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <span className="text-xs text-slate-600 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              All tools online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

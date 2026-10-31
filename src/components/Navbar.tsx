'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Wrench,
  Menu,
  X,
  ChevronDown,
  Code2,
  FileText,
  Globe,
  Type,
  MessageSquare,
  Zap,
} from 'lucide-react';
import { TOOL_CATEGORIES, SITE_CONFIG } from '@/data/tools';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

const categoryIcons: Record<string, React.ElementType> = {
  utilities: Wrench,
  'developer-tools': Code2,
  'text-tools': Type,
  'pdf-tools': FileText,
  'seo-tools': Globe,
  'whatsapp-tools': MessageSquare,
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      setMobileOpen(false);
      setToolsOpen(false);
    });
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-200/60 shadow-[0_1px_3px_rgb(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 font-bold text-lg text-gray-900 hover:text-blue-600 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Zap size={16} className="text-white" />
            </div>
            <span className="tracking-tight">{SITE_CONFIG.name}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {/* Tools with dropdown */}
            <div className="relative" onMouseLeave={() => setToolsOpen(false)}>
              <button
                onMouseEnter={() => setToolsOpen(true)}
                onClick={() => setToolsOpen(!toolsOpen)}
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname.startsWith('/tools')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Tools
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${toolsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Mega Dropdown */}
              {toolsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-[560px] bg-white border border-gray-200 rounded-2xl shadow-xl p-4 grid grid-cols-2 gap-1.5">
                  <div className="col-span-2 pb-2 mb-1 border-b border-gray-100">
                    <Link
                      href="/tools"
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      View all tools →
                    </Link>
                  </div>
                  {TOOL_CATEGORIES.map((cat) => {
                    const Icon = categoryIcons[cat.id] || Wrench;
                    return (
                      <Link
                        key={cat.id}
                        href={`/tools?category=${cat.id}`}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: cat.color + '18' }}
                        >
                          <Icon size={15} style={{ color: cat.color }} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                            {cat.name}
                          </div>
                          <div className="text-xs text-gray-500 leading-snug mt-0.5 line-clamp-1">
                            {cat.count} tools
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith('/blog')
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <LanguageSwitcher />
            <Link
              href="/tools"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              Browse Tools
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white py-4 space-y-1">
            <div className="px-3 pb-2">
              <LanguageSwitcher isMobile />
            </div>
            <div className="h-px bg-gray-100 my-1" />
            <Link
              href="/tools"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Wrench size={16} className="text-gray-400" />
              All Tools
            </Link>
            {TOOL_CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Wrench;
              return (
                <Link
                  key={cat.id}
                  href={`/tools?category=${cat.id}`}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50"
                >
                  <Icon size={15} style={{ color: cat.color }} />
                  {cat.name}
                </Link>
              );
            })}
            <div className="h-px bg-gray-100 my-2" />
            <Link
              href="/blog"
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Blog
            </Link>
            <div className="pt-2 px-4">
              <Link
                href="/tools"
                className="block w-full text-center py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
              >
                Browse Tools
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

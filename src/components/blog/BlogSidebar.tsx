'use client';

import React, { useEffect, useState } from 'react';
import {
  TwitterShareButton,
  TwitterIcon,
  LinkedinShareButton,
  LinkedinIcon,
  WhatsappShareButton,
  WhatsappIcon,
  FacebookShareButton,
  FacebookIcon,
} from 'next-share';
import { Link2, Check, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import type { BlogHeading } from '@/lib/blog-reader';

interface BlogSidebarProps {
  url: string;
  title: string;
  headings: BlogHeading[];
}

export function BlogSidebar({ url, title, headings }: BlogSidebarProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success('Article link copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy link');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <aside className="space-y-6 lg:sticky lg:top-24" aria-label="Article navigation and sharing">
      {/* In This Post (Table of Contents) */}
      {headings.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              In This Post
            </h2>
            <span className="text-xs text-slate-400">{headings.length} sections</span>
          </div>

          <nav aria-label="Table of contents" className="max-h-[360px] overflow-y-auto pr-1 space-y-1">
            {headings.map((h, idx) => {
              const isActive = activeId === h.id;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => scrollToSection(h.id)}
                  className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    h.level === 3 ? 'pl-6 text-xs' : ''
                  } ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold border-l-2 border-indigo-600'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[11px] text-slate-400 mt-0.5 shrink-0">{num}</span>
                  <span className="leading-snug">{h.text}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Share Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Share
        </h2>

        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
            {copied ? 'Copied link' : 'Copy link'}
          </span>
          <ChevronRight className="w-4 h-4 opacity-70" />
        </button>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <TwitterShareButton url={url} title={title} style={{ width: '100%' }}>
            <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors">
              <TwitterIcon size={18} round />
              <span>Post on X</span>
            </div>
          </TwitterShareButton>

          <LinkedinShareButton url={url} style={{ width: '100%' }}>
            <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors">
              <LinkedinIcon size={18} round />
              <span>LinkedIn</span>
            </div>
          </LinkedinShareButton>

          <WhatsappShareButton url={url} title={title} separator=" — " style={{ width: '100%' }}>
            <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors">
              <WhatsappIcon size={18} round />
              <span>WhatsApp</span>
            </div>
          </WhatsappShareButton>

          <FacebookShareButton url={url} quote={title} style={{ width: '100%' }}>
            <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors">
              <FacebookIcon size={18} round />
              <span>Facebook</span>
            </div>
          </FacebookShareButton>
        </div>
      </div>
    </aside>
  );
}

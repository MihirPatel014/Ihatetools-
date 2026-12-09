'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Info } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface CalculatorShellProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  children: React.ReactNode;
  howItWorks?: React.ReactNode;
}

export function CalculatorShell({
  badge,
  title,
  description,
  breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'E-Commerce Calculators', href: '/tools/ecommerce-calculators' },
  ],
  children,
  howItWorks,
}: CalculatorShellProps) {
  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          {breadcrumbs.map((item, idx) => (
            <React.Fragment key={`${item.label}-${idx}`}>
              {idx > 0 ? <ChevronRight className="w-4 h-4" /> : null}
              {item.href ? (
                <Link href={item.href} className="hover:text-gray-900 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-900 font-medium">{item.label}</span>
              )}
            </React.Fragment>
          ))}
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{title}</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Info className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">{title}</h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">{description}</p>
        </div>

        {children}

        {howItWorks ? <div className="mt-10">{howItWorks}</div> : null}
      </div>
    </div>
  );
}

export function MetricCard({
  label,
  value,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  tone?: 'neutral' | 'good' | 'bad';
}) {
  const valueClass =
    tone === 'good' ? 'text-emerald-700' : tone === 'bad' ? 'text-rose-700' : 'text-gray-900';
  return (
    <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
      <div className="text-xs text-gray-500">{label}</div>
      <div className={`text-base font-bold mt-0.5 ${valueClass}`}>{value}</div>
    </div>
  );
}

export const fieldClass =
  'w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none';

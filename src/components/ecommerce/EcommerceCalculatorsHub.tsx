'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  ChevronRight,
  Landmark,
  Package,
  RefreshCw,
  Tags,
  Undo2,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import { CALCULATOR_MODULES, MODULE_CATEGORIES } from '@/lib/ecommerce/modules';

const iconMap: Record<string, React.ElementType> = {
  Package,
  Tags,
  Wallet,
  RefreshCw,
  Landmark,
  Undo2,
  Calculator,
};

export function EcommerceCalculatorsHub() {
  const [category, setCategory] = useState<string>('All');

  const modules = useMemo(() => {
    if (category === 'All') return CALCULATOR_MODULES;
    return CALCULATOR_MODULES.filter((m) => m.category === category);
  }, [category]);

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=ecommerce-tools" className="hover:text-gray-900 transition-colors">
            E-Commerce Tools
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Calculator Toolkit</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Calculator className="w-3.5 h-3.5" />
            <span>Indian Marketplace Seller Toolkit</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            E-Commerce Business Calculator Toolkit
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-3xl">
            Plan inventory, price products, model returns, and project working capital before you buy stock. All
            calculators run locally in your browser with Indian Rupee formatting.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setCategory('All')}
            className={`px-3 py-1.5 rounded-full text-sm border cursor-pointer ${
              category === 'All'
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'
            }`}
          >
            All
          </button>
          {MODULE_CATEGORIES.filter((c) => CALCULATOR_MODULES.some((m) => m.category === c)).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-sm border cursor-pointer ${
                category === c
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const Icon = iconMap[mod.iconName] || Calculator;
            return (
              <Link
                key={mod.id}
                href={mod.href}
                className="group bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:border-orange-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-orange-50 text-orange-700 border border-orange-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                    {mod.category}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 group-hover:text-orange-700 transition-colors">
                  {mod.name}
                </h2>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{mod.description}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-orange-700">
                  Open calculator
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-2">How these calculators work together</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
            <li>Start with Sales Target &amp; Bundle Profit to size inventory for a revenue goal.</li>
            <li>Use Product Pricing to set break-even and target-margin selling prices.</li>
            <li>Check Reverse Investment and Working Capital before committing cash.</li>
            <li>Model Return Impact and Capital Rotation when scaling across cycles.</li>
          </ol>
          <p className="mt-4 text-xs text-gray-500">
            Defaults are sample assumptions for planning — not verified live marketplace fee schedules. GST outputs are
            estimates and do not replace professional tax advice.
          </p>
        </section>
      </div>
    </div>
  );
}

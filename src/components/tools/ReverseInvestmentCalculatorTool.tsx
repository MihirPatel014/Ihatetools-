'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { CalculatorShell, MetricCard, fieldClass } from '@/components/ecommerce/CalculatorShell';
import { calculateReverseInvestment } from '@/lib/ecommerce/engine';
import { clampNonNeg, formatINR, formatNumber, formatPct } from '@/lib/ecommerce/money';
import { DEFAULT_SAMPLE } from '@/lib/ecommerce/catalog';
import { trackCopyResult, trackToolUse } from '@/lib/analytics';

const defaults = {
  availableCapital: 100000,
  emergencyReservePct: 15,
  bundleCost: 40,
  sellingPrice: DEFAULT_SAMPLE.sellingPrice,
  packagingPerOrder: DEFAULT_SAMPLE.packaging,
  shippingPerOrder: 0,
  returnRatePct: DEFAULT_SAMPLE.returnRatePct,
  returnCharge: DEFAULT_SAMPLE.returnCharge,
  marketplaceFeePct: 0,
  fixedFeePerOrder: 0,
  advertisingBudget: 0,
  damageAmongReturnsPct: DEFAULT_SAMPLE.damageAmongReturnsPct,
};

export function ReverseInvestmentCalculatorTool() {
  const [values, setValues] = useState(defaults);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => calculateReverseInvestment(values), [values]);
  const set = (key: keyof typeof defaults, value: number) =>
    setValues((prev) => ({ ...prev, [key]: clampNonNeg(value) }));

  const handleCopy = async () => {
    const text = [
      `Usable capital: ${formatINR(result.usableCapital)}`,
      `Emergency reserve: ${formatINR(result.emergencyReserve)}`,
      `Max bundles: ${result.maxBundles}`,
      `Expected revenue: ${formatINR(result.expectedRevenue)}`,
      `Expected profit: ${formatINR(result.expectedOperatingProfit)}`,
      `ROI: ${formatPct(result.expectedRoiPct)}`,
      `Capital after cycle: ${formatINR(result.capitalAfterCycle)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackToolUse('reverse_investment_calculator', 'ecommerce-tools');
      trackCopyResult('reverse_investment_calculator');
      toast.success('Report copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <CalculatorShell
      badge="Cashflow · Capital → Inventory"
      title="Reverse Investment Calculator"
      description="Calculate how many bundles you can prepare from available capital after keeping an emergency reserve, then estimate sales and operating profit."
      howItWorks={
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm text-sm text-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">How it works</h2>
          <p>
            Usable capital = available capital − emergency reserve − advertising budget. Maximum bundles equal floor(
            usable capital ÷ (bundle cost + packaging + shipping + fixed fee)). Profit uses the shared sales-target
            engine so return and damage assumptions stay consistent across the toolkit.
          </p>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Investment inputs</h2>
            <button
              type="button"
              onClick={() => setValues(defaults)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Available capital (₹)</label>
            <input
              type="number"
              min={1000}
              value={values.availableCapital}
              onChange={(e) => set('availableCapital', Number(e.target.value))}
              className={fieldClass}
            />
            <input
              type="range"
              min={1000}
              max={500000}
              step={1000}
              value={Math.min(500000, Math.max(1000, values.availableCapital))}
              onChange={(e) => set('availableCapital', Number(e.target.value))}
              className="w-full mt-3 accent-orange-600"
              aria-label="Available capital slider"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(
              [
                ['emergencyReservePct', 'Emergency reserve (%)'],
                ['bundleCost', 'Bundle purchase cost (₹)'],
                ['sellingPrice', 'Selling price (₹)'],
                ['packagingPerOrder', 'Packaging / order (₹)'],
                ['shippingPerOrder', 'Shipping / order (₹)'],
                ['returnRatePct', 'Return rate (%)'],
                ['returnCharge', 'Return charge (₹)'],
                ['damageAmongReturnsPct', 'Damage among returns (%)'],
                ['marketplaceFeePct', 'Marketplace fee (%)'],
                ['fixedFeePerOrder', 'Fixed fee / order (₹)'],
                ['advertisingBudget', 'Advertising budget (₹)'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  value={values[key]}
                  onChange={(e) => set(key, Number(e.target.value))}
                  className={fieldClass}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <div
            className={`rounded-2xl border p-6 shadow-sm ${
              result.expectedOperatingProfit >= 0
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-rose-50/70 border-rose-200'
            }`}
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-600">Expected Operating Profit</div>
            <div
              className={`text-4xl font-bold mt-1 ${
                result.expectedOperatingProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {formatINR(result.expectedOperatingProfit)}
            </div>
            <p className="text-sm text-gray-700 mt-1">
              {formatNumber(result.maxBundles, 0)} bundles · ROI {formatPct(result.expectedRoiPct)}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm grid grid-cols-2 gap-3">
            <MetricCard label="Usable capital" value={formatINR(result.usableCapital)} />
            <MetricCard label="Emergency reserve" value={formatINR(result.emergencyReserve)} />
            <MetricCard label="Capital / bundle" value={formatINR(result.capitalPerBundleDispatch)} />
            <MetricCard label="Successful sales" value={formatNumber(result.successfulSales)} />
            <MetricCard label="Expected revenue" value={formatINR(result.expectedRevenue)} />
            <MetricCard label="Remaining cash" value={formatINR(result.remainingCash)} />
            <MetricCard label="Capital after cycle" value={formatINR(result.capitalAfterCycle)} tone="good" />
            <MetricCard label="Expected returns" value={formatNumber(result.returnedOrders)} />
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy report'}
          </button>
        </section>
      </div>
    </CalculatorShell>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import { Copy, Check, RotateCcw, Download } from 'lucide-react';
import { toast } from 'sonner';
import { CalculatorShell, MetricCard, fieldClass } from '@/components/ecommerce/CalculatorShell';
import { calculateProductPricing } from '@/lib/ecommerce/engine';
import { formatINR, formatPct, clampNonNeg } from '@/lib/ecommerce/money';
import { DEFAULT_SAMPLE } from '@/lib/ecommerce/catalog';
import { exportRowsToCsv } from '@/lib/ecommerce/storage';
import { trackCopyResult, trackToolUse } from '@/lib/analytics';

const defaults = {
  purchaseCost: 40,
  packagingPerOrder: DEFAULT_SAMPLE.packaging,
  shippingPerOrder: 0,
  marketplaceCommissionPct: 0,
  fixedMarketplaceFee: 0,
  returnRatePct: DEFAULT_SAMPLE.returnRatePct,
  returnCharge: DEFAULT_SAMPLE.returnCharge,
  damageAmongReturnsPct: DEFAULT_SAMPLE.damageAmongReturnsPct,
  advertisingPerOrder: 0,
  targetProfitMarginPct: DEFAULT_SAMPLE.targetProfitMarginPct,
};

export function ProductPricingCalculatorTool() {
  const [values, setValues] = useState(defaults);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateProductPricing(values), [values]);

  const set = (key: keyof typeof defaults, value: number) =>
    setValues((prev) => ({ ...prev, [key]: clampNonNeg(value) }));

  const handleCopy = async () => {
    const text = [
      `Break-even price: ${formatINR(result.breakEvenPrice)}`,
      `Recommended price (${values.targetProfitMarginPct}% margin): ${formatINR(result.recommendedPrice)}`,
      `Expected profit / order: ${formatINR(result.expectedProfitPerOrder)}`,
      `Expected margin: ${formatPct(result.expectedMarginPct)}`,
      `Markup at recommended: ${formatPct(result.markupPctAtRecommended)}`,
      `Max affordable purchase price: ${formatINR(result.maxAffordablePurchasePrice)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackToolUse('product_pricing_calculator', 'ecommerce-tools');
      trackCopyResult('product_pricing_calculator');
      toast.success('Pricing report copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <CalculatorShell
      badge="Pricing · Break-even & Target Margin"
      title="Product Pricing Calculator"
      description="Determine minimum and recommended selling prices after returns, packaging, shipping, and marketplace fees. Markup and profit margin are shown separately."
      howItWorks={
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm text-sm text-gray-700 space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">How pricing is calculated</h2>
          <p>
            Expected profit per dispatched order accounts for successful sales revenue, cost of goods on retained
            orders, percentage commissions on retained sales, fixed fees, packaging/shipping/ads on every dispatch, and
            return charges plus damage on returned units.
          </p>
          <p>
            <strong>Profit margin</strong> = profit ÷ net revenue. <strong>Markup</strong> = (selling price − purchase
            cost) ÷ purchase cost. They are not the same.
          </p>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Cost & fee inputs</h2>
            <button
              type="button"
              onClick={() => setValues(defaults)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(
              [
                ['purchaseCost', 'Purchase / bundle cost (₹)'],
                ['packagingPerOrder', 'Packaging / order (₹)'],
                ['shippingPerOrder', 'Shipping / order (₹)'],
                ['marketplaceCommissionPct', 'Marketplace commission (%)'],
                ['fixedMarketplaceFee', 'Fixed marketplace fee (₹)'],
                ['returnRatePct', 'Return rate (%)'],
                ['returnCharge', 'Return charge (₹)'],
                ['damageAmongReturnsPct', 'Damage among returns (%)'],
                ['advertisingPerOrder', 'Ad cost / order (₹)'],
                ['targetProfitMarginPct', 'Target profit margin (%)'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label htmlFor={key} className="block text-sm font-medium text-gray-700 mb-1.5">
                  {label}
                </label>
                <input
                  id={key}
                  type="number"
                  min={0}
                  step={0.01}
                  value={values[key]}
                  onChange={(e) => set(key, Number(e.target.value))}
                  className={fieldClass}
                />
                {key === 'targetProfitMarginPct' ? (
                  <input
                    aria-label="Target margin slider"
                    type="range"
                    min={0}
                    max={60}
                    step={1}
                    value={values.targetProfitMarginPct}
                    onChange={(e) => set('targetProfitMarginPct', Number(e.target.value))}
                    className="w-full mt-3 accent-orange-600"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-6 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-orange-700">Recommended Price</div>
            <div className="text-4xl font-bold text-orange-800 mt-1">{formatINR(result.recommendedPrice)}</div>
            <p className="text-sm text-gray-700 mt-1">
              Break-even {formatINR(result.breakEvenPrice)} · Expected profit{' '}
              {formatINR(result.expectedProfitPerOrder)}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm grid grid-cols-2 gap-3">
            <MetricCard label="Expected margin" value={formatPct(result.expectedMarginPct)} tone="good" />
            <MetricCard label="Markup %" value={formatPct(result.markupPctAtRecommended)} />
            <MetricCard label="Expense / order" value={formatINR(result.totalExpensePerOrderAtRecommended)} />
            <MetricCard label="Max purchase price" value={formatINR(result.maxAffordablePurchasePrice)} />
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-gray-900 mb-3">Margin comparison table</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="py-2">Target margin</th>
                  <th className="py-2 text-right">Price</th>
                  <th className="py-2 text-right">Profit</th>
                </tr>
              </thead>
              <tbody>
                {result.marginTable.map((row) => (
                  <tr key={row.targetMarginPct} className="border-b border-gray-50">
                    <td className="py-2">{row.targetMarginPct}%</td>
                    <td className="py-2 text-right font-medium">{formatINR(row.price)}</td>
                    <td className="py-2 text-right">{formatINR(row.profit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy report'}
              </button>
              <button
                type="button"
                onClick={() =>
                  exportRowsToCsv(
                    'product-pricing.csv',
                    result.marginTable.map((r) => ({
                      targetMarginPct: r.targetMarginPct,
                      price: r.price,
                      profit: r.profit,
                    }))
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium cursor-pointer"
              >
                <Download className="w-4 h-4" />
                CSV
              </button>
            </div>
          </div>
        </section>
      </div>
    </CalculatorShell>
  );
}

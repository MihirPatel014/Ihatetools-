'use client';

import React, { useMemo, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CalculatorShell, MetricCard, fieldClass } from '@/components/ecommerce/CalculatorShell';
import { calculateWorkingCapital } from '@/lib/ecommerce/engine';
import { clampNonNeg, formatINR, formatNumber } from '@/lib/ecommerce/money';
import { DEFAULT_SAMPLE } from '@/lib/ecommerce/catalog';
import { exportRowsToCsv } from '@/lib/ecommerce/storage';

const defaults = {
  averageDailyOrders: 20,
  averageSellingPrice: DEFAULT_SAMPLE.sellingPrice,
  purchaseCostPerOrder: 40,
  packagingPerOrder: DEFAULT_SAMPLE.packaging,
  shippingPerOrder: 0,
  returnRatePct: DEFAULT_SAMPLE.returnRatePct,
  marketplaceFeePct: 0,
  settlementDelayDays: DEFAULT_SAMPLE.settlementDelayDays,
  supplierCreditDays: 0,
  replenishmentLeadDays: 7,
  safetyStockDays: 5,
  availableWorkingCapital: 75000,
  projectionDays: 45,
};

export function WorkingCapitalCalculatorTool() {
  const [values, setValues] = useState(defaults);
  const result = useMemo(() => calculateWorkingCapital(values), [values]);
  const set = (key: keyof typeof defaults, value: number) =>
    setValues((prev) => ({ ...prev, [key]: clampNonNeg(value) }));

  return (
    <CalculatorShell
      badge="Cashflow · Settlements & float"
      title="Working Capital & Settlement Calculator"
      description="Estimate the cash required to keep buying inventory while marketplace payouts are delayed, and see when cash may run short."
      howItWorks={
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm text-sm text-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">How it works</h2>
          <p>
            Minimum working capital covers inventory for lead time + safety stock, packaging/shipping float during
            settlement delay, and purchase float when suppliers must be paid before settlements arrive. The daily chart
            flags the first day cash cannot cover restocking.
          </p>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Operating inputs</h2>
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
                ['averageDailyOrders', 'Avg daily orders'],
                ['averageSellingPrice', 'Avg selling price (₹)'],
                ['purchaseCostPerOrder', 'Purchase cost / order (₹)'],
                ['packagingPerOrder', 'Packaging / order (₹)'],
                ['shippingPerOrder', 'Shipping / order (₹)'],
                ['returnRatePct', 'Return rate (%)'],
                ['marketplaceFeePct', 'Marketplace fee (%)'],
                ['settlementDelayDays', 'Settlement delay (days)'],
                ['supplierCreditDays', 'Supplier credit (days)'],
                ['replenishmentLeadDays', 'Replenishment lead (days)'],
                ['safetyStockDays', 'Safety stock (days)'],
                ['availableWorkingCapital', 'Available capital (₹)'],
                ['projectionDays', 'Projection days (≤90)'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type="number"
                  min={0}
                  value={values[key]}
                  onChange={(e) => set(key, Number(e.target.value))}
                  className={fieldClass}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm grid grid-cols-2 gap-3">
            <MetricCard label="Daily operating expense" value={formatINR(result.dailyOperatingExpense)} />
            <MetricCard label="Weekly operating expense" value={formatINR(result.weeklyOperatingExpense)} />
            <MetricCard label="Pending settlements" value={formatINR(result.pendingSettlements)} />
            <MetricCard label="Inventory investment" value={formatINR(result.inventoryInvestment)} />
            <MetricCard label="Minimum working capital" value={formatINR(result.minimumWorkingCapital)} />
            <MetricCard label="Recommended capital" value={formatINR(result.recommendedWorkingCapital)} />
            <MetricCard
              label="Surplus / shortage"
              value={formatINR(result.cashSurplusOrShortage)}
              tone={result.cashSurplusOrShortage >= 0 ? 'good' : 'bad'}
            />
            <MetricCard
              label="Max sustainable daily orders"
              value={formatNumber(result.maxSustainableDailyOrders, 0)}
            />
          </div>

          {result.firstShortageDay !== null ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              Cash may become insufficient to restock around day {result.firstShortageDay}.
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              No restock shortage detected in the projection window.
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900">Daily cash flow</h3>
              <button
                type="button"
                onClick={() =>
                  exportRowsToCsv(
                    'working-capital-cashflow.csv',
                    result.cashFlow.map((d) => ({
                      day: d.day,
                      cash: d.cash,
                      pendingSettlements: d.pendingSettlements,
                      inventoryValue: d.inventoryValue,
                      canRestock: d.canRestock ? 'yes' : 'no',
                    }))
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-gray-200 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                CSV
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.cashFlow}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => formatINR(Number(v))} />
                  <Line type="monotone" dataKey="cash" name="Cash" stroke="#ea580c" strokeWidth={2} dot={false} />
                  <Line
                    type="monotone"
                    dataKey="pendingSettlements"
                    name="Pending settlements"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>
    </CalculatorShell>
  );
}

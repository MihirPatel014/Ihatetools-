'use client';

import React, { useMemo, useState } from 'react';
import { AlertTriangle, Download, RotateCcw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CalculatorShell, MetricCard, fieldClass } from '@/components/ecommerce/CalculatorShell';
import { calculateReturnImpact } from '@/lib/ecommerce/engine';
import { clampNonNeg, formatINR, formatNumber, formatPct } from '@/lib/ecommerce/money';
import { DEFAULT_SAMPLE } from '@/lib/ecommerce/catalog';
import { exportRowsToCsv } from '@/lib/ecommerce/storage';

const defaults = {
  dispatchedOrders: 1000,
  productCost: 40,
  sellingPrice: DEFAULT_SAMPLE.sellingPrice,
  packagingCost: DEFAULT_SAMPLE.packaging,
  customerReturnRatePct: DEFAULT_SAMPLE.returnRatePct,
  rtoRatePct: 5,
  customerReturnCharge: DEFAULT_SAMPLE.returnCharge,
  rtoCharge: 100,
  damageRatePct: DEFAULT_SAMPLE.damageAmongReturnsPct,
  salvageValuePerDamagedUnit: 5,
};

export function ReturnImpactCalculatorTool() {
  const [values, setValues] = useState(defaults);
  const result = useMemo(() => calculateReturnImpact(values), [values]);
  const set = (key: keyof typeof defaults, value: number) =>
    setValues((prev) => ({ ...prev, [key]: clampNonNeg(value) }));

  return (
    <CalculatorShell
      badge="Planning · Returns & RTO"
      title="Return & Damage Impact Calculator"
      description="Understand how customer returns and RTO rates change profitability, including damaged stock and salvage value."
      howItWorks={
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm text-sm text-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Counting rules</h2>
          <p>
            Customer returns and RTO are mutually exclusive. Their combined rate cannot exceed 100%. Sensitivity bars
            vary customer return rate only (RTO held at 0%) so you can compare clean return scenarios.
          </p>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Return inputs</h2>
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
                ['dispatchedOrders', 'Dispatched orders'],
                ['productCost', 'Product cost (₹)'],
                ['sellingPrice', 'Selling price (₹)'],
                ['packagingCost', 'Packaging (₹)'],
                ['customerReturnRatePct', 'Customer return rate (%)'],
                ['rtoRatePct', 'RTO rate (%)'],
                ['customerReturnCharge', 'Customer return charge (₹)'],
                ['rtoCharge', 'RTO charge (₹)'],
                ['damageRatePct', 'Damage rate on returns (%)'],
                ['salvageValuePerDamagedUnit', 'Salvage / damaged unit (₹)'],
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
          {result.invalid ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 flex gap-3 text-sm text-rose-800">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              {result.warning}
            </div>
          ) : (
            <>
              <div
                className={`rounded-2xl border p-6 shadow-sm ${
                  result.adjustedNetProfit >= 0
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-600">Adjusted Net Profit</div>
                <div
                  className={`text-4xl font-bold mt-1 ${
                    result.adjustedNetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {formatINR(result.adjustedNetProfit)}
                </div>
                <p className="text-sm text-gray-700 mt-1">
                  Max sustainable return rate {formatPct(result.maxSustainableReturnRatePct)}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm grid grid-cols-2 gap-3">
                <MetricCard label="Successful orders" value={formatNumber(result.successfulOrders)} />
                <MetricCard label="Customer returns" value={formatNumber(result.customerReturns)} />
                <MetricCard label="RTO orders" value={formatNumber(result.rtoOrders)} />
                <MetricCard label="Lost sales revenue" value={formatINR(result.lostSalesRevenue)} tone="bad" />
                <MetricCard label="Return logistics" value={formatINR(result.returnLogisticsExpenses)} />
                <MetricCard label="Damaged inventory" value={formatINR(result.damagedInventoryCost)} />
                <MetricCard label="Recoverable stock" value={formatINR(result.recoverableInventoryValue)} />
                <MetricCard label="Salvage value" value={formatINR(result.salvageValue)} />
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold text-gray-900">Profit vs return rate</h3>
                  <button
                    type="button"
                    onClick={() =>
                      exportRowsToCsv(
                        'return-impact-sensitivity.csv',
                        result.sensitivity.map((s) => ({
                          returnRatePct: s.returnRatePct,
                          profit: s.profit,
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
                    <BarChart data={result.sensitivity}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="returnRatePct" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(v) => formatINR(Number(v))} />
                      <Bar dataKey="profit" fill="#ea580c" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </CalculatorShell>
  );
}

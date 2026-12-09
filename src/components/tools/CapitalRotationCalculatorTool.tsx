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
  Legend,
} from 'recharts';
import { CalculatorShell, MetricCard, fieldClass } from '@/components/ecommerce/CalculatorShell';
import { calculateCapitalRotation } from '@/lib/ecommerce/engine';
import { clampNonNeg, formatINR, formatNumber } from '@/lib/ecommerce/money';
import { exportRowsToCsv } from '@/lib/ecommerce/storage';

const defaults = {
  initialInvestment: 50000,
  productCost: 40,
  sellingPrice: 101,
  netProfitMarginPct: 25,
  sellThroughRatePct: 90,
  salesCycleDays: 15,
  settlementDelayDays: 15,
  profitReinvestmentPct: 80,
  monthlyAdditionalInvestment: 0,
  cashReservePct: 10,
  projectionMonths: 6,
};

export function CapitalRotationCalculatorTool() {
  const [values, setValues] = useState(defaults);
  const result = useMemo(() => calculateCapitalRotation(values), [values]);
  const set = (key: keyof typeof defaults, value: number) =>
    setValues((prev) => ({ ...prev, [key]: clampNonNeg(value) }));

  const chartData = result.cycles.map((c) => ({
    cycle: c.cycle,
    capital: c.availableCash + c.pendingSettlements + c.remainingInventoryValue,
    profit: c.cumulativeProfit,
    revenue: c.cumulativeRevenue,
  }));

  return (
    <CalculatorShell
      badge="Growth · Multi-cycle reinvestment"
      title="Capital Rotation Calculator"
      description="Project business capital across repeated inventory cycles with sell-through, settlement delays, reserves, and profit reinvestment."
      howItWorks={
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm text-sm text-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Assumptions</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Not all revenue is treated as profit — profit uses your net margin input.</li>
            <li>Marketplace settlements are not fully reinvested before the configured delay.</li>
            <li>Cash reserve percentage is held back from inventory purchases each cycle.</li>
          </ul>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Rotation inputs</h2>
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
                ['initialInvestment', 'Initial investment (₹)'],
                ['productCost', 'Product cost (₹)'],
                ['sellingPrice', 'Selling price (₹)'],
                ['netProfitMarginPct', 'Net profit margin (%)'],
                ['sellThroughRatePct', 'Sell-through rate (%)'],
                ['salesCycleDays', 'Sales cycle (days)'],
                ['settlementDelayDays', 'Settlement delay (days)'],
                ['profitReinvestmentPct', 'Profit reinvestment (%)'],
                ['monthlyAdditionalInvestment', 'Monthly add-on (₹)'],
                ['cashReservePct', 'Cash reserve (%)'],
                ['projectionMonths', 'Projection months (1–24)'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type="number"
                  min={0}
                  max={key === 'projectionMonths' ? 24 : undefined}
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
            <MetricCard label="Completed cycles" value={formatNumber(result.completedCycles, 0)} />
            <MetricCard label="Ending capital" value={formatINR(result.endingBusinessCapital)} tone="good" />
            <MetricCard label="Cumulative revenue" value={formatINR(result.cumulativeRevenue)} />
            <MetricCard label="Cumulative profit" value={formatINR(result.cumulativeProfit)} />
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Capital growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="cycle" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => formatINR(Number(v))} />
                  <Legend />
                  <Line type="monotone" dataKey="capital" name="Business capital" stroke="#ea580c" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="profit" name="Cumulative profit" stroke="#059669" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm overflow-x-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-gray-900">Cycle table</h3>
              <button
                type="button"
                onClick={() =>
                  exportRowsToCsv(
                    'capital-rotation.csv',
                    result.cycles.map((c) => ({
                      cycle: c.cycle,
                      inventoryPurchased: c.inventoryPurchased,
                      revenue: c.revenue,
                      profit: c.profit,
                      availableCash: c.availableCash,
                      pendingSettlements: c.pendingSettlements,
                      cumulativeProfit: c.cumulativeProfit,
                    }))
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-gray-200 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="py-2">Cycle</th>
                  <th className="py-2 text-right">Inventory</th>
                  <th className="py-2 text-right">Revenue</th>
                  <th className="py-2 text-right">Profit</th>
                  <th className="py-2 text-right">Cash</th>
                  <th className="py-2 text-right">Pending</th>
                </tr>
              </thead>
              <tbody>
                {result.cycles.map((c) => (
                  <tr key={c.cycle} className="border-b border-gray-50">
                    <td className="py-2">{c.cycle}</td>
                    <td className="py-2 text-right">{formatINR(c.inventoryPurchased)}</td>
                    <td className="py-2 text-right">{formatINR(c.revenue)}</td>
                    <td className="py-2 text-right">{formatINR(c.profit)}</td>
                    <td className="py-2 text-right">{formatINR(c.availableCash)}</td>
                    <td className="py-2 text-right">{formatINR(c.pendingSettlements)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </CalculatorShell>
  );
}

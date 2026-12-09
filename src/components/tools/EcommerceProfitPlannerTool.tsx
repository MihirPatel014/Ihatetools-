'use client';

import React, { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Calculator,
  ChevronRight,
  Copy,
  Check,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  AlertTriangle,
  Package,
  Download,
} from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';
import { calculateSalesTarget, projectSalesMilestones } from '@/lib/ecommerce/engine';
import { exportRowsToCsv } from '@/lib/ecommerce/storage';

type PlanningMode = 'revenue' | 'units';

interface BundleItem {
  name: string;
  cost: number;
  qty: number;
}

interface PlannerValues {
  mode: PlanningMode;
  target: number;
  orders: number;
  sell: number;
  pack: number;
  returnRate: number;
  returnCost: number;
  damage: number;
  fee: number;
  ship: number;
  ads: number;
}

const STORAGE_KEY = 'commercePlannerV1';

const DEFAULT_ITEMS: BundleItem[] = [
  { name: 'Product 1', cost: 20, qty: 1 },
  { name: 'Product 2', cost: 20, qty: 1 },
];

const DEFAULT_VALUES: PlannerValues = {
  mode: 'revenue',
  target: 100000,
  orders: 100,
  sell: 101,
  pack: 6,
  returnRate: 8.9,
  returnCost: 140,
  damage: 1,
  fee: 0,
  ship: 0,
  ads: 0,
};

const money = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);

const clampNonNeg = (value: number) => Math.max(0, Number.isFinite(value) ? value : 0);

type PlannerSnapshot = { items: BundleItem[]; values: PlannerValues };

const DEFAULT_SNAPSHOT: PlannerSnapshot = {
  items: DEFAULT_ITEMS.map((item) => ({ ...item })),
  values: { ...DEFAULT_VALUES },
};

function parseSavedState(raw: string | null): PlannerSnapshot {
  if (!raw) return DEFAULT_SNAPSHOT;
  try {
    const saved = JSON.parse(raw) as {
      items?: BundleItem[];
      values?: Partial<PlannerValues>;
    };
    const items =
      Array.isArray(saved.items) && saved.items.length > 0
        ? saved.items.map((item) => ({
            name: String(item.name || 'Product'),
            cost: clampNonNeg(Number(item.cost)),
            qty: Math.max(1, Math.floor(Number(item.qty) || 1)),
          }))
        : DEFAULT_ITEMS.map((item) => ({ ...item }));
    return {
      items,
      values: { ...DEFAULT_VALUES, ...(saved.values || {}) },
    };
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

let memorySnapshot: PlannerSnapshot = DEFAULT_SNAPSHOT;
let cachedRaw: string | null | undefined = undefined;
const listeners = new Set<() => void>();

function emitPlannerChange() {
  listeners.forEach((listener) => listener());
}

function readClientSnapshot(): PlannerSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return memorySnapshot;
    cachedRaw = raw;
    memorySnapshot = parseSavedState(raw);
    return memorySnapshot;
  } catch {
    return memorySnapshot;
  }
}

function subscribePlanner(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cachedRaw = undefined;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getPlannerSnapshot() {
  return readClientSnapshot();
}

function getPlannerServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

function writePlannerSnapshot(next: PlannerSnapshot) {
  memorySnapshot = next;
  try {
    const raw = JSON.stringify(next);
    localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
  } catch {
    cachedRaw = undefined;
  }
  emitPlannerChange();
}

export function EcommerceProfitPlannerTool() {
  const snapshot = useSyncExternalStore(
    subscribePlanner,
    getPlannerSnapshot,
    getPlannerServerSnapshot
  );
  const items = snapshot.items;
  const values = snapshot.values;
  const [copied, setCopied] = useState(false);

  const setItems = useCallback((next: BundleItem[] | ((prev: BundleItem[]) => BundleItem[])) => {
    const resolved = typeof next === 'function' ? next(memorySnapshot.items) : next;
    writePlannerSnapshot({ items: resolved, values: memorySnapshot.values });
  }, []);

  const setValues = useCallback((next: PlannerValues | ((prev: PlannerValues) => PlannerValues)) => {
    const resolved = typeof next === 'function' ? next(memorySnapshot.values) : next;
    writePlannerSnapshot({ items: memorySnapshot.items, values: resolved });
  }, []);

  const updateValue = useCallback(<K extends keyof PlannerValues>(key: K, next: PlannerValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: next }));
  }, [setValues]);

  const engineInputBase = useMemo(
    () => ({
      sellingPrice: values.sell,
      items: items.map((item) => ({
        name: item.name,
        unitCost: item.cost,
        quantity: item.qty,
      })),
      returnRatePct: values.returnRate,
      returnCharge: values.returnCost,
      packagingPerOrder: values.pack,
      damageAmongReturnsPct: values.damage,
      marketplaceFeePct: values.fee,
      fixedFeePerOrder: 0,
      sellerShippingPerOrder: values.ship,
      totalAdvertising: values.ads,
      additionalExpenses: 0,
    }),
    [items, values]
  );

  const result = useMemo(
    () =>
      calculateSalesTarget({
        ...engineInputBase,
        mode: values.mode,
        targetRevenue: values.target,
        ordersDispatched: values.orders,
      }),
    [engineInputBase, values.mode, values.target, values.orders]
  );

  const bundleCost = result.bundleCost;

  const calculation = useMemo(() => {
    if (result.invalid) {
      return {
        invalid: true as const,
        warning:
          result.warning ||
          'Enter valid prices, quantities and percentages. A positive sales target requires a positive selling price and returns below 100%.',
      };
    }
    return {
      invalid: false as const,
      orders: result.ordersDispatched,
      returned: result.returnedOrders,
      sold: result.successfulOrders,
      revenue: result.netSalesRevenue,
      inventory: result.inventoryInvestment,
      damageLoss: result.damageLoss,
      returnCharges: result.returnCharges,
      packaging: result.packaging,
      shipping: result.shipping,
      fees: result.marketplaceFees,
      ads: result.advertising,
      expenses: result.totalOperatingExpenses,
      profit: result.netOperatingProfit,
      capital: result.initialDispatchCapital,
      margin: result.profitMarginPct,
      roi: result.roiOnDispatchCapitalPct,
      profitPerSale: result.profitPerSuccessfulSale,
      recoverableStock: result.recoverableInventoryValue,
    };
  }, [result]);

  const milestones = useMemo(
    () => projectSalesMilestones(engineInputBase),
    [engineInputBase]
  );

  const handleCopyReport = async () => {
    if (calculation.invalid) return;
    const report = [
      `Net sales: ${money(calculation.revenue)}`,
      `Inventory investment: ${money(calculation.inventory)}`,
      `Initial dispatch capital: ${money(calculation.capital)}`,
      `Operating profit: ${money(calculation.profit)}`,
      `Profit margin: ${calculation.margin.toFixed(2)}%`,
      `ROI on dispatch capital: ${calculation.roi.toFixed(2)}%`,
      `Profit per retained sale: ${money(calculation.profitPerSale)}`,
      `Recoverable returned stock: ${money(calculation.recoverableStock)}`,
      `Orders: ${calculation.orders}`,
      `Total expenses: ${money(calculation.expenses)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      trackToolUse('ecommerce_profit_planner', 'ecommerce-tools');
      trackCopyResult('ecommerce_profit_planner');
      toast.success('Profit planner report copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Clipboard unavailable. Select and copy the results manually.');
    }
  };

  const handleReset = () => {
    writePlannerSnapshot({
      items: DEFAULT_ITEMS.map((item) => ({ ...item })),
      values: { ...DEFAULT_VALUES },
    });
    toast.info('Reset to default planner values');
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none';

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
          <span className="text-gray-900 font-medium">E-Commerce Profit Planner</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Package className="w-3.5 h-3.5" />
            <span>100% Free · Bundle &amp; Inventory Planner</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            E-Commerce Profit Planner
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Plan bundle inventory, sales targets, returns, and operating profit before you buy stock. See dispatch
            capital, recoverable returns, and ROI in one view.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-gray-900">1. Sales Target</h2>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <label htmlFor="planning-mode" className="block text-sm font-medium text-gray-700 mb-1.5">
                Planning mode
              </label>
              <select
                id="planning-mode"
                value={values.mode}
                onChange={(e) => updateValue('mode', e.target.value as PlanningMode)}
                className={`${inputClass} bg-white mb-4`}
              >
                <option value="revenue">Net sales target (after returns)</option>
                <option value="units">Orders dispatched</option>
              </select>

              {values.mode === 'revenue' ? (
                <div>
                  <label htmlFor="target-revenue" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Target revenue (₹)
                  </label>
                  <input
                    id="target-revenue"
                    type="number"
                    min={0}
                    value={values.target}
                    onChange={(e) => updateValue('target', clampNonNeg(Number(e.target.value)))}
                    className={inputClass}
                  />
                  <input
                    aria-label="Revenue slider"
                    type="range"
                    min={10000}
                    max={1000000}
                    step={10000}
                    value={Math.min(1000000, Math.max(10000, values.target))}
                    onChange={(e) => updateValue('target', Number(e.target.value))}
                    className="w-full mt-3 accent-orange-600"
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="orders-dispatched" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Orders dispatched
                  </label>
                  <input
                    id="orders-dispatched"
                    type="number"
                    min={0}
                    step={1}
                    value={values.orders}
                    onChange={(e) => updateValue('orders', Math.floor(clampNonNeg(Number(e.target.value))))}
                    className={inputClass}
                  />
                  <input
                    aria-label="Order slider"
                    type="range"
                    min={10}
                    max={10000}
                    step={10}
                    value={Math.min(10000, Math.max(10, values.orders))}
                    onChange={(e) => updateValue('orders', Number(e.target.value))}
                    className="w-full mt-3 accent-orange-600"
                  />
                </div>
              )}
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">2. Bundle Composition</h2>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div
                    key={`item-${index}`}
                    className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] gap-2 items-end"
                  >
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Product</label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const next = [...items];
                          next[index] = { ...next[index], name: e.target.value };
                          setItems(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Cost (₹)</label>
                      <input
                        type="number"
                        min={0}
                        step={0.01}
                        value={item.cost}
                        onChange={(e) => {
                          const next = [...items];
                          next[index] = { ...next[index], cost: clampNonNeg(Number(e.target.value)) };
                          setItems(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Qty</label>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={item.qty}
                        onChange={(e) => {
                          const next = [...items];
                          next[index] = {
                            ...next[index],
                            qty: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                          };
                          setItems(next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label="Remove product"
                      disabled={items.length === 1}
                      onClick={() => {
                        if (items.length === 1) return;
                        setItems(items.filter((_, i) => i !== index));
                      }}
                      className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:text-rose-600 hover:border-rose-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  setItems([...items, { name: `Product ${items.length + 1}`, cost: 0, qty: 1 }])
                }
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-orange-700 hover:text-orange-800 px-3 py-2 rounded-xl border border-orange-200 bg-orange-50 hover:bg-orange-100 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add product
              </button>
              <p className="mt-4 text-sm text-gray-600">
                Purchase cost per bundle:{' '}
                <strong className="text-gray-900">{money(bundleCost)}</strong>
              </p>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">3. Selling Price &amp; Expenses</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    ['sell', 'Selling price / bundle (₹)', values.sell, undefined],
                    ['pack', 'Packaging / order (₹)', values.pack, undefined],
                    ['returnRate', 'Return rate (%)', values.returnRate, 100],
                    ['returnCost', 'Return charge / return (₹)', values.returnCost, undefined],
                    ['damage', 'Damage among returns (%)', values.damage, 100],
                    ['fee', 'Marketplace fee (%)', values.fee, 100],
                    ['ship', 'Seller shipping / order (₹)', values.ship, undefined],
                    ['ads', 'Total advertising (₹)', values.ads, undefined],
                  ] as const
                ).map(([key, label, value, max]) => (
                  <div key={key}>
                    <label htmlFor={`field-${key}`} className="block text-sm font-medium text-gray-700 mb-1.5">
                      {label}
                    </label>
                    <input
                      id={`field-${key}`}
                      type="number"
                      min={0}
                      max={max}
                      step={0.01}
                      value={value}
                      onChange={(e) => updateValue(key, clampNonNeg(Number(e.target.value)))}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-gray-500 leading-relaxed">
                Shipping is seller-paid cost only. Damage rate applies to returned bundles. Fees apply to retained
                sales. GST, income tax, and overhead are excluded.
              </p>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {calculation.invalid ? (
              <div
                role="alert"
                className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 shadow-sm flex gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-sm text-rose-800">{calculation.warning}</p>
              </div>
            ) : (
              <>
                <div
                  className={`rounded-2xl border p-6 shadow-sm ${
                    calculation.profit >= 0
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-rose-50/70 border-rose-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                      Operating Profit
                    </span>
                    <Calculator
                      className={`w-5 h-5 ${
                        calculation.profit >= 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    />
                  </div>
                  <div
                    className={`text-4xl font-bold ${
                      calculation.profit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {money(calculation.profit)}
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    Margin <span className="font-semibold">{calculation.margin.toFixed(2)}%</span> · ROI{' '}
                    <span className="font-semibold">{calculation.roi.toFixed(2)}%</span>
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm" aria-live="polite">
                  <h2 className="text-base font-semibold text-gray-900 mb-4">4. Financial Summary</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        ['Net sales', money(calculation.revenue)],
                        ['Inventory investment', money(calculation.inventory)],
                        ['Initial dispatch capital', money(calculation.capital)],
                        ['Profit per retained sale', money(calculation.profitPerSale)],
                        ['Recoverable returned stock', money(calculation.recoverableStock)],
                        ['Orders dispatched', calculation.orders.toLocaleString('en-IN')],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="text-xs text-gray-500">{label}</div>
                        <div className="text-base font-bold text-gray-900 mt-0.5">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-base font-semibold text-gray-900 mb-3">5. Inventory Purchase Requirements</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 text-gray-600">Expected retained sales</td>
                          <td className="py-2.5 text-right font-medium text-gray-900">
                            {calculation.sold.toFixed(1)}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2.5 text-gray-600">Expected returns</td>
                          <td className="py-2.5 text-right font-medium text-gray-900">
                            {calculation.returned.toFixed(1)}
                          </td>
                        </tr>
                        {items.map((item) => {
                          const pieces = calculation.orders * Math.floor(clampNonNeg(item.qty));
                          return (
                            <tr key={item.name} className="border-b border-gray-100">
                              <td className="py-2.5 text-gray-600">
                                {item.name} ({pieces.toLocaleString('en-IN')} pieces)
                              </td>
                              <td className="py-2.5 text-right font-medium text-gray-900">
                                {money(pieces * clampNonNeg(item.cost))}
                              </td>
                            </tr>
                          );
                        })}
                        <tr>
                          <td className="py-2.5 font-semibold text-gray-900">Total inventory cost</td>
                          <td className="py-2.5 text-right font-semibold text-gray-900">
                            {money(calculation.inventory)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h2 className="text-base font-semibold text-gray-900 mb-3">6. Expense Breakdown</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody>
                        {(
                          [
                            ['Cost of retained goods', money(calculation.sold * bundleCost)],
                            ['Return charges', money(calculation.returnCharges)],
                            ['Damage loss', money(calculation.damageLoss)],
                            ['Packaging', money(calculation.packaging)],
                            ['Shipping', money(calculation.shipping)],
                            ['Marketplace fees', money(calculation.fees)],
                            ['Advertising', money(calculation.ads)],
                            ['Total operating expenses', money(calculation.expenses)],
                          ] as const
                        ).map(([label, value]) => (
                          <tr key={label} className="border-b border-gray-100 last:border-0">
                            <td className="py-2.5 text-gray-600">{label}</td>
                            <td className="py-2.5 text-right font-medium text-gray-900">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                    Inventory investment is the cost of buying all dispatched bundles upfront. Recoverable returns
                    remain inventory assets, not profit expenses. Initial dispatch capital excludes later return
                    charges and payout delays.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied Report' : 'Copy Report'}
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h2 className="text-base font-semibold text-gray-900">7. Sales Milestone Projection</h2>
                    <button
                      type="button"
                      onClick={() =>
                        exportRowsToCsv(
                          'sales-milestones.csv',
                          milestones.map((row) => ({
                            targetRevenue: row.targetRevenue,
                            orders: row.result.ordersDispatched,
                            netSales: row.result.netSalesRevenue,
                            profit: row.result.netOperatingProfit,
                            dispatchCapital: row.result.initialDispatchCapital,
                            marginPct: row.result.profitMarginPct,
                          }))
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      CSV
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[520px]">
                      <thead>
                        <tr className="text-left text-gray-500 border-b border-gray-100">
                          <th className="py-2">Target revenue</th>
                          <th className="py-2 text-right">Orders</th>
                          <th className="py-2 text-right">Profit</th>
                          <th className="py-2 text-right">Capital</th>
                        </tr>
                      </thead>
                      <tbody>
                        {milestones.map((row) => (
                          <tr key={row.targetRevenue} className="border-b border-gray-50">
                            <td className="py-2">{money(row.targetRevenue)}</td>
                            <td className="py-2 text-right">
                              {row.result.ordersDispatched.toLocaleString('en-IN')}
                            </td>
                            <td className="py-2 text-right">{money(row.result.netOperatingProfit)}</td>
                            <td className="py-2 text-right">{money(row.result.initialDispatchCapital)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center gap-2 text-xs text-gray-500 px-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>All calculations run locally in your browser. Nothing is uploaded.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Plan Bundle Profit Before Buying Inventory"
          steps={[
            {
              title: 'Set a sales target',
              description:
                'Choose a net revenue goal or a fixed number of dispatched orders so the planner sizes inventory correctly.',
            },
            {
              title: 'Build your bundle SKU',
              description:
                'Add each product in the combo with unit cost and quantity. The tool totals purchase cost per bundle automatically.',
            },
            {
              title: 'Layer returns and fees',
              description:
                'Enter selling price, return rate, damage, packaging, shipping, marketplace fees, and ads to see operating profit and dispatch capital.',
            },
          ]}
          tipsTitle="Inventory & Profit Planning Tips"
          tips={[
            'Buy inventory for dispatched orders, not only retained sales — returns still consume stock and reverse fees.',
            'Treat recoverable returned stock as inventory assets when estimating cash burn, not as instant profit loss.',
            'Use revenue mode when you have a monthly GMV goal; use units mode when packing capacity is the bottleneck.',
            'Pair this planner with the Price & Profit Calculator for GST / ITC unit economics on each SKU.',
          ]}
          faqs={[
            {
              question: 'How is operating profit calculated in this planner?',
              answer:
                'Net sales equal retained (non-returned) orders times selling price. Operating expenses include cost of retained goods, return charges, damage loss, packaging, shipping, marketplace fees, and advertising. Operating profit is net sales minus those expenses.',
            },
            {
              question: 'What is initial dispatch capital?',
              answer:
                'It is the cash you typically need before payouts arrive: inventory for all dispatched bundles plus packaging, seller-paid shipping, and advertising. Later return charges and delayed marketplace payouts are excluded.',
            },
            {
              question: 'How does return rate affect how many orders I must dispatch?',
              answer:
                'In revenue mode, required dispatches equal ceil(target revenue ÷ (selling price × (1 − return rate))). Higher returns mean you must ship more units to hit the same net sales.',
            },
            {
              question: 'Is GST included?',
              answer:
                'No. This planner focuses on bundle inventory and operating cash flow. Use the Price & Profit Calculator for GST slabs, ITC, and per-order breakeven pricing.',
            },
          ]}
          relatedTools={[
            {
              name: 'E-Commerce Calculator Toolkit',
              href: '/tools/ecommerce-calculators',
              description: 'Hub for pricing, reverse investment, capital rotation, and working capital tools.',
            },
            {
              name: 'Product Pricing Calculator',
              href: '/tools/product-pricing-calculator',
              description: 'Break-even and target-margin selling prices after returns and fees.',
            },
            {
              name: 'Price & Profit Calculator',
              href: '/tools/price-profit-calculator',
              description: 'Per-order profit after returns, RTO, GST, and ITC with breakeven pricing.',
            },
            {
              name: 'Return & Damage Impact',
              href: '/tools/return-impact-calculator',
              description: 'See how return and RTO rates change profit and recoverable stock.',
            },
          ]}
        />
      </div>
    </div>
  );
}

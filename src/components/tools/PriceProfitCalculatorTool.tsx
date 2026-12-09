'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  ChevronRight,
  Copy,
  Check,
  TrendingUp,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { trackToolUse, trackCopyResult } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

export function PriceProfitCalculatorTool() {
  const [sellingPrice, setSellingPrice] = useState<number>(349);
  const [productCost, setProductCost] = useState<number>(150);
  const [packagingCost, setPackagingCost] = useState<number>(15);
  const [adCost, setAdCost] = useState<number>(0);
  const [forwardShipping, setForwardShipping] = useState<number>(0);
  const [commissionPct, setCommissionPct] = useState<number>(0);
  const [gstPct, setGstPct] = useState<number>(5);
  const [useItc, setUseItc] = useState<boolean>(true);
  const [returnRatePct, setReturnRatePct] = useState<number>(18);
  const [returnPenalty, setReturnPenalty] = useState<number>(160);
  const [damagedReturnPct, setDamagedReturnPct] = useState<number>(5);
  const [targetProfit, setTargetProfit] = useState<number>(50);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const p = Math.max(0, sellingPrice);
    const cost = Math.max(0, productCost);
    const pack = Math.max(0, packagingCost);
    const ad = Math.max(0, adCost);
    const ship = Math.max(0, forwardShipping);
    const commRate = Math.max(0, commissionPct) / 100;
    const gstRate = Math.max(0, gstPct) / 100;
    const retRate = Math.min(99, Math.max(0, returnRatePct)) / 100;
    const retLoss = Math.max(0, returnPenalty);
    const dmgRate = Math.min(100, Math.max(0, damagedReturnPct)) / 100;

    // Output GST is inclusive in selling price: P * gstRate / (1 + gstRate)
    const outputGst = gstRate > 0 ? (p * gstRate) / (1 + gstRate) : 0;
    const costItc = useItc && gstRate > 0 ? (cost * gstRate) / (1 + gstRate) : 0;
    const commissionAmt = p * commRate;
    const serviceItc = useItc ? (pack + ship + commissionAmt) * 0.18 : 0;
    const netGstPayable = Math.max(0, outputGst - costItc - serviceItc);

    // Delivered orders earn: P - cost - pack - ship - commission - netGst - ad
    // Returned orders lose: retLoss + pack + ad + (dmgRate * cost)
    const deliveredProfit = p - cost - pack - ship - commissionAmt - netGstPayable - ad;
    const lossPerReturn = retLoss + pack + ad + dmgRate * cost;
    const expectedProfitPerOrder = (1 - retRate) * deliveredProfit - retRate * lossPerReturn;
    const profitMarginPct = p > 0 ? (expectedProfitPerOrder / p) * 100 : 0;

    const calcProfitAtPrice = (price: number) => {
      const outG = gstRate > 0 ? (price * gstRate) / (1 + gstRate) : 0;
      const comm = price * commRate;
      const cItc = useItc && gstRate > 0 ? (cost * gstRate) / (1 + gstRate) : 0;
      const sItc = useItc ? (pack + ship + comm) * 0.18 : 0;
      const netG = Math.max(0, outG - cItc - sItc);
      const deliv = price - cost - pack - ship - comm - netG - ad;
      return (1 - retRate) * deliv - retRate * lossPerReturn;
    };

    const findPriceForProfit = (desired: number) => {
      let lo = 0;
      let hi = 100000;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (calcProfitAtPrice(mid) < desired) lo = mid;
        else hi = mid;
      }
      return Math.ceil(hi);
    };

    const breakevenPrice = findPriceForProfit(0);
    const recommendedPrice = findPriceForProfit(targetProfit);

    const denom = deliveredProfit + lossPerReturn;
    const maxReturnRatePct =
      denom > 0 && deliveredProfit > 0 ? Math.min(100, Math.max(0, (deliveredProfit / denom) * 100)) : 0;

    return {
      outputGst,
      netGstPayable,
      commissionAmt,
      deliveredProfit,
      expectedProfitPerOrder,
      profitMarginPct,
      breakevenPrice,
      recommendedPrice,
      maxReturnRatePct,
      returnBurnPerOrder: retRate * lossPerReturn,
    };
  }, [
    sellingPrice,
    productCost,
    packagingCost,
    adCost,
    forwardShipping,
    commissionPct,
    gstPct,
    useItc,
    returnRatePct,
    returnPenalty,
    damagedReturnPct,
    targetProfit,
  ]);

  const handleCopySummary = async () => {
    const summary = [
      `Listing Price: ₹${sellingPrice.toFixed(0)}`,
      `Net Profit / Order (after ${returnRatePct}% returns): ₹${metrics.expectedProfitPerOrder.toFixed(2)} (${metrics.profitMarginPct.toFixed(1)}%)`,
      `Net GST Payable: ₹${metrics.netGstPayable.toFixed(2)}`,
      `Return / RTO Burn per Order: ₹${metrics.returnBurnPerOrder.toFixed(2)}`,
      `Breakeven Listing Price: ₹${metrics.breakevenPrice}`,
      `Recommended Price (for ₹${targetProfit} profit): ₹${metrics.recommendedPrice}`,
      `Max Sustainable Return Rate: ${metrics.maxReturnRatePct.toFixed(1)}%`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      trackToolUse('price_profit_calculator', 'ecommerce-tools');
      trackCopyResult('price_profit_calculator');
      toast.success('Profit breakdown copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy summary');
    }
  };

  const handleReset = () => {
    setSellingPrice(349);
    setProductCost(150);
    setPackagingCost(15);
    setAdCost(0);
    setForwardShipping(0);
    setCommissionPct(0);
    setGstPct(5);
    setUseItc(true);
    setReturnRatePct(18);
    setReturnPenalty(160);
    setDamagedReturnPct(5);
    setTargetProfit(50);
    toast.info('Reset to default values');
  };

  const isProfitable = metrics.expectedProfitPerOrder >= 0;

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=ecommerce-tools" className="hover:text-gray-900 transition-colors">
            E-Commerce Tools
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Price &amp; Profit Calculator</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Calculator className="w-3.5 h-3.5" />
            <span>100% Free · Instant Calculation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            E-Commerce Price &amp; Profit Calculator
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            See your real profit per order after customer returns, RTO penalties, GST, and Input Tax Credit (ITC), plus
            your exact breakeven listing price.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-gray-900">Order &amp; Cost Inputs</h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="selling-price" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Listing / Selling Price (₹)
                </label>
                <input
                  id="selling-price"
                  type="number"
                  min={0}
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="product-cost" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Product Cost (₹)
                </label>
                <input
                  id="product-cost"
                  type="number"
                  min={0}
                  value={productCost}
                  onChange={(e) => setProductCost(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="packaging-cost" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Packaging &amp; Label Cost (₹)
                </label>
                <input
                  id="packaging-cost"
                  type="number"
                  min={0}
                  value={packagingCost}
                  onChange={(e) => setPackagingCost(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="forward-shipping" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Forward Shipping Deduction (₹)
                </label>
                <input
                  id="forward-shipping"
                  type="number"
                  min={0}
                  value={forwardShipping}
                  onChange={(e) => setForwardShipping(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="ad-cost" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ad Cost per Order (₹)
                </label>
                <input
                  id="ad-cost"
                  type="number"
                  min={0}
                  value={adCost}
                  onChange={(e) => setAdCost(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="damaged-return" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Damaged / Unsellable Returns (%)
                </label>
                <input
                  id="damaged-return"
                  type="number"
                  min={0}
                  max={100}
                  value={damagedReturnPct}
                  onChange={(e) => setDamagedReturnPct(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="return-rate" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Customer Return / RTO Rate (%)
                </label>
                <input
                  id="return-rate"
                  type="number"
                  min={0}
                  max={99}
                  value={returnRatePct}
                  onChange={(e) => setReturnRatePct(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="return-penalty" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Loss per Customer Return (₹)
                </label>
                <input
                  id="return-penalty"
                  type="number"
                  min={0}
                  value={returnPenalty}
                  onChange={(e) => setReturnPenalty(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="gst-rate" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Product GST Slab (%)
                </label>
                <select
                  id="gst-rate"
                  value={gstPct}
                  onChange={(e) => setGstPct(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                >
                  <option value={0}>0% (Exempt)</option>
                  <option value={5}>5% GST</option>
                  <option value={12}>12% GST</option>
                  <option value={18}>18% GST</option>
                  <option value={28}>28% GST</option>
                </select>
              </div>

              <div>
                <label htmlFor="commission-pct" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Marketplace Commission (%)
                </label>
                <input
                  id="commission-pct"
                  type="number"
                  min={0}
                  max={80}
                  step="0.5"
                  value={commissionPct}
                  onChange={(e) => setCommissionPct(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="target-profit" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Target Net Profit / Order (₹)
                </label>
                <input
                  id="target-profit"
                  type="number"
                  min={0}
                  value={targetProfit}
                  onChange={(e) => setTargetProfit(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-gray-900 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                />
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={useItc}
                    onChange={(e) => setUseItc(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Claim Input Tax Credit (ITC)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`rounded-2xl border p-6 shadow-sm ${
                isProfitable ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Real Profit Per Shipped Order
                </span>
                {isProfitable ? (
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                )}
              </div>
              <div className={`text-4xl font-bold ${isProfitable ? 'text-emerald-700' : 'text-rose-700'}`}>
                ₹{metrics.expectedProfitPerOrder.toFixed(2)}
              </div>
              <p className="text-sm text-gray-700 mt-1">
                Effective margin: <span className="font-semibold">{metrics.profitMarginPct.toFixed(1)}%</span> after{' '}
                {returnRatePct}% returns
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
              <h2 className="text-base font-semibold text-gray-900">Pricing &amp; Tax Breakdown</h2>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="text-xs text-gray-500">Breakeven Price</div>
                  <div className="text-xl font-bold text-gray-900 mt-0.5">₹{metrics.breakevenPrice}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-100">
                  <div className="text-xs text-orange-700">Recommended Price</div>
                  <div className="text-xl font-bold text-orange-800 mt-0.5">₹{metrics.recommendedPrice}</div>
                </div>
              </div>

              <div className="space-y-2.5 text-sm pt-2 border-t border-gray-100">
                <div className="flex justify-between text-gray-600">
                  <span>Profit on Delivered Order</span>
                  <span className="font-medium text-gray-900">₹{metrics.deliveredProfit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Return / RTO Burn (Avg / Order)</span>
                  <span className="font-medium text-rose-600">-₹{metrics.returnBurnPerOrder.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Net GST Payable (After ITC)</span>
                  <span className="font-medium text-gray-900">₹{metrics.netGstPayable.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Max Sustainable Return Rate</span>
                  <span className="font-semibold text-gray-900">{metrics.maxReturnRatePct.toFixed(1)}%</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied Breakdown' : 'Copy Profit Summary'}
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500 px-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>All calculations run locally in your browser. Nothing is uploaded or stored.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Price Products for Profit After Returns"
          steps={[
            {
              title: 'Enter Unit & Ad Costs',
              description:
                'Add your purchase price, packaging material, and average ad spend per order (total ad spend divided by total orders).',
            },
            {
              title: 'Set Return Rate & Damage',
              description:
                'Enter your expected customer return rate (typically 15–25% on Meesho) and reverse shipping deduction per return.',
            },
            {
              title: 'Check Breakeven & Target Price',
              description:
                'Compare your current listing price against the breakeven price and recommended listing price to protect your margin.',
            },
          ]}
          tipsTitle="Seller Pricing & GST Tips"
          tips={[
            'Every customer return burns reverse shipping, packaging, ad cost, and sometimes damaged stock.',
            'Claiming Input Tax Credit (ITC) on GST purchase bills lowers your net GST payable on every delivered order.',
            'Always keep a buffer above your breakeven price so seasonal spikes in return rates do not wipe out profits.',
            'Track SKU-level return rates weekly and raise prices or pause ads on high-return SKUs.',
          ]}
          faqs={[
            {
              question: 'Why does a ₹40 per-order margin often become a net loss?',
              answer:
                'When a customer returns an order, you lose the reverse shipping fee (~₹150–₹170), packaging, and ad cost for that order. At a 20% return rate, 1 return can wipe out the profit of 4 delivered orders.',
            },
            {
              question: 'How is Input Tax Credit (ITC) factored into the calculation?',
              answer:
                'When you toggle on ITC, the calculator subtracts the GST you already paid on your wholesale stock and 18% GST on packaging/shipping/commission from your output GST.',
            },
            {
              question: 'What is Max Sustainable Return Rate?',
              answer:
                'It is the highest customer return percentage your current listing price can absorb before your average profit per shipped order drops to zero.',
            },
          ]}
          relatedTools={[
            {
              name: 'E-Commerce Profit Planner',
              href: '/tools/ecommerce-profit-planner',
              description: 'Plan bundle inventory, dispatch capital, and operating profit.',
            },
            {
              name: 'Label Crop & Sort',
              href: '/tools/label-crop-sort',
              description: 'Crop tax invoices, sort by SKU or courier, and merge shops.',
            },
            {
              name: 'Meesho QR Labels',
              href: '/tools/meesho-qr-labels',
              description: 'Add your shop QR code to every shipping label.',
            },
            {
              name: 'PDF Layout',
              href: '/tools/pdf-layout',
              description: 'Combine 2, 4, 6, or 8 labels onto one A4 sheet.',
            },
          ]}
        />
      </div>
    </div>
  );
}

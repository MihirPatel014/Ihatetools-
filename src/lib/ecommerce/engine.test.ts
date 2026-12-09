import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAdvertising,
  calculateBreakEven,
  calculateBundleCost,
  calculateCapitalRotation,
  calculateEffectiveUnitCost,
  calculateEcommerceMetrics,
  calculateGst,
  calculateInventoryPlan,
  calculateProductPricing,
  calculateProfitLoss,
  calculateReturnImpact,
  calculateReverseInvestment,
  calculateSalesTarget,
  calculateWorkingCapital,
  compareMarketplaces,
  projectSalesMilestones,
} from './engine';

test('default sample sales target matches HTML planner math', () => {
  const result = calculateSalesTarget({
    mode: 'revenue',
    targetRevenue: 100000,
    ordersDispatched: 0,
    sellingPrice: 101,
    items: [
      { name: 'Product A', unitCost: 20, quantity: 1 },
      { name: 'Product B', unitCost: 20, quantity: 1 },
    ],
    returnRatePct: 8.9,
    returnCharge: 140,
    packagingPerOrder: 6,
    damageAmongReturnsPct: 1,
    marketplaceFeePct: 0,
    fixedFeePerOrder: 0,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });

  assert.equal(result.invalid, false);
  assert.equal(result.bundleCost, 40);
  assert.equal(result.ordersDispatched, 1087);
  assert.ok(Math.abs(result.netOperatingProfit - 40300.96) < 1);
});

test('zero returns', () => {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: 100,
    sellingPrice: 500,
    items: [{ name: 'X', unitCost: 200, quantity: 1 }],
    returnRatePct: 0,
    returnCharge: 100,
    packagingPerOrder: 20,
    damageAmongReturnsPct: 0,
    marketplaceFeePct: 10,
    fixedFeePerOrder: 10,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });
  assert.equal(result.successfulOrders, 100);
  assert.equal(result.returnedOrders, 0);
  assert.equal(result.netSalesRevenue, 50000);
  assert.ok(result.netOperatingProfit > 0);
});

test('100% returns', () => {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: 100,
    sellingPrice: 500,
    items: [{ name: 'X', unitCost: 200, quantity: 1 }],
    returnRatePct: 100,
    returnCharge: 100,
    packagingPerOrder: 20,
    damageAmongReturnsPct: 10,
    marketplaceFeePct: 0,
    fixedFeePerOrder: 0,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });
  assert.equal(result.successfulOrders, 0);
  assert.equal(result.netSalesRevenue, 0);
  assert.ok(result.netOperatingProfit < 0);
});

test('zero sales', () => {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: 0,
    sellingPrice: 500,
    items: [{ name: 'X', unitCost: 200, quantity: 1 }],
    returnRatePct: 10,
    returnCharge: 100,
    packagingPerOrder: 20,
    damageAmongReturnsPct: 5,
    marketplaceFeePct: 10,
    fixedFeePerOrder: 10,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });
  assert.equal(result.ordersDispatched, 0);
  assert.equal(result.netOperatingProfit, 0);
});

test('negative profit scenario', () => {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: 100,
    sellingPrice: 150,
    items: [{ name: 'X', unitCost: 200, quantity: 1 }],
    returnRatePct: 20,
    returnCharge: 150,
    packagingPerOrder: 20,
    damageAmongReturnsPct: 10,
    marketplaceFeePct: 15,
    fixedFeePerOrder: 20,
    sellerShippingPerOrder: 0,
    totalAdvertising: 5000,
    additionalExpenses: 0,
  });
  assert.ok(result.netOperatingProfit < 0);
});

test('bulk purchase cost conversion and multi-product bundle', () => {
  const unitCost1 = calculateEffectiveUnitCost(1000, 10);
  const unitCost2 = calculateEffectiveUnitCost(500, 5);
  assert.equal(unitCost1, 100);
  assert.equal(unitCost2, 100);
  assert.equal(
    calculateBundleCost([
      { unitCost: unitCost1, quantity: 2 },
      { unitCost: unitCost2, quantity: 1 },
    ]),
    300
  );
});

test('damaged and recoverable returned inventory', () => {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: 100,
    sellingPrice: 500,
    items: [{ name: 'X', unitCost: 200, quantity: 1 }],
    returnRatePct: 20,
    returnCharge: 100,
    packagingPerOrder: 20,
    damageAmongReturnsPct: 15,
    marketplaceFeePct: 0,
    fixedFeePerOrder: 0,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });
  assert.equal(result.returnedOrders, 20);
  assert.equal(result.damageLoss, 600);
  assert.equal(result.recoverableInventoryValue, 3400);
});

test('sales milestones projection', () => {
  const rows = projectSalesMilestones({
    sellingPrice: 101,
    items: [
      { name: 'A', unitCost: 20, quantity: 1 },
      { name: 'B', unitCost: 20, quantity: 1 },
    ],
    returnRatePct: 8.9,
    returnCharge: 140,
    packagingPerOrder: 6,
    damageAmongReturnsPct: 1,
    marketplaceFeePct: 0,
    fixedFeePerOrder: 0,
    sellerShippingPerOrder: 0,
    totalAdvertising: 0,
    additionalExpenses: 0,
  });
  assert.equal(rows.length, 5);
  assert.equal(rows[1].targetRevenue, 100000);
  assert.equal(rows[1].result.ordersDispatched, 1087);
});

test('reverse investment keeps emergency reserve out of inventory', () => {
  const result = calculateReverseInvestment({
    availableCapital: 100000,
    emergencyReservePct: 20,
    bundleCost: 40,
    sellingPrice: 101,
    packagingPerOrder: 6,
    shippingPerOrder: 0,
    returnRatePct: 8.9,
    returnCharge: 140,
    marketplaceFeePct: 0,
    fixedFeePerOrder: 0,
    advertisingBudget: 0,
    damageAmongReturnsPct: 1,
  });
  assert.equal(result.emergencyReserve, 20000);
  assert.equal(result.usableCapital, 80000);
  assert.ok(result.maxBundles > 0);
  assert.ok(result.maxBundles * 46 <= 80000);
});

test('product pricing distinguishes break-even and target margin', () => {
  const result = calculateProductPricing({
    purchaseCost: 40,
    packagingPerOrder: 6,
    shippingPerOrder: 0,
    marketplaceCommissionPct: 0,
    fixedMarketplaceFee: 0,
    returnRatePct: 8.9,
    returnCharge: 140,
    damageAmongReturnsPct: 1,
    advertisingPerOrder: 0,
    targetProfitMarginPct: 25,
  });
  assert.ok(result.recommendedPrice >= result.breakEvenPrice);
  assert.equal(result.marginTable.length, 7);
  assert.ok(result.markupPctAtRecommended !== result.expectedMarginPct);
});

test('return impact rejects overlapping rates', () => {
  const bad = calculateReturnImpact({
    dispatchedOrders: 100,
    productCost: 40,
    sellingPrice: 101,
    packagingCost: 6,
    customerReturnRatePct: 60,
    rtoRatePct: 50,
    customerReturnCharge: 140,
    rtoCharge: 100,
    damageRatePct: 1,
    salvageValuePerDamagedUnit: 5,
  });
  assert.equal(bad.invalid, true);
});

test('working capital projection length', () => {
  const result = calculateWorkingCapital({
    averageDailyOrders: 20,
    averageSellingPrice: 101,
    purchaseCostPerOrder: 40,
    packagingPerOrder: 6,
    shippingPerOrder: 0,
    returnRatePct: 8.9,
    marketplaceFeePct: 0,
    settlementDelayDays: 15,
    supplierCreditDays: 0,
    replenishmentLeadDays: 7,
    safetyStockDays: 5,
    availableWorkingCapital: 50000,
    projectionDays: 30,
  });
  assert.equal(result.cashFlow.length, 30);
  assert.ok(result.recommendedWorkingCapital >= result.minimumWorkingCapital);
});

test('capital rotation completes cycles', () => {
  const result = calculateCapitalRotation({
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
    projectionMonths: 3,
  });
  assert.ok(result.completedCycles >= 1);
  assert.equal(result.cycles.length, result.completedCycles);
});

test('GST inclusive vs exclusive purchase', () => {
  const excl = calculateGst({
    purchasePrice: 100,
    purchaseIncludesGst: false,
    productGstRatePct: 18,
    sellingPrice: 200,
    sellingIncludesGst: false,
    marketplaceServiceFees: 10,
    gstOnServiceFeesPct: 18,
    otherEligibleExpenses: 0,
    gstOnOtherExpensesPct: 18,
    gstTcsPct: 1,
    otherSettlementDeductions: 0,
  });
  const incl = calculateGst({
    purchasePrice: 118,
    purchaseIncludesGst: true,
    productGstRatePct: 18,
    sellingPrice: 236,
    sellingIncludesGst: true,
    marketplaceServiceFees: 10,
    gstOnServiceFeesPct: 18,
    otherEligibleExpenses: 0,
    gstOnOtherExpensesPct: 18,
    gstTcsPct: 1,
    otherSettlementDeductions: 0,
  });
  assert.ok(Math.abs(excl.purchaseGst - 18) < 0.01);
  assert.ok(Math.abs(incl.purchaseTaxableValue - 100) < 0.01);
  assert.ok(excl.eligibleItc > 0);
});

test('break-even unreachable when contribution negative', () => {
  const result = calculateBreakEven({
    productCost: 200,
    sellingPrice: 150,
    variableExpensesPerOrder: 20,
    returnRatePct: 20,
    returnCharge: 140,
    monthlyFixedExpenses: 10000,
    targetMonthlyProfit: 5000,
  });
  assert.equal(result.unreachable, true);
  assert.equal(result.breakEvenOrders, null);
});

test('advertising ROAS and P&L COGS formula', () => {
  const ads = calculateAdvertising({
    advertisingBudget: 10000,
    costPerClick: 5,
    conversionRatePct: 2,
    averageOrderValue: 500,
    returnRatePct: 10,
    productAndFulfillmentCost: 200,
    marketplaceFeesPerOrder: 50,
    targetProfitMarginPct: 20,
  });
  assert.equal(ads.estimatedClicks, 2000);
  assert.equal(ads.estimatedOrders, 40);

  const pl = calculateProfitLoss({
    openingInventory: 10000,
    purchases: 20000,
    closingInventory: 8000,
    grossSales: 50000,
    refundsAndDiscounts: 2000,
    marketplaceFees: 3000,
    shipping: 1000,
    packaging: 500,
    returnExpenses: 800,
    advertising: 2000,
    software: 300,
    salaries: 5000,
    rent: 4000,
    otherExpenses: 200,
  });
  assert.equal(pl.cogs, 22000);
  assert.equal(pl.netSales, 48000);
});

test('inventory planner respects MOQ and bundle bottleneck', () => {
  const result = calculateInventoryPlan({
    availableInventory: 50,
    averageDailySales: 10,
    supplierLeadDays: 7,
    safetyStockDays: 3,
    purchasePrice: 40,
    minOrderQuantity: 100,
    cartonQuantity: 25,
    availableBudget: 100000,
    recoverableReturnedInventory: 0,
    targetCoverageDays: 20,
    bundleComponents: [
      { name: 'A', available: 100, qtyPerBundle: 2 },
      { name: 'B', available: 40, qtyPerBundle: 1 },
    ],
  });
  assert.equal(result.maxSellableBundles, 40);
  assert.ok(result.recommendedPurchaseQuantity >= 100);
});

test('marketplace comparison highlights best profit', () => {
  const { rows, bestId } = compareMarketplaces([
    {
      id: 'meesho',
      name: 'Meesho',
      sellingPrice: 299,
      commissionPct: 0,
      fixedFee: 0,
      collectionFeePct: 0,
      shippingCharge: 0,
      returnCharge: 140,
      returnRatePct: 20,
      packaging: 15,
      advertisingPerOrder: 10,
      settlementDays: 7,
      serviceTaxPct: 18,
      productCost: 120,
    },
    {
      id: 'amazon',
      name: 'Amazon',
      sellingPrice: 349,
      commissionPct: 15,
      fixedFee: 10,
      collectionFeePct: 2,
      shippingCharge: 40,
      returnCharge: 60,
      returnRatePct: 12,
      packaging: 15,
      advertisingPerOrder: 20,
      settlementDays: 14,
      serviceTaxPct: 18,
      productCost: 120,
    },
  ]);
  assert.equal(rows.length, 2);
  assert.ok(bestId);
});

test('legacy calculateEcommerceMetrics still works', () => {
  const result = calculateEcommerceMetrics({
    orderQuantity: 10,
    sellingPrice: 100,
    bundleCost: 40,
    returnRatePct: 0,
    returnCharge: 0,
    packagingCost: 5,
    damageRatePct: 0,
    marketplaceCommissionPct: 0,
    fixedMarketplaceFee: 0,
    sellerShippingCost: 0,
    advertisingCostPerOrder: 0,
    additionalExpenses: 0,
    gstRatePct: 0,
    useItc: false,
  });
  assert.equal(result.netSalesRevenue, 1000);
  assert.equal(result.netOperatingProfit, 1000 - 400 - 50);
});

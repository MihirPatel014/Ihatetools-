import { clampNonNeg, clampPct, roundMoney } from './money';
import type {
  AdvertisingInput,
  AdvertisingResult,
  BreakEvenInput,
  BreakEvenResult,
  BundleComponent,
  CapitalRotationInput,
  CapitalRotationResult,
  GstCalculatorInput,
  GstCalculatorResult,
  InventoryPlannerInput,
  InventoryPlannerResult,
  MarketplaceComparisonRow,
  MarketplaceConfig,
  ProductPricingInput,
  ProductPricingResult,
  ProfitLossInput,
  ProfitLossResult,
  ReturnImpactInput,
  ReturnImpactResult,
  ReverseInvestmentInput,
  ReverseInvestmentResult,
  SalesTargetInput,
  SalesTargetResult,
  WorkingCapitalInput,
  WorkingCapitalResult,
} from './types';

/** Effective unit cost from wholesale / bulk purchase price. */
export function calculateEffectiveUnitCost(wholesalePrice: number, bulkQuantity: number): number {
  const price = clampNonNeg(wholesalePrice);
  const qty = Math.floor(clampNonNeg(bulkQuantity));
  if (qty <= 0) return price;
  return price / qty;
}

/** Bundle purchase cost = Σ (unit cost × qty in bundle). Uses whole component qty. */
export function calculateBundleCost(items: { unitCost: number; quantity: number }[]): number {
  return items.reduce(
    (sum, item) => sum + clampNonNeg(item.unitCost) * Math.max(0, Math.floor(clampNonNeg(item.quantity))),
    0
  );
}

function emptySalesResult(warning: string, bundleCost: number): SalesTargetResult {
  return {
    invalid: true,
    warning,
    bundleCost,
    ordersDispatched: 0,
    successfulOrders: 0,
    returnedOrders: 0,
    grossSalesRevenue: 0,
    netSalesRevenue: 0,
    inventoryInvestment: 0,
    costOfSoldGoods: 0,
    returnCharges: 0,
    damageLoss: 0,
    packaging: 0,
    shipping: 0,
    marketplaceFees: 0,
    fixedFees: 0,
    advertising: 0,
    additionalExpenses: 0,
    totalOperatingExpenses: 0,
    initialDispatchCapital: 0,
    netOperatingProfit: 0,
    profitMarginPct: 0,
    roiOnDispatchCapitalPct: 0,
    profitPerSuccessfulSale: 0,
    recoverableInventoryValue: 0,
    inventoryLines: [],
  };
}

/**
 * Module 1 — Sales Target & Bundle Profit Planner.
 * Matches the HTML commerce planner: net sales after returns; inventory for all dispatches.
 */
export function calculateSalesTarget(input: SalesTargetInput): SalesTargetResult {
  const items: BundleComponent[] = Array.isArray(input.items) ? input.items : [];
  const bundleCost = calculateBundleCost(items);
  const sell = clampNonNeg(input.sellingPrice);
  const returnRate = clampPct(input.returnRatePct) / 100;
  const damageRate = clampPct(input.damageAmongReturnsPct) / 100;
  const feeRate = clampPct(input.marketplaceFeePct) / 100;
  const pack = clampNonNeg(input.packagingPerOrder);
  const returnCharge = clampNonNeg(input.returnCharge);
  const ship = clampNonNeg(input.sellerShippingPerOrder);
  const fixedFee = clampNonNeg(input.fixedFeePerOrder);
  const ads = clampNonNeg(input.totalAdvertising);
  const additional = clampNonNeg(input.additionalExpenses);
  const target = clampNonNeg(input.targetRevenue);
  const revenueMode = input.mode === 'revenue';

  const invalidQty = items.some(
    (item) =>
      !Number.isFinite(Number(item.unitCost)) ||
      Number(item.unitCost) < 0 ||
      !Number.isInteger(Number(item.quantity)) ||
      Number(item.quantity) < 1
  );
  const invalidTarget = revenueMode && target > 0 && sell * (1 - returnRate) <= 0;

  if (invalidQty || invalidTarget || items.length === 0) {
    return emptySalesResult(
      'Enter valid prices, quantities and percentages. A positive sales target requires a positive selling price and returns below 100%.',
      bundleCost
    );
  }

  const orders = revenueMode
    ? sell * (1 - returnRate) > 0
      ? Math.ceil(target / (sell * (1 - returnRate)))
      : 0
    : Math.floor(clampNonNeg(input.ordersDispatched));

  const returned = orders * returnRate;
  const sold = orders - returned;
  const grossSalesRevenue = orders * sell;
  const netSalesRevenue = sold * sell;
  const inventoryInvestment = orders * bundleCost;
  const costOfSoldGoods = sold * bundleCost;
  const damageLoss = returned * damageRate * bundleCost;
  const returnCharges = returned * returnCharge;
  const packaging = orders * pack;
  const shipping = orders * ship;
  const marketplaceFees = netSalesRevenue * feeRate;
  const fixedFees = orders * fixedFee;
  const totalOperatingExpenses =
    costOfSoldGoods + damageLoss + returnCharges + packaging + shipping + marketplaceFees + fixedFees + ads + additional;
  // Spec: Net operating profit = Net revenue - COGS - operating expenses & damage
  // COGS already included in totalOperatingExpenses above for expense table clarity;
  // profit uses net revenue minus all expense lines (including COGS).
  const netOperatingProfit = netSalesRevenue - (totalOperatingExpenses - costOfSoldGoods) - costOfSoldGoods;
  const initialDispatchCapital = inventoryInvestment + packaging + shipping + ads;
  const profitMarginPct = netSalesRevenue > 0 ? (netOperatingProfit / netSalesRevenue) * 100 : 0;
  const roiOnDispatchCapitalPct =
    initialDispatchCapital > 0 ? (netOperatingProfit / initialDispatchCapital) * 100 : 0;

  const inventoryLines = items.map((item) => {
    const pieces = orders * Math.floor(clampNonNeg(item.quantity));
    return {
      name: item.name || 'Product',
      pieces,
      cost: pieces * clampNonNeg(item.unitCost),
    };
  });

  return {
    invalid: false,
    bundleCost: roundMoney(bundleCost),
    ordersDispatched: orders,
    successfulOrders: sold,
    returnedOrders: returned,
    grossSalesRevenue: roundMoney(grossSalesRevenue),
    netSalesRevenue: roundMoney(netSalesRevenue),
    inventoryInvestment: roundMoney(inventoryInvestment),
    costOfSoldGoods: roundMoney(costOfSoldGoods),
    returnCharges: roundMoney(returnCharges),
    damageLoss: roundMoney(damageLoss),
    packaging: roundMoney(packaging),
    shipping: roundMoney(shipping),
    marketplaceFees: roundMoney(marketplaceFees),
    fixedFees: roundMoney(fixedFees),
    advertising: roundMoney(ads),
    additionalExpenses: roundMoney(additional),
    totalOperatingExpenses: roundMoney(totalOperatingExpenses),
    initialDispatchCapital: roundMoney(initialDispatchCapital),
    netOperatingProfit: roundMoney(netOperatingProfit),
    profitMarginPct: roundMoney(profitMarginPct),
    roiOnDispatchCapitalPct: roundMoney(roiOnDispatchCapitalPct),
    profitPerSuccessfulSale: roundMoney(sold ? netOperatingProfit / sold : 0),
    recoverableInventoryValue: roundMoney(returned * bundleCost - damageLoss),
    inventoryLines,
  };
}

/** Projection table for common revenue milestones. */
export function projectSalesMilestones(
  base: Omit<SalesTargetInput, 'mode' | 'targetRevenue' | 'ordersDispatched'>,
  milestones: number[] = [50000, 100000, 200000, 500000, 1000000]
): { targetRevenue: number; result: SalesTargetResult }[] {
  return milestones.map((targetRevenue) => ({
    targetRevenue,
    result: calculateSalesTarget({
      ...base,
      mode: 'revenue',
      targetRevenue,
      ordersDispatched: 0,
    }),
  }));
}

/** Module 2 — Reverse Investment Calculator */
export function calculateReverseInvestment(input: ReverseInvestmentInput): ReverseInvestmentResult {
  const available = clampNonNeg(input.availableCapital);
  const reservePct = clampPct(input.emergencyReservePct) / 100;
  const emergencyReserve = available * reservePct;
  const usableCapital = Math.max(0, available - emergencyReserve - clampNonNeg(input.advertisingBudget));

  const bundleCost = clampNonNeg(input.bundleCost);
  const pack = clampNonNeg(input.packagingPerOrder);
  const ship = clampNonNeg(input.shippingPerOrder);
  const capitalPerBundle = bundleCost + pack + ship + clampNonNeg(input.fixedFeePerOrder);
  const maxBundles = capitalPerBundle > 0 ? Math.floor(usableCapital / capitalPerBundle) : 0;

  const plan = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: maxBundles,
    sellingPrice: input.sellingPrice,
    items: [{ name: 'Bundle', unitCost: bundleCost, quantity: 1 }],
    returnRatePct: input.returnRatePct,
    returnCharge: input.returnCharge,
    packagingPerOrder: pack,
    damageAmongReturnsPct: input.damageAmongReturnsPct,
    marketplaceFeePct: input.marketplaceFeePct,
    fixedFeePerOrder: input.fixedFeePerOrder,
    sellerShippingPerOrder: ship,
    totalAdvertising: input.advertisingBudget,
    additionalExpenses: 0,
  });

  const inventorySpend = maxBundles * capitalPerBundle;
  const remainingCash = usableCapital - inventorySpend + emergencyReserve;
  const capitalAfterCycle =
    remainingCash + plan.recoverableInventoryValue + Math.max(0, plan.netOperatingProfit);

  return {
    usableCapital: roundMoney(usableCapital),
    emergencyReserve: roundMoney(emergencyReserve),
    capitalPerBundleDispatch: roundMoney(capitalPerBundle),
    maxBundles,
    successfulSales: plan.successfulOrders,
    returnedOrders: plan.returnedOrders,
    expectedRevenue: plan.netSalesRevenue,
    expectedOperatingProfit: plan.netOperatingProfit,
    remainingCash: roundMoney(remainingCash),
    expectedRoiPct: roundMoney(
      usableCapital > 0 ? (plan.netOperatingProfit / usableCapital) * 100 : 0
    ),
    capitalAfterCycle: roundMoney(capitalAfterCycle),
  };
}

function expectedProfitAtPrice(price: number, input: ProductPricingInput): number {
  const p = clampNonNeg(price);
  const cost = clampNonNeg(input.purchaseCost);
  const pack = clampNonNeg(input.packagingPerOrder);
  const ship = clampNonNeg(input.shippingPerOrder);
  const fixed = clampNonNeg(input.fixedMarketplaceFee);
  const ad = clampNonNeg(input.advertisingPerOrder);
  const ret = clampPct(input.returnRatePct) / 100;
  const dmg = clampPct(input.damageAmongReturnsPct) / 100;
  const retCharge = clampNonNeg(input.returnCharge);
  const commission = clampPct(input.marketplaceCommissionPct) / 100;

  // Per dispatched order expected profit after returns (statistical).
  const delivered = 1 - ret;
  const revenue = delivered * p;
  const cogs = delivered * cost;
  const fees = delivered * (p * commission + fixed);
  const ops = pack + ship + ad; // paid on every dispatch
  const returnCost = ret * (retCharge + dmg * cost);
  return revenue - cogs - fees - ops - returnCost;
}

function findPriceForTargetProfit(input: ProductPricingInput, targetProfit: number): number {
  let lo = 0;
  let hi = Math.max(1000, clampNonNeg(input.purchaseCost) * 20 + 1000);
  // Expand upper bound until profit exceeds target
  for (let i = 0; i < 20 && expectedProfitAtPrice(hi, input) < targetProfit; i++) {
    hi *= 2;
  }
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (expectedProfitAtPrice(mid, input) < targetProfit) lo = mid;
    else hi = mid;
  }
  return Math.ceil(hi * 100) / 100;
}

/** Module 3 — Product Pricing Calculator */
export function calculateProductPricing(input: ProductPricingInput): ProductPricingResult {
  const breakEvenPrice = findPriceForTargetProfit(input, 0);
  const targetMargin = clampPct(input.targetProfitMarginPct, 60) / 100;

  // Solve for price where profit / (delivered * price) ≈ target margin
  // Use binary search on price with margin constraint via profit target = margin * net revenue proxy
  let lo = breakEvenPrice;
  let hi = Math.max(breakEvenPrice * 3, breakEvenPrice + 500);
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    const profit = expectedProfitAtPrice(mid, input);
    const delivered = 1 - clampPct(input.returnRatePct) / 100;
    const netRev = delivered * mid;
    const margin = netRev > 0 ? profit / netRev : 0;
    if (margin < targetMargin) lo = mid;
    else hi = mid;
  }
  const recommendedPrice = Math.ceil(hi * 100) / 100;
  const expectedProfitPerOrder = expectedProfitAtPrice(recommendedPrice, input);
  const delivered = 1 - clampPct(input.returnRatePct) / 100;
  const netRev = delivered * recommendedPrice;
  const expectedMarginPct = netRev > 0 ? (expectedProfitPerOrder / netRev) * 100 : 0;
  const totalExpensePerOrderAtRecommended = roundMoney(netRev - expectedProfitPerOrder);

  // Max purchase price that still hits target margin at the recommended selling price
  let clo = 0;
  let chi = clampNonNeg(input.purchaseCost) * 5 + recommendedPrice;
  for (let i = 0; i < 40; i++) {
    const mid = (clo + chi) / 2;
    const profit = expectedProfitAtPrice(recommendedPrice, { ...input, purchaseCost: mid });
    const margin = netRev > 0 ? profit / netRev : 0;
    if (margin >= targetMargin) clo = mid;
    else chi = mid;
  }
  const maxAffordablePurchasePrice = roundMoney(clo);

  const markupPctAtRecommended =
    input.purchaseCost > 0
      ? ((recommendedPrice - input.purchaseCost) / input.purchaseCost) * 100
      : 0;

  const marginTargets = [10, 15, 20, 25, 30, 35, 40];
  const marginTable = marginTargets.map((targetMarginPct) => {
    const priced = calculateProductPricingSimple({ ...input, targetProfitMarginPct: targetMarginPct });
    return {
      targetMarginPct,
      price: priced.recommendedPrice,
      profit: priced.expectedProfitPerOrder,
    };
  });

  return {
    breakEvenPrice: roundMoney(breakEvenPrice),
    recommendedPrice: roundMoney(recommendedPrice),
    expectedProfitPerOrder: roundMoney(expectedProfitPerOrder),
    expectedMarginPct: roundMoney(expectedMarginPct),
    totalExpensePerOrderAtRecommended,
    maxAffordablePurchasePrice,
    markupPctAtRecommended: roundMoney(markupPctAtRecommended),
    marginTable,
  };
}

/** Non-recursive helper for margin table rows. */
function calculateProductPricingSimple(input: ProductPricingInput): {
  recommendedPrice: number;
  expectedProfitPerOrder: number;
} {
  const breakEvenPrice = findPriceForTargetProfit(input, 0);
  const targetMargin = clampPct(input.targetProfitMarginPct, 60) / 100;
  let lo = breakEvenPrice;
  let hi = Math.max(breakEvenPrice * 3, breakEvenPrice + 500);
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const profit = expectedProfitAtPrice(mid, input);
    const delivered = 1 - clampPct(input.returnRatePct) / 100;
    const netRev = delivered * mid;
    const margin = netRev > 0 ? profit / netRev : 0;
    if (margin < targetMargin) lo = mid;
    else hi = mid;
  }
  const recommendedPrice = Math.ceil(hi * 100) / 100;
  return {
    recommendedPrice: roundMoney(recommendedPrice),
    expectedProfitPerOrder: roundMoney(expectedProfitAtPrice(recommendedPrice, input)),
  };
}

/** Module 4 — Capital Rotation Calculator */
export function calculateCapitalRotation(input: CapitalRotationInput): CapitalRotationResult {
  const months = Math.max(1, Math.min(24, Math.floor(input.projectionMonths || 1)));
  const cycleDays = Math.max(1, clampNonNeg(input.salesCycleDays));
  const settlementDelay = clampNonNeg(input.settlementDelayDays);
  const cyclesPerMonth = 30 / cycleDays;
  const completedCycles = Math.floor(months * cyclesPerMonth);

  let cash = clampNonNeg(input.initialInvestment);
  let pendingSettlements = 0;
  let remainingInventoryValue = 0;
  let cumulativeRevenue = 0;
  let cumulativeProfit = 0;
  const cycles = [];

  const sellThrough = clampPct(input.sellThroughRatePct) / 100;
  const margin = clampPct(input.netProfitMarginPct) / 100;
  const reinvestPct = clampPct(input.profitReinvestmentPct) / 100;
  const reservePct = clampPct(input.cashReservePct) / 100;
  const productCost = clampNonNeg(input.productCost);
  const sellingPrice = clampNonNeg(input.sellingPrice);
  const monthlyAdd = clampNonNeg(input.monthlyAdditionalInvestment);

  for (let c = 1; c <= Math.max(1, completedCycles); c++) {
    // Release settlements that have matured (approx: settle previous cycle after delay)
    if (c > 1 && settlementDelay <= cycleDays) {
      cash += pendingSettlements;
      pendingSettlements = 0;
    } else if (c > 1 && settlementDelay > cycleDays) {
      const releaseFraction = cycleDays / settlementDelay;
      const release = pendingSettlements * releaseFraction;
      cash += release;
      pendingSettlements -= release;
    }

    if (c > 1) {
      cash += monthlyAdd / Math.max(1, cyclesPerMonth);
    }

    const reserved = cash * reservePct;
    const deployable = Math.max(0, cash - reserved);
    const units = productCost > 0 ? Math.floor(deployable / productCost) : 0;
    const inventoryPurchased = units * productCost;
    cash -= inventoryPurchased;

    const soldUnits = units * sellThrough;
    const revenue = soldUnits * sellingPrice;
    // Profit from margin on revenue (seller assumption), not revenue - cost alone
    const profit = revenue * margin;
    const unsoldValue = (units - soldUnits) * productCost;
    remainingInventoryValue = unsoldValue;

    // Settlements hold revenue until delay elapses; cost already paid from cash
    pendingSettlements += revenue;
    // If settlement delay is 0, cash receives revenue immediately
    if (settlementDelay === 0) {
      cash += revenue;
      pendingSettlements = 0;
    }

    const reinvestedProfit = Math.max(0, profit) * reinvestPct;
    const withdrawnProfit = Math.max(0, profit) * (1 - reinvestPct);
    // Reinvested profit stays in business cash when settled; track withdrawn separately
    if (settlementDelay === 0) {
      cash -= withdrawnProfit;
    }

    cumulativeRevenue += revenue;
    cumulativeProfit += profit;

    cycles.push({
      cycle: c,
      startCapital: roundMoney(deployable + reserved + inventoryPurchased),
      inventoryPurchased: roundMoney(inventoryPurchased),
      revenue: roundMoney(revenue),
      profit: roundMoney(profit),
      reinvestedProfit: roundMoney(reinvestedProfit),
      withdrawnProfit: roundMoney(withdrawnProfit),
      availableCash: roundMoney(cash),
      pendingSettlements: roundMoney(pendingSettlements),
      remainingInventoryValue: roundMoney(remainingInventoryValue),
      cumulativeRevenue: roundMoney(cumulativeRevenue),
      cumulativeProfit: roundMoney(cumulativeProfit),
    });
  }

  const last = cycles[cycles.length - 1];
  const endingBusinessCapital = last
    ? last.availableCash + last.pendingSettlements + last.remainingInventoryValue
    : clampNonNeg(input.initialInvestment);

  return {
    cycles,
    completedCycles: cycles.length,
    endingBusinessCapital: roundMoney(endingBusinessCapital),
    cumulativeRevenue: roundMoney(cumulativeRevenue),
    cumulativeProfit: roundMoney(cumulativeProfit),
  };
}

/** Module 5 — Return & Damage Impact */
export function calculateReturnImpact(input: ReturnImpactInput): ReturnImpactResult {
  const dispatched = Math.floor(clampNonNeg(input.dispatchedOrders));
  const customerReturnRate = clampPct(input.customerReturnRatePct) / 100;
  const rtoRate = clampPct(input.rtoRatePct) / 100;

  if (customerReturnRate + rtoRate > 1) {
    return {
      invalid: true,
      warning: 'Customer return rate + RTO rate cannot exceed 100% (mutually exclusive).',
      successfulOrders: 0,
      customerReturns: 0,
      rtoOrders: 0,
      lostSalesRevenue: 0,
      returnLogisticsExpenses: 0,
      damagedInventoryCost: 0,
      recoverableInventoryValue: 0,
      salvageValue: 0,
      totalFinancialLoss: 0,
      adjustedNetProfit: 0,
      maxSustainableReturnRatePct: 0,
      sensitivity: [],
    };
  }

  const cost = clampNonNeg(input.productCost);
  const sell = clampNonNeg(input.sellingPrice);
  const pack = clampNonNeg(input.packagingCost);
  const customerReturns = dispatched * customerReturnRate;
  const rtoOrders = dispatched * rtoRate;
  const successful = dispatched - customerReturns - rtoOrders;
  const damageRate = clampPct(input.damageRatePct) / 100;
  const failed = customerReturns + rtoOrders;

  const lostSalesRevenue = failed * sell;
  const returnLogistics =
    customerReturns * clampNonNeg(input.customerReturnCharge) +
    rtoOrders * clampNonNeg(input.rtoCharge);
  const damagedUnits = failed * damageRate;
  const damagedInventoryCost = damagedUnits * cost;
  const recoverableInventoryValue = failed * cost - damagedInventoryCost;
  const salvageValue = damagedUnits * clampNonNeg(input.salvageValuePerDamagedUnit);

  const revenue = successful * sell;
  const cogs = successful * cost;
  const packagingAll = dispatched * pack;
  const adjustedNetProfit =
    revenue - cogs - packagingAll - returnLogistics - damagedInventoryCost + salvageValue;
  const totalFinancialLoss =
    lostSalesRevenue + returnLogistics + damagedInventoryCost - salvageValue - recoverableInventoryValue * 0;

  // Max sustainable combined failure rate (customer+RTO treated as one rate for sensitivity)
  const deliveredProfit = sell - cost - pack;
  const lossPerFail =
    clampNonNeg(input.customerReturnCharge) + pack + damageRate * cost - clampNonNeg(input.salvageValuePerDamagedUnit) * damageRate;
  const denom = deliveredProfit + lossPerFail;
  const maxSustainableReturnRatePct =
    denom > 0 && deliveredProfit > 0 ? Math.min(100, (deliveredProfit / denom) * 100) : 0;

  const sensitivity = [0, 5, 10, 15, 20, 25, 30].map((returnRatePct) => {
    const rate = clampPct(returnRatePct) / 100;
    const fails = dispatched * rate;
    const ok = dispatched - fails;
    const damaged = fails * damageRate;
    const logistics = fails * clampNonNeg(input.customerReturnCharge);
    const dmgCost = damaged * cost;
    const salvage = damaged * clampNonNeg(input.salvageValuePerDamagedUnit);
    const profit =
      ok * sell - ok * cost - dispatched * pack - logistics - dmgCost + salvage;
    return { returnRatePct, profit: roundMoney(profit) };
  });

  return {
    invalid: false,
    successfulOrders: successful,
    customerReturns,
    rtoOrders,
    lostSalesRevenue: roundMoney(lostSalesRevenue),
    returnLogisticsExpenses: roundMoney(returnLogistics),
    damagedInventoryCost: roundMoney(damagedInventoryCost),
    recoverableInventoryValue: roundMoney(recoverableInventoryValue),
    salvageValue: roundMoney(salvageValue),
    totalFinancialLoss: roundMoney(totalFinancialLoss),
    adjustedNetProfit: roundMoney(adjustedNetProfit),
    maxSustainableReturnRatePct: roundMoney(maxSustainableReturnRatePct),
    sensitivity,
  };
}

/** Module 6 — Working Capital & Settlement */
export function calculateWorkingCapital(input: WorkingCapitalInput): WorkingCapitalResult {
  const dailyOrders = clampNonNeg(input.averageDailyOrders);
  const sell = clampNonNeg(input.averageSellingPrice);
  const cost = clampNonNeg(input.purchaseCostPerOrder);
  const pack = clampNonNeg(input.packagingPerOrder);
  const ship = clampNonNeg(input.shippingPerOrder);
  const returnRate = clampPct(input.returnRatePct) / 100;
  const feeRate = clampPct(input.marketplaceFeePct) / 100;
  const settleDays = Math.max(0, Math.floor(input.settlementDelayDays));
  const creditDays = Math.max(0, Math.floor(input.supplierCreditDays));
  const lead = Math.max(0, Math.floor(input.replenishmentLeadDays));
  const safety = Math.max(0, Math.floor(input.safetyStockDays));
  const days = Math.max(1, Math.min(90, Math.floor(input.projectionDays || 30)));

  const successfulRate = 1 - returnRate;
  const dailyCogsCash = dailyOrders * cost; // inventory cash need (before supplier credit)
  const dailyPackShip = dailyOrders * (pack + ship);
  const dailyFees = dailyOrders * successfulRate * sell * feeRate;
  const dailyOperatingExpense = dailyCogsCash + dailyPackShip + dailyFees;

  const inventoryDays = lead + safety;
  const inventoryInvestment = dailyOrders * cost * inventoryDays;
  const pendingSettlements = dailyOrders * successfulRate * sell * settleDays;
  // Cash tied until supplier credit offsets purchases
  const purchaseFloat = Math.max(0, settleDays - creditDays) * dailyCogsCash;
  const minimumWorkingCapital = inventoryInvestment + dailyPackShip * settleDays + purchaseFloat;
  const recommendedWorkingCapital = minimumWorkingCapital * 1.25;
  const available = clampNonNeg(input.availableWorkingCapital);
  const cashSurplusOrShortage = available - recommendedWorkingCapital;

  const maxSustainableDailyOrders =
    recommendedWorkingCapital > 0 && dailyOrders > 0
      ? Math.floor((available / recommendedWorkingCapital) * dailyOrders)
      : 0;

  let cash = available;
  let pending = 0;
  let inventoryValue = inventoryInvestment;
  let firstShortageDay: number | null = null;
  const cashFlow = [];
  const settlementQueue: number[] = Array(Math.max(settleDays, 1)).fill(0);

  for (let day = 1; day <= days; day++) {
    // Receive matured settlements
    if (settleDays === 0) {
      cash += dailyOrders * successfulRate * sell * (1 - feeRate);
    } else {
      const matured = settlementQueue.shift() || 0;
      cash += matured;
      pending = Math.max(0, pending - matured);
      const todaySettlement = dailyOrders * successfulRate * sell * (1 - feeRate);
      settlementQueue.push(todaySettlement);
      pending += todaySettlement;
    }

    // Pay supplier after credit period approximation: pay today's COGS if creditDays===0
    const purchaseToday = dailyOrders * cost;
    if (creditDays === 0) {
      cash -= purchaseToday;
    } else if (day > creditDays) {
      cash -= purchaseToday;
    }

    cash -= dailyPackShip;
    inventoryValue = dailyOrders * cost * inventoryDays;

    const canRestock = cash >= purchaseToday + dailyPackShip;
    if (!canRestock && firstShortageDay === null) firstShortageDay = day;

    cashFlow.push({
      day,
      cash: roundMoney(cash),
      pendingSettlements: roundMoney(pending),
      inventoryValue: roundMoney(inventoryValue),
      canRestock,
    });
  }

  return {
    dailyOperatingExpense: roundMoney(dailyOperatingExpense),
    weeklyOperatingExpense: roundMoney(dailyOperatingExpense * 7),
    pendingSettlements: roundMoney(pendingSettlements),
    inventoryInvestment: roundMoney(inventoryInvestment),
    minimumWorkingCapital: roundMoney(minimumWorkingCapital),
    recommendedWorkingCapital: roundMoney(recommendedWorkingCapital),
    cashSurplusOrShortage: roundMoney(cashSurplusOrShortage),
    maxSustainableDailyOrders,
    firstShortageDay,
    cashFlow,
  };
}

/** Module 7 — Marketplace comparison */
export function compareMarketplaces(configs: MarketplaceConfig[]): {
  rows: MarketplaceComparisonRow[];
  bestId: string | null;
} {
  const rows: MarketplaceComparisonRow[] = configs.map((m) => {
    const ret = clampPct(m.returnRatePct) / 100;
    const delivered = 1 - ret;
    const sell = clampNonNeg(m.sellingPrice);
    const cost = clampNonNeg(m.productCost);
    const commission = delivered * sell * (clampPct(m.commissionPct) / 100);
    const collection = delivered * sell * (clampPct(m.collectionFeePct) / 100);
    const fixed = clampNonNeg(m.fixedFee);
    const ship = clampNonNeg(m.shippingCharge);
    const pack = clampNonNeg(m.packaging);
    const ad = clampNonNeg(m.advertisingPerOrder);
    const returnCharge = ret * clampNonNeg(m.returnCharge);
    const serviceTax =
      (commission + collection + fixed) * (clampPct(m.serviceTaxPct) / 100);

    const netRevenue = delivered * sell;
    const totalExpenses =
      delivered * cost + commission + collection + fixed + ship + pack + ad + returnCharge + serviceTax;
    const profit = netRevenue - totalExpenses;
    const marginPct = netRevenue > 0 ? (profit / netRevenue) * 100 : 0;
    const invested = cost + pack + ship + ad;
    const roiPct = invested > 0 ? (profit / invested) * 100 : 0;

    // Rough break-even: binary search price with same fee structure (inline to avoid recursion)
    const profitAt = (price: number) => {
      const p = clampNonNeg(price);
      const d = 1 - ret;
      const rev = d * p;
      const comm = d * p * (clampPct(m.commissionPct) / 100);
      const coll = d * p * (clampPct(m.collectionFeePct) / 100);
      const st = (comm + coll + fixed) * (clampPct(m.serviceTaxPct) / 100);
      const exp =
        d * cost + comm + coll + fixed + ship + pack + ad + returnCharge + st;
      return rev - exp;
    };
    let lo = 0;
    let hi = Math.max(sell * 3, cost * 5 + 100);
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (profitAt(mid) < 0) lo = mid;
      else hi = mid;
    }
    const breakEvenPrice = roundMoney(hi);
    const workingCapitalNeed = (cost + pack) * Math.max(1, m.settlementDays);

    return {
      id: m.id,
      name: m.name,
      netRevenue: roundMoney(netRevenue),
      totalExpenses: roundMoney(totalExpenses),
      profitPerOrder: roundMoney(profit),
      marginPct: roundMoney(marginPct),
      roiPct: roundMoney(roiPct),
      breakEvenPrice,
      workingCapitalNeed: roundMoney(workingCapitalNeed),
    };
  });

  let bestId: string | null = null;
  let bestProfit = -Infinity;
  for (const row of rows) {
    if (row.profitPerOrder > bestProfit) {
      bestProfit = row.profitPerOrder;
      bestId = row.id;
    }
  }

  return { rows, bestId };
}

/** Module 8 — GST & ITC */
export function calculateGst(input: GstCalculatorInput): GstCalculatorResult {
  const gstRate = clampPct(input.productGstRatePct) / 100;
  let purchaseTaxable = clampNonNeg(input.purchasePrice);
  let purchaseGst = 0;
  if (input.purchaseIncludesGst && gstRate > 0) {
    purchaseTaxable = purchaseTaxable / (1 + gstRate);
    purchaseGst = clampNonNeg(input.purchasePrice) - purchaseTaxable;
  } else {
    purchaseGst = purchaseTaxable * gstRate;
  }

  let salesTaxable = clampNonNeg(input.sellingPrice);
  let outputGst = 0;
  if (input.sellingIncludesGst && gstRate > 0) {
    salesTaxable = salesTaxable / (1 + gstRate);
    outputGst = clampNonNeg(input.sellingPrice) - salesTaxable;
  } else {
    outputGst = salesTaxable * gstRate;
  }

  const serviceFees = clampNonNeg(input.marketplaceServiceFees);
  const serviceGst = serviceFees * (clampPct(input.gstOnServiceFeesPct) / 100);
  const other = clampNonNeg(input.otherEligibleExpenses);
  const otherGst = other * (clampPct(input.gstOnOtherExpensesPct) / 100);
  const eligibleItc = purchaseGst + serviceGst + otherGst;
  const estimatedNetGstLiability = Math.max(0, outputGst - eligibleItc);

  const revenueExcludingGst = salesTaxable;
  const profitExcludingRecoverableGst =
    salesTaxable - purchaseTaxable - serviceFees - other;

  const tcs = clampNonNeg(input.sellingPrice) * (clampPct(input.gstTcsPct) / 100);
  const settlementAfterTcsAndDeductions =
    clampNonNeg(input.sellingPrice) - tcs - clampNonNeg(input.otherSettlementDeductions) - serviceFees;

  return {
    purchaseTaxableValue: roundMoney(purchaseTaxable),
    purchaseGst: roundMoney(purchaseGst),
    salesTaxableValue: roundMoney(salesTaxable),
    outputGst: roundMoney(outputGst),
    eligibleItc: roundMoney(eligibleItc),
    estimatedNetGstLiability: roundMoney(estimatedNetGstLiability),
    revenueExcludingGst: roundMoney(revenueExcludingGst),
    profitExcludingRecoverableGst: roundMoney(profitExcludingRecoverableGst),
    settlementAfterTcsAndDeductions: roundMoney(settlementAfterTcsAndDeductions),
  };
}

/** Module 9 — Break-even */
export function calculateBreakEven(input: BreakEvenInput): BreakEvenResult {
  const sell = clampNonNeg(input.sellingPrice);
  const cost = clampNonNeg(input.productCost);
  const variable = clampNonNeg(input.variableExpensesPerOrder);
  const ret = clampPct(input.returnRatePct) / 100;
  const retCharge = clampNonNeg(input.returnCharge);
  const fixed = clampNonNeg(input.monthlyFixedExpenses);
  const targetProfit = clampNonNeg(input.targetMonthlyProfit);

  const contribution =
    (1 - ret) * (sell - cost - variable) - ret * (retCharge + variable);

  const unreachable = contribution <= 0;
  const breakEvenOrders = unreachable ? null : Math.ceil(fixed / contribution);
  const breakEvenRevenue = breakEvenOrders === null ? null : breakEvenOrders * sell * (1 - ret);
  const dailyOrdersRequired = breakEvenOrders === null ? null : breakEvenOrders / 30;
  const ordersForTargetProfit = unreachable
    ? null
    : Math.ceil((fixed + targetProfit) / contribution);

  const volumes = [0, 50, 100, 200, 500, 1000, 2000];
  const volumeTable = volumes.map((orders) => {
    const revenue = orders * (1 - ret) * sell;
    const expenses = fixed + orders * ((1 - ret) * (cost + variable) + ret * (retCharge + variable));
    return {
      orders,
      revenue: roundMoney(revenue),
      expenses: roundMoney(expenses),
      profit: roundMoney(revenue - expenses),
    };
  });

  return {
    contributionPerOrder: roundMoney(contribution),
    breakEvenOrders,
    breakEvenRevenue: breakEvenRevenue === null ? null : roundMoney(breakEvenRevenue),
    dailyOrdersRequired: dailyOrdersRequired === null ? null : roundMoney(dailyOrdersRequired),
    ordersForTargetProfit,
    unreachable,
    volumeTable,
  };
}

/** Module 11 — Advertising profitability */
export function calculateAdvertising(input: AdvertisingInput): AdvertisingResult {
  const budget = clampNonNeg(input.advertisingBudget);
  const cpc = clampNonNeg(input.costPerClick);
  const conv = clampPct(input.conversionRatePct) / 100;
  const aov = clampNonNeg(input.averageOrderValue);
  const ret = clampPct(input.returnRatePct) / 100;
  const unitCost = clampNonNeg(input.productAndFulfillmentCost);
  const fees = clampNonNeg(input.marketplaceFeesPerOrder);

  const estimatedClicks = cpc > 0 ? budget / cpc : 0;
  const estimatedOrders = estimatedClicks * conv;
  const successfulOrders = estimatedOrders * (1 - ret);
  const customerAcquisitionCost = estimatedOrders > 0 ? budget / estimatedOrders : 0;
  const grossRevenue = estimatedOrders * aov;
  const netRevenue = successfulOrders * aov;
  const grossRoas = budget > 0 ? grossRevenue / budget : 0;
  const netRoasAfterReturns = budget > 0 ? netRevenue / budget : 0;
  const adCostPerSuccessfulOrder = successfulOrders > 0 ? budget / successfulOrders : 0;
  const profitAfterAdvertising =
    netRevenue - successfulOrders * (unitCost + fees) - estimatedOrders * 0 - budget;
  // Rough: fulfillment still incurred on returned orders' packaging often — keep simple: cost on successful only + full ad budget

  const contribution = aov * (1 - ret) - (unitCost + fees) * (1 - ret);
  const breakEvenRoas = contribution > 0 ? aov / contribution : 0;
  const targetMargin = clampPct(input.targetProfitMarginPct) / 100;
  const maxAffordableCac =
    contribution > 0 ? Math.max(0, contribution * (1 - targetMargin)) : 0;

  const conversionSensitivity = [0.5, 1, 1.5, 2, 3, 5].map((conversionRatePct) => {
    const c = clampPct(conversionRatePct) / 100;
    const clicks = cpc > 0 ? budget / cpc : 0;
    const orders = clicks * c;
    const success = orders * (1 - ret);
    const netRev = success * aov;
    const profit = netRev - success * (unitCost + fees) - budget;
    const netRoas = budget > 0 ? netRev / budget : 0;
    return {
      conversionRatePct,
      profit: roundMoney(profit),
      netRoas: roundMoney(netRoas),
    };
  });

  return {
    estimatedClicks: roundMoney(estimatedClicks),
    estimatedOrders: roundMoney(estimatedOrders),
    successfulOrders: roundMoney(successfulOrders),
    customerAcquisitionCost: roundMoney(customerAcquisitionCost),
    grossRoas: roundMoney(grossRoas),
    netRoasAfterReturns: roundMoney(netRoasAfterReturns),
    adCostPerSuccessfulOrder: roundMoney(adCostPerSuccessfulOrder),
    breakEvenRoas: roundMoney(breakEvenRoas),
    maxAffordableCac: roundMoney(maxAffordableCac),
    profitAfterAdvertising: roundMoney(profitAfterAdvertising),
    conversionSensitivity,
  };
}

/** Module 12 — Inventory & Restocking */
export function calculateInventoryPlan(input: InventoryPlannerInput): InventoryPlannerResult {
  const available = clampNonNeg(input.availableInventory) + clampNonNeg(input.recoverableReturnedInventory);
  const daily = clampNonNeg(input.averageDailySales);
  const daysRemaining = daily > 0 ? available / daily : available > 0 ? Infinity : 0;
  const reorderPoint = daily * (clampNonNeg(input.supplierLeadDays) + clampNonNeg(input.safetyStockDays));
  const targetStock = daily * clampNonNeg(input.targetCoverageDays);
  let recommended = Math.max(0, Math.ceil(targetStock - available));
  const moq = Math.max(1, Math.floor(clampNonNeg(input.minOrderQuantity)) || 1);
  if (recommended > 0 && recommended < moq) recommended = moq;

  const budget = clampNonNeg(input.availableBudget);
  const price = clampNonNeg(input.purchasePrice);
  const maxByBudget = price > 0 ? Math.floor(budget / price) : recommended;
  recommended = Math.min(recommended, maxByBudget);

  const carton = Math.max(1, Math.floor(clampNonNeg(input.cartonQuantity)) || 1);
  const requiredCartons = Math.ceil(recommended / carton);
  const purchaseQty = requiredCartons * carton;
  const investment = purchaseQty * price;

  let maxSellableBundles: number | null = null;
  if (input.bundleComponents && input.bundleComponents.length > 0) {
    maxSellableBundles = Math.min(
      ...input.bundleComponents.map((c) =>
        c.qtyPerBundle > 0 ? Math.floor(clampNonNeg(c.available) / c.qtyPerBundle) : 0
      )
    );
  }

  return {
    sellableUnits: available,
    daysOfInventoryRemaining: roundMoney(Number.isFinite(daysRemaining) ? daysRemaining : 0),
    reorderPoint: roundMoney(reorderPoint),
    recommendedPurchaseQuantity: purchaseQty,
    requiredCartons,
    totalPurchaseInvestment: roundMoney(investment),
    expectedStockOutDateOffsetDays: roundMoney(Number.isFinite(daysRemaining) ? daysRemaining : 0),
    remainingBudget: roundMoney(budget - investment),
    maxSellableBundles,
  };
}

/** Module 13 — Monthly P&L */
export function calculateProfitLoss(input: ProfitLossInput): ProfitLossResult {
  const netSales = clampNonNeg(input.grossSales) - clampNonNeg(input.refundsAndDiscounts);
  const cogs =
    clampNonNeg(input.openingInventory) +
    clampNonNeg(input.purchases) -
    clampNonNeg(input.closingInventory);
  const grossProfit = netSales - cogs;
  const opex =
    clampNonNeg(input.marketplaceFees) +
    clampNonNeg(input.shipping) +
    clampNonNeg(input.packaging) +
    clampNonNeg(input.returnExpenses) +
    clampNonNeg(input.advertising) +
    clampNonNeg(input.software) +
    clampNonNeg(input.salaries) +
    clampNonNeg(input.rent) +
    clampNonNeg(input.otherExpenses);
  const netOperatingProfit = grossProfit - opex;

  return {
    netSales: roundMoney(netSales),
    cogs: roundMoney(cogs),
    grossProfit: roundMoney(grossProfit),
    grossMarginPct: roundMoney(netSales > 0 ? (grossProfit / netSales) * 100 : 0),
    totalOperatingExpenses: roundMoney(opex),
    netOperatingProfit: roundMoney(netOperatingProfit),
    netMarginPct: roundMoney(netSales > 0 ? (netOperatingProfit / netSales) * 100 : 0),
    closingInventory: roundMoney(clampNonNeg(input.closingInventory)),
  };
}

/** @deprecated Prefer calculateSalesTarget — kept for older tests/callers. */
export function calculateEcommerceMetrics(inputs: {
  orderQuantity: number;
  sellingPrice: number;
  bundleCost: number;
  returnRatePct: number;
  returnCharge: number;
  packagingCost: number;
  damageRatePct: number;
  marketplaceCommissionPct: number;
  fixedMarketplaceFee: number;
  sellerShippingCost: number;
  advertisingCostPerOrder: number;
  additionalExpenses: number;
  gstRatePct: number;
  useItc: boolean;
}) {
  const result = calculateSalesTarget({
    mode: 'units',
    targetRevenue: 0,
    ordersDispatched: inputs.orderQuantity,
    sellingPrice: inputs.sellingPrice,
    items: [{ name: 'Bundle', unitCost: inputs.bundleCost, quantity: 1 }],
    returnRatePct: inputs.returnRatePct,
    returnCharge: inputs.returnCharge,
    packagingPerOrder: inputs.packagingCost,
    damageAmongReturnsPct: inputs.damageRatePct,
    marketplaceFeePct: inputs.marketplaceCommissionPct,
    fixedFeePerOrder: inputs.fixedMarketplaceFee,
    sellerShippingPerOrder: inputs.sellerShippingCost,
    totalAdvertising: clampNonNeg(inputs.advertisingCostPerOrder) * clampNonNeg(inputs.orderQuantity),
    additionalExpenses: inputs.additionalExpenses,
  });

  return {
    bundleCost: result.bundleCost,
    totalOrders: result.ordersDispatched,
    successfulOrders: result.successfulOrders,
    returnedOrders: result.returnedOrders,
    grossSalesRevenue: result.grossSalesRevenue,
    netSalesRevenue: result.netSalesRevenue,
    totalInventoryInvestment: result.inventoryInvestment,
    costOfSoldGoods: result.costOfSoldGoods,
    totalOperatingExpenses: result.totalOperatingExpenses,
    returnExpenses: result.returnCharges,
    damageLoss: result.damageLoss,
    recoverableInventoryValue: result.recoverableInventoryValue,
    netOperatingProfit: result.netOperatingProfit,
    profitMarginPct: result.profitMarginPct,
    roiPct: result.roiOnDispatchCapitalPct,
    profitPerSuccessfulSale: result.profitPerSuccessfulSale,
    netGstPayable: 0,
    returnBurnPerOrder:
      result.ordersDispatched > 0
        ? (result.returnCharges + result.damageLoss) / result.ordersDispatched
        : 0,
  };
}

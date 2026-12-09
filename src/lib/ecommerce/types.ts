export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  supplierName: string;
  wholesalePrice: number;
  /** Units included in the wholesale/bulk price (1 = unit price). */
  bulkQuantity: number;
  effectiveUnitCost: number;
  availableStock: number;
  minOrderQuantity: number;
  gstRate: number;
  notes?: string;
}

export interface BundleComponent {
  productId?: string;
  name: string;
  unitCost: number;
  quantity: number;
}

export interface Bundle {
  id: string;
  name: string;
  sku: string;
  items: BundleComponent[];
  sellingPrice: number;
  packagingCost: number;
  calculatedBundleCost?: number;
}

export type SalesTargetMode = 'revenue' | 'units';

export interface SalesTargetInput {
  mode: SalesTargetMode;
  targetRevenue: number;
  ordersDispatched: number;
  sellingPrice: number;
  items: BundleComponent[];
  returnRatePct: number;
  returnCharge: number;
  packagingPerOrder: number;
  damageAmongReturnsPct: number;
  marketplaceFeePct: number;
  fixedFeePerOrder: number;
  sellerShippingPerOrder: number;
  /** Total advertising spend for the plan (not per order). */
  totalAdvertising: number;
  additionalExpenses: number;
}

export interface SalesTargetResult {
  invalid: boolean;
  warning?: string;
  bundleCost: number;
  ordersDispatched: number;
  successfulOrders: number;
  returnedOrders: number;
  grossSalesRevenue: number;
  netSalesRevenue: number;
  inventoryInvestment: number;
  costOfSoldGoods: number;
  returnCharges: number;
  damageLoss: number;
  packaging: number;
  shipping: number;
  marketplaceFees: number;
  fixedFees: number;
  advertising: number;
  additionalExpenses: number;
  totalOperatingExpenses: number;
  initialDispatchCapital: number;
  netOperatingProfit: number;
  profitMarginPct: number;
  roiOnDispatchCapitalPct: number;
  profitPerSuccessfulSale: number;
  recoverableInventoryValue: number;
  inventoryLines: { name: string; pieces: number; cost: number }[];
}

export interface ReverseInvestmentInput {
  availableCapital: number;
  emergencyReservePct: number;
  bundleCost: number;
  sellingPrice: number;
  packagingPerOrder: number;
  shippingPerOrder: number;
  returnRatePct: number;
  returnCharge: number;
  marketplaceFeePct: number;
  fixedFeePerOrder: number;
  advertisingBudget: number;
  damageAmongReturnsPct: number;
}

export interface ReverseInvestmentResult {
  usableCapital: number;
  emergencyReserve: number;
  capitalPerBundleDispatch: number;
  maxBundles: number;
  successfulSales: number;
  returnedOrders: number;
  expectedRevenue: number;
  expectedOperatingProfit: number;
  remainingCash: number;
  expectedRoiPct: number;
  capitalAfterCycle: number;
}

export interface ProductPricingInput {
  purchaseCost: number;
  packagingPerOrder: number;
  shippingPerOrder: number;
  marketplaceCommissionPct: number;
  fixedMarketplaceFee: number;
  returnRatePct: number;
  returnCharge: number;
  damageAmongReturnsPct: number;
  advertisingPerOrder: number;
  targetProfitMarginPct: number;
}

export interface ProductPricingResult {
  breakEvenPrice: number;
  recommendedPrice: number;
  expectedProfitPerOrder: number;
  expectedMarginPct: number;
  totalExpensePerOrderAtRecommended: number;
  maxAffordablePurchasePrice: number;
  markupPctAtRecommended: number;
  marginTable: { targetMarginPct: number; price: number; profit: number }[];
}

export interface CapitalRotationInput {
  initialInvestment: number;
  productCost: number;
  sellingPrice: number;
  netProfitMarginPct: number;
  sellThroughRatePct: number;
  salesCycleDays: number;
  settlementDelayDays: number;
  profitReinvestmentPct: number;
  monthlyAdditionalInvestment: number;
  cashReservePct: number;
  projectionMonths: number;
}

export interface CapitalRotationCycle {
  cycle: number;
  startCapital: number;
  inventoryPurchased: number;
  revenue: number;
  profit: number;
  reinvestedProfit: number;
  withdrawnProfit: number;
  availableCash: number;
  pendingSettlements: number;
  remainingInventoryValue: number;
  cumulativeRevenue: number;
  cumulativeProfit: number;
}

export interface CapitalRotationResult {
  cycles: CapitalRotationCycle[];
  completedCycles: number;
  endingBusinessCapital: number;
  cumulativeRevenue: number;
  cumulativeProfit: number;
}

export interface ReturnImpactInput {
  dispatchedOrders: number;
  productCost: number;
  sellingPrice: number;
  packagingCost: number;
  customerReturnRatePct: number;
  rtoRatePct: number;
  customerReturnCharge: number;
  rtoCharge: number;
  damageRatePct: number;
  salvageValuePerDamagedUnit: number;
}

export interface ReturnImpactResult {
  invalid: boolean;
  warning?: string;
  successfulOrders: number;
  customerReturns: number;
  rtoOrders: number;
  lostSalesRevenue: number;
  returnLogisticsExpenses: number;
  damagedInventoryCost: number;
  recoverableInventoryValue: number;
  salvageValue: number;
  totalFinancialLoss: number;
  adjustedNetProfit: number;
  maxSustainableReturnRatePct: number;
  sensitivity: { returnRatePct: number; profit: number }[];
}

export interface WorkingCapitalInput {
  averageDailyOrders: number;
  averageSellingPrice: number;
  purchaseCostPerOrder: number;
  packagingPerOrder: number;
  shippingPerOrder: number;
  returnRatePct: number;
  marketplaceFeePct: number;
  settlementDelayDays: number;
  supplierCreditDays: number;
  replenishmentLeadDays: number;
  safetyStockDays: number;
  availableWorkingCapital: number;
  projectionDays: number;
}

export interface WorkingCapitalDay {
  day: number;
  cash: number;
  pendingSettlements: number;
  inventoryValue: number;
  canRestock: boolean;
}

export interface WorkingCapitalResult {
  dailyOperatingExpense: number;
  weeklyOperatingExpense: number;
  pendingSettlements: number;
  inventoryInvestment: number;
  minimumWorkingCapital: number;
  recommendedWorkingCapital: number;
  cashSurplusOrShortage: number;
  maxSustainableDailyOrders: number;
  firstShortageDay: number | null;
  cashFlow: WorkingCapitalDay[];
}

export interface MarketplaceConfig {
  id: string;
  name: string;
  sellingPrice: number;
  commissionPct: number;
  fixedFee: number;
  collectionFeePct: number;
  shippingCharge: number;
  returnCharge: number;
  returnRatePct: number;
  packaging: number;
  advertisingPerOrder: number;
  settlementDays: number;
  serviceTaxPct: number;
  productCost: number;
}

export interface MarketplaceComparisonRow {
  id: string;
  name: string;
  netRevenue: number;
  totalExpenses: number;
  profitPerOrder: number;
  marginPct: number;
  roiPct: number;
  breakEvenPrice: number;
  workingCapitalNeed: number;
}

export interface GstCalculatorInput {
  purchasePrice: number;
  purchaseIncludesGst: boolean;
  productGstRatePct: number;
  sellingPrice: number;
  sellingIncludesGst: boolean;
  marketplaceServiceFees: number;
  gstOnServiceFeesPct: number;
  otherEligibleExpenses: number;
  gstOnOtherExpensesPct: number;
  gstTcsPct: number;
  otherSettlementDeductions: number;
}

export interface GstCalculatorResult {
  purchaseTaxableValue: number;
  purchaseGst: number;
  salesTaxableValue: number;
  outputGst: number;
  eligibleItc: number;
  estimatedNetGstLiability: number;
  revenueExcludingGst: number;
  profitExcludingRecoverableGst: number;
  settlementAfterTcsAndDeductions: number;
}

export interface BreakEvenInput {
  productCost: number;
  sellingPrice: number;
  variableExpensesPerOrder: number;
  returnRatePct: number;
  returnCharge: number;
  monthlyFixedExpenses: number;
  targetMonthlyProfit: number;
}

export interface BreakEvenResult {
  contributionPerOrder: number;
  breakEvenOrders: number | null;
  breakEvenRevenue: number | null;
  dailyOrdersRequired: number | null;
  ordersForTargetProfit: number | null;
  unreachable: boolean;
  volumeTable: { orders: number; revenue: number; expenses: number; profit: number }[];
}

export interface AdvertisingInput {
  advertisingBudget: number;
  costPerClick: number;
  conversionRatePct: number;
  averageOrderValue: number;
  returnRatePct: number;
  productAndFulfillmentCost: number;
  marketplaceFeesPerOrder: number;
  targetProfitMarginPct: number;
}

export interface AdvertisingResult {
  estimatedClicks: number;
  estimatedOrders: number;
  successfulOrders: number;
  customerAcquisitionCost: number;
  grossRoas: number;
  netRoasAfterReturns: number;
  adCostPerSuccessfulOrder: number;
  breakEvenRoas: number;
  maxAffordableCac: number;
  profitAfterAdvertising: number;
  conversionSensitivity: { conversionRatePct: number; profit: number; netRoas: number }[];
}

export interface InventoryPlannerInput {
  availableInventory: number;
  averageDailySales: number;
  supplierLeadDays: number;
  safetyStockDays: number;
  purchasePrice: number;
  minOrderQuantity: number;
  cartonQuantity: number;
  availableBudget: number;
  recoverableReturnedInventory: number;
  targetCoverageDays: number;
  bundleComponents?: { name: string; available: number; qtyPerBundle: number }[];
}

export interface InventoryPlannerResult {
  sellableUnits: number;
  daysOfInventoryRemaining: number;
  reorderPoint: number;
  recommendedPurchaseQuantity: number;
  requiredCartons: number;
  totalPurchaseInvestment: number;
  expectedStockOutDateOffsetDays: number;
  remainingBudget: number;
  maxSellableBundles: number | null;
}

export interface ProfitLossInput {
  openingInventory: number;
  purchases: number;
  closingInventory: number;
  grossSales: number;
  refundsAndDiscounts: number;
  marketplaceFees: number;
  shipping: number;
  packaging: number;
  returnExpenses: number;
  advertising: number;
  software: number;
  salaries: number;
  rent: number;
  otherExpenses: number;
}

export interface ProfitLossResult {
  netSales: number;
  cogs: number;
  grossProfit: number;
  grossMarginPct: number;
  totalOperatingExpenses: number;
  netOperatingProfit: number;
  netMarginPct: number;
  closingInventory: number;
}

export interface SavedScenario {
  id: string;
  name: string;
  createdAt: string;
  moduleId: string;
  inputs: Record<string, unknown>;
  outputs: Record<string, unknown>;
}

export interface CalculatorModuleMeta {
  id: string;
  name: string;
  slug: string;
  href: string;
  description: string;
  category: 'Planning' | 'Pricing' | 'Cashflow' | 'Tax' | 'Growth' | 'Catalog';
  iconName: string;
  phase: number;
}

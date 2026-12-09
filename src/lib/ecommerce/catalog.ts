import { calculateBundleCost, calculateEffectiveUnitCost } from './engine';
import type { Bundle, Product } from './types';

export const DEFAULT_SAMPLE = {
  salesTarget: 100000,
  productA: { name: 'Product A', cost: 20, qty: 1 },
  productB: { name: 'Product B', cost: 20, qty: 1 },
  sellingPrice: 101,
  returnRatePct: 8.9,
  returnCharge: 140,
  packaging: 6,
  damageAmongReturnsPct: 1,
  sellerShipping: 0,
  marketplaceCommissionPct: 0,
  advertising: 0,
  targetProfitMarginPct: 25,
  settlementDelayDays: 15,
} as const;

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-a',
    name: 'Product A',
    sku: 'SKU-A',
    category: 'Sample',
    supplierName: 'Sample Supplier',
    wholesalePrice: 20,
    bulkQuantity: 1,
    effectiveUnitCost: calculateEffectiveUnitCost(20, 1),
    availableStock: 1000,
    minOrderQuantity: 10,
    gstRate: 5,
    notes: 'Default test scenario component A',
  },
  {
    id: 'prod-b',
    name: 'Product B',
    sku: 'SKU-B',
    category: 'Sample',
    supplierName: 'Sample Supplier',
    wholesalePrice: 20,
    bulkQuantity: 1,
    effectiveUnitCost: calculateEffectiveUnitCost(20, 1),
    availableStock: 1000,
    minOrderQuantity: 10,
    gstRate: 5,
    notes: 'Default test scenario component B',
  },
  {
    id: 'prod-kurti',
    name: 'Cotton Kurti',
    sku: 'KURTI-01',
    category: 'Apparel',
    supplierName: 'Surat Textile Hub',
    wholesalePrice: 120,
    bulkQuantity: 1,
    effectiveUnitCost: 120,
    availableStock: 500,
    minOrderQuantity: 10,
    gstRate: 5,
  },
];

export const INITIAL_BUNDLES: Bundle[] = [
  {
    id: 'bundle-default',
    name: 'Default Sample Bundle',
    sku: 'BUNDLE-DEFAULT',
    items: [
      { productId: 'prod-a', name: 'Product A', unitCost: 20, quantity: 1 },
      { productId: 'prod-b', name: 'Product B', unitCost: 20, quantity: 1 },
    ],
    sellingPrice: DEFAULT_SAMPLE.sellingPrice,
    packagingCost: DEFAULT_SAMPLE.packaging,
    calculatedBundleCost: calculateBundleCost([
      { unitCost: 20, quantity: 1 },
      { unitCost: 20, quantity: 1 },
    ]),
  },
];

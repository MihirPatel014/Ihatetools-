import type { CalculatorModuleMeta } from './types';

/** Hub registry for the E-commerce Business Calculator Toolkit. */
export const CALCULATOR_MODULES: CalculatorModuleMeta[] = [
  {
    id: 'sales-target',
    name: 'Sales Target & Bundle Profit',
    slug: 'ecommerce-profit-planner',
    href: '/tools/ecommerce-profit-planner',
    description:
      'Plan bundle inventory and operating profit from revenue or order targets, including returns and fees.',
    category: 'Planning',
    iconName: 'Package',
    phase: 2,
  },
  {
    id: 'product-pricing',
    name: 'Product Pricing Calculator',
    slug: 'product-pricing-calculator',
    href: '/tools/product-pricing-calculator',
    description:
      'Find break-even and recommended selling prices for target margins after returns and marketplace fees.',
    category: 'Pricing',
    iconName: 'Tags',
    phase: 2,
  },
  {
    id: 'reverse-investment',
    name: 'Reverse Investment Calculator',
    slug: 'reverse-investment-calculator',
    href: '/tools/reverse-investment-calculator',
    description:
      'Estimate how many bundles you can prepare and the expected profit from available capital.',
    category: 'Cashflow',
    iconName: 'Wallet',
    phase: 3,
  },
  {
    id: 'capital-rotation',
    name: 'Capital Rotation Calculator',
    slug: 'capital-rotation-calculator',
    href: '/tools/capital-rotation-calculator',
    description:
      'Project growth across repeated inventory cycles with settlement delays and reinvestment.',
    category: 'Growth',
    iconName: 'RefreshCw',
    phase: 3,
  },
  {
    id: 'working-capital',
    name: 'Working Capital & Settlement',
    slug: 'working-capital-calculator',
    href: '/tools/working-capital-calculator',
    description:
      'Estimate cash needed while waiting for marketplace settlements and when shortages appear.',
    category: 'Cashflow',
    iconName: 'Landmark',
    phase: 3,
  },
  {
    id: 'return-impact',
    name: 'Return & Damage Impact',
    slug: 'return-impact-calculator',
    href: '/tools/return-impact-calculator',
    description:
      'See how customer returns and RTO rates change profit, with sensitivity analysis.',
    category: 'Planning',
    iconName: 'Undo2',
    phase: 5,
  },
  {
    id: 'price-profit-gst',
    name: 'Price & Profit (GST)',
    slug: 'price-profit-calculator',
    href: '/tools/price-profit-calculator',
    description: 'Per-order profit after returns, RTO, GST slabs, and Input Tax Credit.',
    category: 'Tax',
    iconName: 'Calculator',
    phase: 2,
  },
];

export const MODULE_CATEGORIES = ['Planning', 'Pricing', 'Cashflow', 'Tax', 'Growth', 'Catalog'] as const;

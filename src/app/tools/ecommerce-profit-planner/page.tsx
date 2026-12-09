import { Metadata } from 'next';
import { EcommerceProfitPlannerTool } from '@/components/tools/EcommerceProfitPlannerTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_PATH = '/tools/ecommerce-profit-planner';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'E-Commerce Profit Planner — Bundle Inventory & ROI',
  description:
    'Free e-commerce profit planner for bundle sellers. Size inventory for revenue or order targets, model returns and fees, and see operating profit, dispatch capital, and ROI.',
  keywords: [
    'ecommerce profit planner',
    'bundle profit calculator',
    'inventory purchase calculator',
    'meesho profit planner',
    'operating profit calculator',
    'dispatch capital calculator',
    'return rate inventory',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Free E-Commerce Profit Planner | ihatetools',
    description:
      'Plan bundle inventory, returns, and operating profit before you buy stock. See dispatch capital and ROI instantly.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'E-Commerce Profit Planner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free E-Commerce Profit Planner | ihatetools',
    description:
      'Plan bundle inventory, returns, and operating profit before you buy stock. See dispatch capital and ROI instantly.',
  },
};

export default function EcommerceProfitPlannerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#app`,
        name: 'E-Commerce Profit Planner',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        browserRequirements: 'Requires JavaScript',
        url: PAGE_URL,
        description:
          'Plan e-commerce bundle inventory and operating profit from sales targets, return rates, packaging, shipping, marketplace fees, and advertising.',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        featureList: [
          'Revenue or order-based sales targets',
          'Multi-product bundle composition',
          'Return, damage, fee, and advertising modeling',
          'Inventory purchase requirements',
          'Operating profit, margin, and ROI summary',
        ],
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': PAGE_URL,
        name: 'E-Commerce Profit Planner',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        url: PAGE_URL,
        description:
          'Free browser-based planner for e-commerce sellers to size inventory and estimate operating profit after returns.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'HowTo',
        name: 'How to plan e-commerce profit before buying inventory',
        description:
          'Use the free E-Commerce Profit Planner to size bundle inventory and estimate operating profit from a sales target.',
        totalTime: 'PT5M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Set a sales target',
            text: 'Choose a net revenue goal or a fixed number of dispatched orders.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Build your bundle',
            text: 'Add each product in the combo with unit cost and quantity per bundle.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Add selling price and expenses',
            text: 'Enter selling price, return rate, damage, packaging, shipping, marketplace fees, and advertising.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Review inventory and profit',
            text: 'Check required purchase quantities, dispatch capital, operating profit, margin, and ROI.',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'E-Commerce Tools',
            item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'E-Commerce Profit Planner',
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <EcommerceProfitPlannerTool />
    </>
  );
}

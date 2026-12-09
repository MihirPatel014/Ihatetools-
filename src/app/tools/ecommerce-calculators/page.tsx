import { Metadata } from 'next';
import { EcommerceCalculatorsHub } from '@/components/ecommerce/EcommerceCalculatorsHub';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/ecommerce-calculators`;

export const metadata: Metadata = {
  title: 'E-Commerce Business Calculator Toolkit',
  description:
    'Free toolkit for Indian ecommerce sellers: bundle profit planning, pricing, reverse investment, capital rotation, working capital, and return impact calculators.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'E-Commerce Business Calculator Toolkit | ihatetools',
    description:
      'Plan inventory, price products, and project cashflow before buying stock. Browser-based, INR-ready calculators.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'E-Commerce Calculator Toolkit' }],
  },
};

export default function EcommerceCalculatorsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'E-Commerce Business Calculator Toolkit',
    url: PAGE_URL,
    description:
      'Collection of free ecommerce calculators for inventory planning, pricing, cashflow, and returns.',
    isPartOf: { '@type': 'WebSite', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <EcommerceCalculatorsHub />
    </>
  );
}

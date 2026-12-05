import { Metadata } from 'next';
import { PriceProfitCalculatorTool } from '@/components/tools/PriceProfitCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free E-Commerce Price & Profit Calculator | GST, Returns & RTO',
  description:
    'Calculate real e-commerce profit after returns, RTO, GST & ITC. Find your breakeven listing price and max sustainable return rate.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/price-profit-calculator`,
  },
  openGraph: {
    title: 'Free E-Commerce Price & Profit Calculator | ihatetools',
    description:
      'Calculate real profit after returns, RTO, GST & ITC, plus breakeven listing price and max return rate.',
    url: `${SITE_CONFIG.url}/tools/price-profit-calculator`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Price & Profit Calculator' }],
  },
};

export default function PriceProfitCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/price-profit-calculator`,
        name: 'E-Commerce Price & Profit Calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/price-profit-calculator`,
        description:
          'Calculate real e-commerce profit after returns, RTO penalties, GST, and Input Tax Credit.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'E-Commerce Tools', item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools` },
          { '@type': 'ListItem', position: 4, name: 'Price & Profit Calculator', item: `${SITE_CONFIG.url}/tools/price-profit-calculator` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PriceProfitCalculatorTool />
    </>
  );
}

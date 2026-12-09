import { Metadata } from 'next';
import { ProductPricingCalculatorTool } from '@/components/tools/ProductPricingCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/product-pricing-calculator`;

export const metadata: Metadata = {
  title: 'Product Pricing Calculator — Break-even & Margin',
  description:
    'Find break-even and recommended ecommerce selling prices after returns, packaging, shipping, and marketplace fees. Compare target margins from 10% to 40%.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Free Product Pricing Calculator | ihatetools',
    description: 'Break-even and target-margin pricing for Indian marketplace sellers.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Product Pricing Calculator' }],
  },
};

export default function ProductPricingCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Product Pricing Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    url: PAGE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPricingCalculatorTool />
    </>
  );
}

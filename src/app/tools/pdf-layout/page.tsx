import { Metadata } from 'next';
import { PdfLayoutTool } from '@/components/tools/PdfLayoutTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF Label Layout | Combine 2, 4, 6 or 8 Labels on A4',
  description:
    'Save ink and paper by combining 2, 4, 6, or 8 shipping labels onto a single A4 or Letter page with clean margins and cut guides.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/pdf-layout`,
  },
  openGraph: {
    title: 'Free PDF Label Layout | ihatetools',
    description:
      'Combine multiple shipping labels onto one A4 or Letter page in 2x1, 2x2, 2x3, or 2x4 layouts.',
    url: `${SITE_CONFIG.url}/tools/pdf-layout`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'PDF Label Layout' }],
  },
};

export default function PdfLayoutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/pdf-layout`,
        name: 'PDF Label Layout',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/pdf-layout`,
        description:
          'Combine 2, 4, 6, or 8 shipping labels onto a single A4 or Letter sheet directly in your browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'E-Commerce Tools', item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools` },
          { '@type': 'ListItem', position: 4, name: 'PDF Layout', item: `${SITE_CONFIG.url}/tools/pdf-layout` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PdfLayoutTool />
    </>
  );
}

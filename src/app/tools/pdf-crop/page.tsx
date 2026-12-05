import { Metadata } from 'next';
import { PdfCropTool } from '@/components/tools/PdfCropTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF Crop Tool | Batch Crop Shipping Label PDFs Online',
  description:
    'Draw a rectangle on a multi-page PDF and batch crop all pages in your browser. Ideal for trimming shipping labels for thermal printing.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/pdf-crop`,
  },
  openGraph: {
    title: 'Free PDF Crop Tool | ihatetools',
    description:
      'Draw a box on any multi-page PDF to batch crop all pages at once in your browser.',
    url: `${SITE_CONFIG.url}/tools/pdf-crop`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'PDF Crop Tool' }],
  },
};

export default function PdfCropPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/pdf-crop`,
        name: 'Free PDF Crop Tool',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/pdf-crop`,
        description:
          'Batch crop multi-page PDF shipping labels by drawing a rectangle directly in the browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'E-Commerce Tools', item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools` },
          { '@type': 'ListItem', position: 4, name: 'PDF Crop', item: `${SITE_CONFIG.url}/tools/pdf-crop` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PdfCropTool />
    </>
  );
}

import { Metadata } from 'next';
import { LabelCropSortTool } from '@/components/tools/LabelCropSortTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Meesho Label Crop & Sort | Crop Tax Invoice & Sort by SKU',
  description:
    'Crop tax invoices from Meesho Sub Order Labels PDFs, sort by SKU or courier, merge shops, and print bold SKU, size & qty.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/label-crop-sort`,
  },
  openGraph: {
    title: 'Meesho Label Crop & Sort | ihatetools',
    description:
      'Crop tax invoices, sort by SKU or courier, and merge Meesho shipping label PDFs in your browser.',
    url: `${SITE_CONFIG.url}/tools/label-crop-sort`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Label Crop & Sort' }],
  },
};

export default function LabelCropSortPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/label-crop-sort`,
        name: 'Meesho Label Crop & Sort',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/label-crop-sort`,
        description:
          'Crop tax invoices from Meesho shipping label PDFs, sort by SKU or courier, and format for thermal printers.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'E-Commerce Tools', item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools` },
          { '@type': 'ListItem', position: 4, name: 'Label Crop & Sort', item: `${SITE_CONFIG.url}/tools/label-crop-sort` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LabelCropSortTool />
    </>
  );
}

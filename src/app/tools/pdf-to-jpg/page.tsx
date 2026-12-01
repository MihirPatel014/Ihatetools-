import { Metadata } from 'next';
import { PdfToJpgTool } from '@/components/tools/PdfToJpgTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF to JPG Converter | PDF to PNG Online | ihatetools',
  description:
    'Convert PDF pages to high-resolution JPG or PNG images online for free. Adjust quality and DPI, works entirely in your browser.',
  keywords: [
    'pdf to jpg',
    'pdf to png',
    'convert pdf to image',
    'free pdf to jpg converter',
    'rasterize pdf online',
    'pdf image extractor',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/pdf-to-jpg`,
  },
  openGraph: {
    title: 'Free PDF to JPG Converter | PDF to PNG Online | ihatetools',
    description:
      'Convert PDF pages to high-resolution JPG or PNG images online for free. Adjust quality and DPI, works entirely in your browser.',
    url: `${SITE_CONFIG.url}/tools/pdf-to-jpg`,
    type: 'website',
  },
};

export default function PdfToJpgPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/pdf-to-jpg`,
        name: 'Free PDF to JPG Converter Online',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/pdf-to-jpg`,
        description:
          'Free online tool to render and convert PDF pages into high-resolution JPG or PNG image formats.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'PDF Tools', item: `${SITE_CONFIG.url}/tools?category=pdf-tools` },
          { '@type': 'ListItem', position: 4, name: 'PDF to JPG', item: `${SITE_CONFIG.url}/tools/pdf-to-jpg` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PdfToJpgTool />
    </>
  );
}


import { Metadata } from 'next';
import { SplitPdfTool } from '@/components/tools/SplitPdfTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF Splitter | Extract PDF Pages Online | ihatetools',
  description:
    'Split PDF files by page range or extract individual pages online for free. No software needed, works entirely in your browser.',
  keywords: [
    'split pdf',
    'extract pdf pages',
    'cut pdf online',
    'separate pdf pages',
    'free pdf splitter',
    'split pdf without upload',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/split-pdf`,
  },
  openGraph: {
    title: 'Free PDF Splitter | Extract PDF Pages Online | ihatetools',
    description:
      'Split PDF files by page range or extract individual pages online for free. No software needed, works entirely in your browser.',
    url: `${SITE_CONFIG.url}/tools/split-pdf`,
    type: 'website',
  },
};

export default function SplitPdfPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/split-pdf`,
        name: 'Free PDF Splitter Online',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/split-pdf`,
        description:
          'Free online tool to extract specific page ranges or split PDF documents directly in the web browser.',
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
          { '@type': 'ListItem', position: 4, name: 'Split PDF', item: `${SITE_CONFIG.url}/tools/split-pdf` },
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
      <SplitPdfTool />
    </>
  );
}


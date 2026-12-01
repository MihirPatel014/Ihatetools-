import { Metadata } from 'next';
import { MergePdfTool } from '@/components/tools/MergePdfTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF Merger | Combine PDF Files Online | ihatetools',
  description:
    'Merge multiple PDF files into one document online for free. Drag, drop, reorder, and combine PDFs instantly in your browser.',
  keywords: [
    'merge pdf',
    'combine pdf files',
    'join pdfs online',
    'free pdf merger',
    'combine pdf without upload',
    'merge pdf documents free',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/merge-pdf`,
  },
  openGraph: {
    title: 'Free PDF Merger | Combine PDF Files Online | ihatetools',
    description:
      'Merge multiple PDF files into one document online for free. Drag, drop, reorder, and combine PDFs instantly in your browser.',
    url: `${SITE_CONFIG.url}/tools/merge-pdf`,
    type: 'website',
  },
};

export default function MergePdfPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/merge-pdf`,
        name: 'Free PDF Merger Online',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/merge-pdf`,
        description:
          'Free online tool to combine multiple PDF documents into a single file directly in the browser.',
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
          { '@type': 'ListItem', position: 4, name: 'Merge PDF', item: `${SITE_CONFIG.url}/tools/merge-pdf` },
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
      <MergePdfTool />
    </>
  );
}


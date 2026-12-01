import { Metadata } from 'next';
import { CompressPdfTool } from '@/components/tools/CompressPdfTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free PDF Compressor | Reduce PDF File Size Online | ihatetools',
  description:
    'Compress PDF files online for free. Reduce PDF size while maintaining maximum quality, directly in your browser. No upload to servers needed.',
  keywords: [
    'compress pdf',
    'reduce pdf size',
    'shrink pdf online',
    'pdf optimizer free',
    'client side pdf compression',
    'compress pdf without upload',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/compress-pdf`,
  },
  openGraph: {
    title: 'Free PDF Compressor | Reduce PDF File Size Online | ihatetools',
    description:
      'Compress PDF files online for free. Reduce PDF size while maintaining maximum quality, directly in your browser. No upload to servers needed.',
    url: `${SITE_CONFIG.url}/tools/compress-pdf`,
    type: 'website',
  },
};

export default function CompressPdfPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/compress-pdf`,
        name: 'Free PDF Compressor Online',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/compress-pdf`,
        description:
          'Free online tool to reduce PDF document file sizes directly in the browser with zero server uploads.',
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
          { '@type': 'ListItem', position: 4, name: 'Compress PDF', item: `${SITE_CONFIG.url}/tools/compress-pdf` },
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
      <CompressPdfTool />
    </>
  );
}


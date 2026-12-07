import { Metadata } from 'next';
import { UnixTimestampTool } from '@/components/tools/UnixTimestampTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Unix Timestamp Converter | Epoch to Date Online',
  description:
    'Convert Unix epoch timestamps (seconds or milliseconds) to UTC, ISO 8601, and local dates and back with a live epoch clock.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/unix-timestamp-converter` },
  openGraph: {
    title: 'Free Unix Timestamp Converter | ihatetools',
    description: 'Convert Unix epoch timestamps to readable UTC/local dates and back.',
    url: `${SITE_CONFIG.url}/tools/unix-timestamp-converter`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Unix Timestamp Converter' }],
  },
};

export default function UnixTimestampPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/unix-timestamp-converter`,
        name: 'Unix Timestamp Converter',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/unix-timestamp-converter`,
        description: 'Convert Unix epoch timestamps to human-readable dates and back.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'Unix Timestamp Converter', item: `${SITE_CONFIG.url}/tools/unix-timestamp-converter` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <UnixTimestampTool />
    </>
  );
}

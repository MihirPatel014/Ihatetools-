import { Metadata } from 'next';
import { UuidGeneratorTool } from '@/components/tools/UuidGeneratorTool';

export const metadata: Metadata = {
  title: 'Free Online UUID / GUID Bulk Generator (v4 & v7) | ihatetools',
  description:
    'Generate cryptographically random UUID v4 and time-sortable UUID v7 in bulk online. Customize uppercase, braces, and hyphens. 100% browser-native execution using Web Crypto API.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/uuid-generator',
  },
};

export default function UuidGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/uuid-generator',
        name: 'UUID / GUID Bulk Generator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/uuid-generator',
        description: 'Generate batch v4 and v7 UUIDs and GUIDs instantly.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ihatetools.online' },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.ihatetools.online/tools' },
          { '@type': 'ListItem', position: 3, name: 'UUID Generator', item: 'https://www.ihatetools.online/tools/uuid-generator' },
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
      <UuidGeneratorTool />
    </>
  );
}

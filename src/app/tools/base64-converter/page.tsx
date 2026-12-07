import { Metadata } from 'next';
import { Base64Tool } from '@/components/tools/Base64Tool';

export const metadata: Metadata = {
  title: 'Free Online Base64 Encoder / Decoder | ihatetools',
  description:
    'Fast, secure, and free online Base64 encoder and decoder. Convert text, UTF-8 strings, and files to and from Base64 with URL-safe RFC 4648 support. 100% browser execution.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/base64-converter',
  },
};

export default function Base64Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/base64-converter',
        name: 'Base64 Encoder / Decoder',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/base64-converter',
        description: 'Encode and decode plain text and files to Base64 in real-time with URL-safe formatting.',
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
          { '@type': 'ListItem', position: 3, name: 'Base64 Encoder / Decoder', item: 'https://www.ihatetools.online/tools/base64-converter' },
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
      <Base64Tool />
    </>
  );
}

import { Metadata } from 'next';
import { UrlEncoderDecoderTool } from '@/components/tools/UrlEncoderDecoderTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free URL Encoder & Decoder | Query String Parser',
  description:
    'Encode and decode URLs, URI components, and query strings instantly in your browser with automatic parameter breakdown.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/url-encoder-decoder` },
  openGraph: {
    title: 'Free URL Encoder & Decoder | ihatetools',
    description:
      'Encode and decode URLs and URI components with automatic query parameter inspection.',
    url: `${SITE_CONFIG.url}/tools/url-encoder-decoder`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'URL Encoder & Decoder' }],
  },
};

export default function UrlEncoderDecoderPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/url-encoder-decoder`,
        name: 'URL Encoder & Decoder',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/url-encoder-decoder`,
        description: 'Encode, decode, and inspect URLs and query parameters in your browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'URL Encoder & Decoder', item: `${SITE_CONFIG.url}/tools/url-encoder-decoder` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <UrlEncoderDecoderTool />
    </>
  );
}

import { Metadata } from 'next';
import { SchemaGeneratorTool } from '@/components/tools/SchemaGeneratorTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Schema JSON-LD Generator | Structured Data Builder | ihatetools',
  description:
    'Generate Google-compliant JSON-LD structured data for FAQ, Article, Organization, and SoftwareApplication schemas. Boost rich search results instantly.',
  keywords: [
    'schema generator',
    'json-ld generator',
    'structured data builder',
    'faq schema generator',
    'article schema generator',
    'google rich snippets',
    'seo schema markup',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/schema-generator`,
  },
  openGraph: {
    title: 'Free Schema JSON-LD Generator | Structured Data Builder | ihatetools',
    description:
      'Generate Google-compliant JSON-LD structured data for FAQ, Article, Organization, and SoftwareApplication schemas. Boost rich search results instantly.',
    url: `${SITE_CONFIG.url}/tools/schema-generator`,
    type: 'website',
  },
};

export default function SchemaGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/schema-generator`,
        name: 'Schema JSON-LD Builder Online',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/schema-generator`,
        description:
          'Free online tool to generate Google-compliant JSON-LD structured data schemas directly in your web browser.',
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
          { '@type': 'ListItem', position: 3, name: 'SEO & Web Tools', item: `${SITE_CONFIG.url}/tools?category=seo-tools` },
          { '@type': 'ListItem', position: 4, name: 'Schema JSON-LD Builder', item: `${SITE_CONFIG.url}/tools/schema-generator` },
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
      <SchemaGeneratorTool />
    </>
  );
}


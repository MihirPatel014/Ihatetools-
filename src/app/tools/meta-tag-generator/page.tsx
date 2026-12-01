import { Metadata } from 'next';
import { MetaTagGeneratorTool } from '@/components/tools/MetaTagGeneratorTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Meta Tag Generator | SEO, OpenGraph & Twitter Card Tags | ihatetools',
  description:
    'Generate complete HTML meta tags for SEO, Open Graph, and Twitter Cards instantly. Preview your Google search snippet and copy ready-to-paste tags.',
  keywords: [
    'meta tag generator',
    'seo meta tags',
    'opengraph generator',
    'twitter card generator',
    'google serp preview',
    'html meta tags',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/meta-tag-generator`,
  },
  openGraph: {
    title: 'Free Meta Tag Generator | SEO, OpenGraph & Twitter Card Tags | ihatetools',
    description:
      'Generate complete HTML meta tags for SEO, Open Graph, and Twitter Cards instantly. Preview your Google search snippet and copy ready-to-paste tags.',
    url: `${SITE_CONFIG.url}/tools/meta-tag-generator`,
    type: 'website',
  },
};

export default function MetaTagGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/meta-tag-generator`,
        name: 'Meta Tag Generator Online',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/meta-tag-generator`,
        description:
          'Free online tool to generate comprehensive SEO meta tags, Facebook Open Graph, and Twitter Cards directly in the browser.',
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
          { '@type': 'ListItem', position: 4, name: 'Meta Tag Generator', item: `${SITE_CONFIG.url}/tools/meta-tag-generator` },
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
      <MetaTagGeneratorTool />
    </>
  );
}


import { Metadata } from 'next';
import { CaseConverterTool } from '@/components/tools/CaseConverterTool';

export const metadata: Metadata = {
  title: 'Free Online Case Converter & Text Formatter',
  description:
    'Convert text between camelCase, snake_case, kebab-case, Title Case, UPPERCASE, and lowercase instantly in your browser with zero uploads.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/case-converter',
  },
};

export default function CaseConverterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/case-converter',
        name: 'Case Converter & Text Transformer',
        applicationCategory: 'TextEditor',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/case-converter',
        description: 'Transform text case to camelCase, snake_case, uppercase and Title Case.',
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
          { '@type': 'ListItem', position: 3, name: 'Case Converter', item: 'https://www.ihatetools.online/tools/case-converter' },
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
      <CaseConverterTool />
    </>
  );
}

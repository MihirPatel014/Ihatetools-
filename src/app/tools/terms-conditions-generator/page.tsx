import { Metadata } from 'next';
import { TermsConditionsTool } from '@/components/tools/TermsConditionsTool';

export const metadata: Metadata = {
  title: 'Free Terms and Conditions Generator | Terms of Service Maker',
  description:
    'Generate free, legally binding terms and conditions, terms of service, and user agreements for websites, mobile apps, and SaaS businesses. Customizable clauses and jurisdiction.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/terms-conditions-generator',
  },
};

export default function TermsConditionsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/terms-conditions-generator',
        name: 'Terms and Conditions Generator Online',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/terms-conditions-generator',
        description: 'Generate legally binding terms of service and user agreements for websites and applications.',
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
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: 'https://www.ihatetools.online/tools' },
          { '@type': 'ListItem', position: 3, name: 'Utilities', item: 'https://www.ihatetools.online/tools?category=utilities' },
          { '@type': 'ListItem', position: 4, name: 'Terms & Conditions Generator', item: 'https://www.ihatetools.online/tools/terms-conditions-generator' },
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
      <TermsConditionsTool />
    </>
  );
}

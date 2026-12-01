import { Metadata } from 'next';
import { PrivacyPolicyTool } from '@/components/tools/PrivacyPolicyTool';

export const metadata: Metadata = {
  title: 'Free Privacy Policy Generator | GDPR & CCPA Compliant Policy Maker',
  description:
    'Generate a free, legally compliant privacy policy for websites, mobile applications, SaaS, and ecommerce stores with GDPR, CCPA, cookies, and Google Analytics disclosures.',
  keywords: [
    'privacy policy generator',
    'free privacy policy maker',
    'gdpr privacy policy',
    'ccpa compliant policy',
    'website privacy policy template',
    'generate privacy policy online',
  ],
  alternates: {
    canonical: 'https://ihatetools.online/tools/privacy-policy-generator',
  },
};

export default function PrivacyPolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://ihatetools.online/tools/privacy-policy-generator',
        name: 'Privacy Policy Generator Online',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://ihatetools.online/tools/privacy-policy-generator',
        description: 'Generate customized GDPR and CCPA compliant privacy policies for websites and apps.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ihatetools.online' },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: 'https://ihatetools.online/tools' },
          { '@type': 'ListItem', position: 3, name: 'Utilities', item: 'https://ihatetools.online/tools?category=utilities' },
          { '@type': 'ListItem', position: 4, name: 'Privacy Policy Generator', item: 'https://ihatetools.online/tools/privacy-policy-generator' },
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
      <PrivacyPolicyTool />
    </>
  );
}

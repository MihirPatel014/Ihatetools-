import { Metadata } from 'next';
import { ContactFormGeneratorTool } from '@/components/tools/ContactFormGeneratorTool';

export const metadata: Metadata = {
  title: 'Free HTML Contact Form Generator Online',
  description:
    'Build responsive HTML contact forms with Tailwind CSS, validation, and instant code export. Customize fields and copy clean markup in seconds.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/contact-form-generator',
  },
};

export default function ContactFormGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/contact-form-generator',
        name: 'Contact Form Generator Online',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/contact-form-generator',
        description: 'Build custom responsive HTML contact forms with custom validation and styling.',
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
          { '@type': 'ListItem', position: 4, name: 'Contact Form Generator', item: 'https://www.ihatetools.online/tools/contact-form-generator' },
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
      <ContactFormGeneratorTool />
    </>
  );
}

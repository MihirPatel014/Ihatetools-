import { Metadata } from 'next';
import { WhatsAppWidgetTool } from '@/components/tools/WhatsAppWidgetTool';

export const metadata: Metadata = {
  title: 'Free WhatsApp Chat Widget Generator Online',
  description:
    'Create a floating WhatsApp chat button widget for any website with custom colors, greeting message, and one-line HTML embed code.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/whatsapp-widget-generator',
  },
};

export default function WhatsAppWidgetPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/whatsapp-widget-generator',
        name: 'WhatsApp Floating Widget Generator',
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/whatsapp-widget-generator',
        description: 'Generate lightweight floating WhatsApp chat buttons for websites with custom branding.',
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
          { '@type': 'ListItem', position: 4, name: 'WhatsApp Widget', item: 'https://www.ihatetools.online/tools/whatsapp-widget-generator' },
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
      <WhatsAppWidgetTool />
    </>
  );
}

import { Metadata } from 'next';
import { WhatsAppLinkGeneratorTool } from '@/components/tools/WhatsAppLinkGeneratorTool';
import { SITE_CONFIG } from '@/data/tools';

const TITLE       = 'Free WhatsApp Link Generator | Create Click-to-Chat Links | ihatetools';
const DESCRIPTION =
  'Generate direct WhatsApp click-to-chat links instantly. Enter phone number + pre-filled message, get a shareable wa.me link for websites, emails, and social media.';
const CANONICAL   = `${SITE_CONFIG.url}/tools/whatsapp-link-generator`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: 'website',
  },
};

export default function WhatsAppLinkGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': CANONICAL,
        url: CANONICAL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { '@id': SITE_CONFIG.url },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'WhatsApp Link Generator',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: DESCRIPTION,
        url: CANONICAL,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Does the recipient need to be in my contacts to use a wa.me link?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "No. Anyone who clicks the link can start a conversation with the number — even if neither party has saved the other as a contact.",
            },
          },
          {
            '@type': 'Question',
            name: 'What is the maximum message length for a WhatsApp pre-filled message?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'WhatsApp itself does not enforce a strict character limit on the link\'s text parameter, but very long URLs can be truncated by some platforms. We recommend staying under 1,000 characters.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to include the "+" in the phone number?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No — this tool automatically strips all non-digit characters and prepends the correct country dial code. Just type the local number in the input field.',
            },
          },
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
      <WhatsAppLinkGeneratorTool />
    </>
  );
}

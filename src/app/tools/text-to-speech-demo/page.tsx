import { Metadata } from 'next';
import { TextToSpeechTool } from '@/components/tools/TextToSpeechTool';

export const metadata: Metadata = {
  title: 'Free Online Text to Speech Voice Reader',
  description:
    'Convert written text into natural-sounding speech with adjustable voice, pitch, and speed directly in your browser with zero signups.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/text-to-speech-demo',
  },
};

export default function TextToSpeechPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/text-to-speech-demo',
        name: 'Text to Speech Voice Demo Online',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/text-to-speech-demo',
        description: 'Convert text to natural-sounding human speech in real-time.',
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
          { '@type': 'ListItem', position: 4, name: 'Text to Speech', item: 'https://www.ihatetools.online/tools/text-to-speech-demo' },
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
      <TextToSpeechTool />
    </>
  );
}

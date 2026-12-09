import { Metadata } from 'next';
import { WordCounterTool } from '@/components/tools/WordCounterTool';

export const metadata: Metadata = {
  title: 'Free Online Word & Character Counter Tool',
  description:
    'Count words, characters, sentences, paragraphs, reading time, and keyword density in real time inside your browser with zero uploads.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/word-counter',
  },
};

export default function WordCounterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/word-counter',
        name: 'Word & Character Counter',
        applicationCategory: 'TextEditor',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/word-counter',
        description: 'Real-time word, character, and sentence counter with reading time estimation.',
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
          { '@type': 'ListItem', position: 3, name: 'Word Counter', item: 'https://www.ihatetools.online/tools/word-counter' },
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
      <WordCounterTool />
    </>
  );
}

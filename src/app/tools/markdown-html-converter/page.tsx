import { Metadata } from 'next';
import { MarkdownHtmlConverterTool } from '@/components/tools/MarkdownHtmlConverterTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Markdown to HTML & HTML Converter',
  description:
    'Convert Markdown into clean semantic HTML or convert HTML markup back into readable Markdown locally in your browser with instant copy.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/markdown-html-converter` },
  openGraph: {
    title: 'Free Markdown & HTML Converter | ihatetools',
    description: 'Bidirectional Markdown to HTML and HTML to Markdown converter.',
    url: `${SITE_CONFIG.url}/tools/markdown-html-converter`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Markdown & HTML Converter' }],
  },
};

export default function MarkdownHtmlConverterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/markdown-html-converter`,
        name: 'Markdown & HTML Converter',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/markdown-html-converter`,
        description: 'Convert Markdown to HTML and HTML to Markdown directly in the browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'Markdown & HTML Converter', item: `${SITE_CONFIG.url}/tools/markdown-html-converter` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarkdownHtmlConverterTool />
    </>
  );
}

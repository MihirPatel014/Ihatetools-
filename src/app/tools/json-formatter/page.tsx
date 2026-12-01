import { Metadata } from 'next';
import { JsonFormatterTool } from '@/components/tools/JsonFormatterTool';
import { ToolEducationalContent } from '@/components/tools/ToolEducationalContent';
import { JSON_FORMATTER_CONTENT } from '@/data/tool-content/json-formatter';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Online JSON Formatter & Validator | Beautify, Minify & Fix JSON',
  description:
    'Best free online JSON Formatter, Validator & Beautifier. Inspect syntax errors, auto-repair trailing commas & single quotes, minify JSON, and explore interactive tree view 100% client-side.',
  keywords: [
    'json formatter',
    'json validator',
    'json beautifier',
    'json prettify',
    'minify json',
    'fix json errors',
    'json tree view',
    'json editor online',
    'free developer tools',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/json-formatter`,
  },
  openGraph: {
    title: 'Free Online JSON Formatter & Validator | ihatetools',
    description:
      'Beautify, validate, minify, and automatically repair JSON payloads with zero latency and complete client privacy.',
    url: `${SITE_CONFIG.url}/tools/json-formatter`,
    siteName: SITE_CONFIG.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online JSON Formatter & Validator | ihatetools',
    description:
      'Format, validate, beautify, and repair JSON online. 100% client-side privacy.',
  },
};

export default function JsonFormatterPage() {
  const content = JSON_FORMATTER_CONTENT;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/json-formatter`,
        name: 'JSON Formatter & Validator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/json-formatter`,
        description: content.intro.shortDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        featureList: content.intro.keyHighlights,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: `${SITE_CONFIG.url}/tools`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Developer Tools',
            item: `${SITE_CONFIG.url}/tools?category=developer-tools`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'JSON Formatter & Validator',
            item: `${SITE_CONFIG.url}/tools/json-formatter`,
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Format and Validate JSON Online',
        description: content.howToUse.summary,
        step: content.howToUse.steps.map((s) => ({
          '@type': 'HowToStep',
          name: s.title,
          text: s.instruction,
          position: s.stepNumber,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div>
        <JsonFormatterTool />
        <div className="bg-[#F8FAFC] pb-20 px-4 sm:px-6 lg:px-8">
          <ToolEducationalContent content={content} />
        </div>
      </div>
    </>
  );
}

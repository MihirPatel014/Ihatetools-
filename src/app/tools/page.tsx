import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ToolsExplorer } from '@/components/tools/ToolsExplorer';
import { SITE_CONFIG, TOOLS } from '@/data/tools';

export const metadata: Metadata = {
  title: `Free Online Tools & Developer Utilities — ${SITE_CONFIG.name}`,
  description:
    'Browse 100+ free online developer tools, PDF converters, text formatters, and automation utilities. 100% private, client-side, no signup required.',
  keywords: [
    'free online tools',
    'developer tools',
    'json formatter',
    'online utilities',
    'pdf tools',
    'base64 encoder',
    'jwt debugger',
    'seo tools',
    'whatsapp tools',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools`,
  },
  openGraph: {
    title: `Free Online Tools & Developer Utilities — ${SITE_CONFIG.name}`,
    description:
      'Fast, private, and free browser-based utilities. Zero signup, 100% client-side security.',
    url: `${SITE_CONFIG.url}/tools`,
    siteName: SITE_CONFIG.name,
    type: 'website',
  },
};

export default function ToolsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_CONFIG.url}/tools`,
        name: 'Free Online Tools & Developer Utilities',
        description:
          'Comprehensive collection of free online developer and automation tools including JSON formatters, base64 converters, and PDF tools.',
        url: `${SITE_CONFIG.url}/tools`,
        numberOfItems: TOOLS.length,
        isPartOf: {
          '@type': 'WebSite',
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
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `Are all tools on ${SITE_CONFIG.name} 100% free?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes, every tool is 100% free with unlimited usage, no paywalls, and no subscriptions.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Is my data secure when using online utilities?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All formatting, validation, and conversion runs 100% client-side in your browser. No data is ever sent to remote servers.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to install software or sign up?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No installation or registration is needed. Use every tool instantly in any modern browser.',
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
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F8FAFC] pt-32 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm text-gray-500">Loading tools...</p>
            </div>
          </div>
        }
      >
        <ToolsExplorer />
      </Suspense>
    </>
  );
}

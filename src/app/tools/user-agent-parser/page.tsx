import { Metadata } from 'next';
import { UserAgentParserTool } from '@/components/tools/UserAgentParserTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free User Agent Parser | Detect Browser, OS & Device',
  description:
    'Parse any HTTP User-Agent string into browser name, version, rendering engine, operating system, and device type online.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/user-agent-parser` },
  openGraph: {
    title: 'Free User Agent Parser | ihatetools',
    description: 'Inspect browser, OS, engine, and device details from any User-Agent string.',
    url: `${SITE_CONFIG.url}/tools/user-agent-parser`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'User Agent Parser' }],
  },
};

export default function UserAgentParserPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/user-agent-parser`,
        name: 'User Agent Parser',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/user-agent-parser`,
        description: 'Parse HTTP User-Agent strings into browser, OS, and device details.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'User Agent Parser', item: `${SITE_CONFIG.url}/tools/user-agent-parser` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <UserAgentParserTool />
    </>
  );
}

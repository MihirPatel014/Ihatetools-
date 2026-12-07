import { Metadata } from 'next';
import { NginxConfigGeneratorTool } from '@/components/tools/NginxConfigGeneratorTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Nginx Config Generator | Server Block & SSL Builder',
  description:
    'Generate production-ready Nginx server blocks for reverse proxies or static SPAs with HTTPS redirect, Gzip, and security headers.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/nginx-config-generator` },
  openGraph: {
    title: 'Free Nginx Config Generator | ihatetools',
    description: 'Generate Nginx server blocks with SSL redirect, Gzip, and security headers.',
    url: `${SITE_CONFIG.url}/tools/nginx-config-generator`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nginx Config Generator' }],
  },
};

export default function NginxConfigGeneratorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/nginx-config-generator`,
        name: 'Nginx Config Generator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/nginx-config-generator`,
        description: 'Generate production-ready Nginx server blocks directly in the browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'Nginx Config Generator', item: `${SITE_CONFIG.url}/tools/nginx-config-generator` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NginxConfigGeneratorTool />
    </>
  );
}

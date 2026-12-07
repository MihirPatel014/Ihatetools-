import { Metadata } from 'next';
import { CronExpressionTool } from '@/components/tools/CronExpressionTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free Cron Expression Generator & Tester | Crontab Builder',
  description:
    'Build, test, and understand 5-field cron schedule expressions with presets, plain-English explanations, and next run previews.',
  alternates: { canonical: `${SITE_CONFIG.url}/tools/cron-expression-generator` },
  openGraph: {
    title: 'Free Cron Expression Generator & Tester | ihatetools',
    description: 'Build and preview 5-field cron schedule expressions in your browser.',
    url: `${SITE_CONFIG.url}/tools/cron-expression-generator`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Cron Expression Generator' }],
  },
};

export default function CronExpressionPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/cron-expression-generator`,
        name: 'Cron Expression Generator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/cron-expression-generator`,
        description: 'Build, validate, and preview 5-field crontab schedule expressions.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE_CONFIG.url}/tools?category=developer-tools` },
          { '@type': 'ListItem', position: 3, name: 'Cron Expression Generator', item: `${SITE_CONFIG.url}/tools/cron-expression-generator` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CronExpressionTool />
    </>
  );
}

import { Metadata } from 'next';
import { SqlFormatterTool } from '@/components/tools/SqlFormatterTool';

export const metadata: Metadata = {
  title: 'Free Online SQL Query Formatter & Beautifier | ihatetools',
  description:
    'Beautify, indent, and format messy SQL queries online. Supports PostgreSQL, MySQL, SQLite, T-SQL with keyword capitalization and minification. 100% browser execution.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/sql-formatter',
  },
};

export default function SqlFormatterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/sql-formatter',
        name: 'SQL Query Formatter',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/sql-formatter',
        description: 'Format, beautify, and indent SQL queries in your web browser.',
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
          { '@type': 'ListItem', position: 3, name: 'SQL Formatter', item: 'https://www.ihatetools.online/tools/sql-formatter' },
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
      <SqlFormatterTool />
    </>
  );
}

import { Metadata } from 'next';
import { JwtDebuggerTool } from '@/components/tools/JwtDebuggerTool';

export const metadata: Metadata = {
  title: 'Free Online JWT Token Debugger & Decoder',
  description:
    'Decode and inspect JSON Web Tokens (JWT) instantly in your browser. View header, payload claims, and expiration times without any uploads.',
  alternates: {
    canonical: 'https://www.ihatetools.online/tools/jwt-debugger',
  },
};

export default function JwtDebuggerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.ihatetools.online/tools/jwt-debugger',
        name: 'JWT Token Debugger',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (Web Browser)',
        url: 'https://www.ihatetools.online/tools/jwt-debugger',
        description: 'Decode and inspect JSON Web Tokens in real time with client-side security.',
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
          { '@type': 'ListItem', position: 3, name: 'JWT Debugger', item: 'https://www.ihatetools.online/tools/jwt-debugger' },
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
      <JwtDebuggerTool />
    </>
  );
}

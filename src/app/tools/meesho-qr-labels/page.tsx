import { Metadata } from 'next';
import { MeeshoQrLabelsTool } from '@/components/tools/MeeshoQrLabelsTool';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Meesho QR Labels | Add Shop QR Code to Shipping Labels',
  description:
    'Add your Meesho shop QR code onto every shipping label. Crops invoices, sorts by SKU or courier, and merges multiple shops.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/meesho-qr-labels`,
  },
  openGraph: {
    title: 'Meesho QR Labels | ihatetools',
    description:
      'Embed your Meesho shop QR code on every shipping label so customers can scan to follow and review.',
    url: `${SITE_CONFIG.url}/tools/meesho-qr-labels`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Meesho QR Labels' }],
  },
};

export default function MeeshoQrLabelsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/meesho-qr-labels`,
        name: 'Meesho QR Labels Generator',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/meesho-qr-labels`,
        description:
          'Add your Meesho shop QR code onto shipping labels directly in the browser.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.url}/tools` },
          { '@type': 'ListItem', position: 3, name: 'E-Commerce Tools', item: `${SITE_CONFIG.url}/tools?category=ecommerce-tools` },
          { '@type': 'ListItem', position: 4, name: 'Meesho QR Labels', item: `${SITE_CONFIG.url}/tools/meesho-qr-labels` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MeeshoQrLabelsTool />
    </>
  );
}

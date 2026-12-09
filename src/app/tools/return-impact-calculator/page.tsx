import { Metadata } from 'next';
import { ReturnImpactCalculatorTool } from '@/components/tools/ReturnImpactCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/return-impact-calculator`;

export const metadata: Metadata = {
  title: 'Return & Damage Impact Calculator',
  description:
    'Measure how customer returns and RTO rates affect ecommerce profit, damaged stock, and recoverable inventory.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Return & Damage Impact Calculator | ihatetools',
    description: 'Return-rate sensitivity for marketplace sellers.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Return Impact Calculator' }],
  },
};

export default function ReturnImpactCalculatorPage() {
  return <ReturnImpactCalculatorTool />;
}

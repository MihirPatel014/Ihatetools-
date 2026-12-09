import { Metadata } from 'next';
import { ReverseInvestmentCalculatorTool } from '@/components/tools/ReverseInvestmentCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/reverse-investment-calculator`;

export const metadata: Metadata = {
  title: 'Reverse Investment Calculator — Capital to Inventory',
  description:
    'Estimate how many ecommerce bundles you can prepare from available capital after an emergency reserve, plus expected profit and ROI.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Reverse Investment Calculator | ihatetools',
    description: 'Turn available capital into inventory capacity and expected operating profit.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Reverse Investment Calculator' }],
  },
};

export default function ReverseInvestmentCalculatorPage() {
  return <ReverseInvestmentCalculatorTool />;
}

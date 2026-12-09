import { Metadata } from 'next';
import { WorkingCapitalCalculatorTool } from '@/components/tools/WorkingCapitalCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/working-capital-calculator`;

export const metadata: Metadata = {
  title: 'Working Capital & Settlement Calculator',
  description:
    'Estimate ecommerce working capital needs during marketplace settlement delays and see when cash may run short.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Working Capital Calculator | ihatetools',
    description: 'Daily cash-flow projection for marketplace settlement float.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Working Capital Calculator' }],
  },
};

export default function WorkingCapitalCalculatorPage() {
  return <WorkingCapitalCalculatorTool />;
}

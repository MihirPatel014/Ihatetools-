import { Metadata } from 'next';
import { CapitalRotationCalculatorTool } from '@/components/tools/CapitalRotationCalculatorTool';
import { SITE_CONFIG } from '@/data/tools';

const PAGE_URL = `${SITE_CONFIG.url}/tools/capital-rotation-calculator`;

export const metadata: Metadata = {
  title: 'Capital Rotation Calculator — Inventory Cycles',
  description:
    'Project ecommerce capital growth across repeated inventory cycles with settlement delays, reserves, and profit reinvestment.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Capital Rotation Calculator | ihatetools',
    description: 'Multi-cycle capital growth for marketplace sellers.',
    url: PAGE_URL,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Capital Rotation Calculator' }],
  },
};

export default function CapitalRotationCalculatorPage() {
  return <CapitalRotationCalculatorTool />;
}

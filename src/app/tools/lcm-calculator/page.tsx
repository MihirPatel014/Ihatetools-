import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Home, Calculator } from 'lucide-react';
import { LcmCalculatorTool } from '@/components/tools/LcmCalculatorTool';
import { ToolEducationalContent } from '@/components/tools/ToolEducationalContent';
import { LCM_CALCULATOR_CONTENT } from '@/data/tool-content/lcm-calculator';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Free LCM Calculator (Least Common Multiple) | 4 Step-by-Step Methods',
  description:
    'Calculate the Least Common Multiple (LCM) of 2 to 10 numbers online. View complete step-by-step proofs using Prime Factorization, Ladder Division, Listing Multiples, and the Euclidean GCD Formula.',
  keywords: [
    'lcm calculator',
    'least common multiple',
    'lowest common multiple calculator',
    'find lcm online',
    'lcm prime factorization',
    'least common denominator calculator',
    'lcd calculator',
    'lcm step by step',
    'math calculators online',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/lcm-calculator`,
  },
  openGraph: {
    title: 'Free LCM Calculator (Least Common Multiple) | ihatetools',
    description:
      'Fast, free, and accurate LCM calculator with 4 complete step-by-step mathematical proofs: Prime Factorization, Division Method, Listing Multiples, and GCD Formula.',
    url: `${SITE_CONFIG.url}/tools/lcm-calculator`,
    siteName: SITE_CONFIG.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LCM Calculator | Step-by-Step Least Common Multiple Solutions',
    description:
      'Compute the Least Common Multiple of two or more integers instantly with full mathematical derivations.',
  },
};

export default function LcmCalculatorPage() {
  const content = LCM_CALCULATOR_CONTENT;

  // JSON-LD Structured Data: SoftwareApplication, Breadcrumbs, HowTo, and FAQPage
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/lcm-calculator#app`,
        name: 'LCM Calculator (Least Common Multiple)',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/lcm-calculator`,
        description: content.intro.shortDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        featureList: content.intro.keyHighlights,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools',
            item: `${SITE_CONFIG.url}/tools`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Math Calculators',
            item: `${SITE_CONFIG.url}/tools?category=utilities`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'LCM Calculator',
            item: `${SITE_CONFIG.url}/tools/lcm-calculator`,
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Find the Least Common Multiple (LCM)',
        description: content.howToUse.summary,
        step: content.howToUse.steps.map((s) => ({
          '@type': 'HowToStep',
          name: s.title,
          text: s.instruction,
          position: s.stepNumber,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50/50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* ─────────────────────────────────────────────────────────────
              1. Breadcrumbs Navigation
          ───────────────────────────────────────────────────────────── */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap py-1">
            <Link href="/" className="hover:text-blue-600 flex items-center gap-1 transition-colors">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <Link href="/tools" className="hover:text-blue-600 transition-colors">
              Tools
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-slate-400">Math</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-slate-800 font-semibold" aria-current="page">
              LCM Calculator
            </span>
          </nav>

          {/* ─────────────────────────────────────────────────────────────
              2. H1 Title & Hero Description
          ───────────────────────────────────────────────────────────── */}
          <header className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60 mb-1">
              <Calculator size={13} />
              Free Mathematical Calculator
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 font-display">
              LCM Calculator
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Find the Least Common Multiple (LCM) of numbers with instant step-by-step solutions using Prime Factorization, Division, and GCD methods.
            </p>
          </header>

          {/* ─────────────────────────────────────────────────────────────
              3. Interactive Calculator Interface
          ───────────────────────────────────────────────────────────── */}
          <main>
            <LcmCalculatorTool />
          </main>

          {/* ─────────────────────────────────────────────────────────────
              4. Authoritative Educational Content Sections
          ───────────────────────────────────────────────────────────── */}
          <ToolEducationalContent content={content} />
        </div>
      </div>
    </>
  );
}


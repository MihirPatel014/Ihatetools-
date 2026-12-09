'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, HelpCircle, Lightbulb, ArrowRight } from 'lucide-react';

export interface GuideStep {
  title: string;
  description: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface RelatedToolLink {
  name: string;
  href: string;
  description: string;
}

interface EcommerceToolGuideProps {
  howItWorksTitle: string;
  steps: GuideStep[];
  tipsTitle: string;
  tips: string[];
  faqs: GuideFaq[];
  relatedTools: RelatedToolLink[];
}

export function EcommerceToolGuide({
  howItWorksTitle,
  steps,
  tipsTitle,
  tips,
  faqs,
  relatedTools,
}: EcommerceToolGuideProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mt-12 space-y-10" aria-label="Tool Guide and Frequently Asked Questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="text-xs text-gray-500">
        Last updated: <time dateTime="2026-12-09">December 9, 2026</time>
      </div>
      {/* How It Works */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {howItWorksTitle.endsWith('?') ? howItWorksTitle : `How does it work? (${howItWorksTitle})`}
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Follow these three simple steps to process everything locally in your browser with zero uploads or signups.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div key={step.title} className="rounded-xl bg-gray-50 border border-gray-100 p-5">
              <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-600 text-white text-xs font-bold mb-3">
                {idx + 1}
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1.5">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-orange-600" />
          <h2 className="text-xl font-bold text-gray-900">{tipsTitle}</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5 text-sm text-gray-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* FAQs */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <HelpCircle className="w-5 h-5 text-orange-600" />
          <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-gray-900 text-sm sm:text-base">
                <span>{faq.question}</span>
                <span className="text-gray-400 group-open:rotate-45 transition-transform text-lg leading-none">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Related E-Commerce Tools */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">More Free E-Commerce Seller Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group bg-white rounded-xl border border-gray-200 p-4 hover:border-orange-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {tool.name}
                </h3>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-600 transition-colors shrink-0" />
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{tool.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

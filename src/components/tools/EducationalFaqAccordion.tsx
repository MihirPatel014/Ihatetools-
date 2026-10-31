'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { EducationalFaq } from '@/types/tool-content';

interface Props {
  faqs: EducationalFaq[];
  toolName: string;
}

export function EducationalFaqAccordion({ faqs, toolName }: Props) {
  // Keep first FAQ open by default for immediate preview and SEO crawlability
  const [openIndexes, setOpenIndexes] = useState<Record<number, boolean>>({ 0: true });

  const toggle = (idx: number) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <div className="space-y-3.5">
      {faqs.map((faq, index) => {
        const isOpen = !!openIndexes[index];
        const faqId = `faq-${index}`;

        return (
          <div
            key={faq.question}
            className="border border-slate-200/90 rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-xs hover:border-slate-300"
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={faqId}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-slate-900 hover:text-blue-600 transition-colors gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  Q{index + 1}
                </span>
                <span className="font-semibold text-sm sm:text-base leading-snug">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                size={18}
                className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-blue-600' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div
                id={faqId}
                className="px-4 pb-5 sm:px-5 sm:pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50"
              >
                <div className="pl-9">{faq.answer}</div>
                {faq.tag && (
                  <div className="pl-9 mt-2.5">
                    <span className="inline-block px-2 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 text-slate-500 rounded-md">
                      {faq.tag}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


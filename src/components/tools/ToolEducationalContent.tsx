import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  ShieldCheck,
  Calendar,
  Clock,
  Compass,
  FileCode2,
  BookmarkCheck,
} from 'lucide-react';
import { ToolEducationalContent as ToolContentType } from '@/types/tool-content';
import { EducationalFaqAccordion } from './EducationalFaqAccordion';

interface Props {
  content: ToolContentType;
  className?: string;
}

export function ToolEducationalContent({ content, className = '' }: Props) {
  const {
    toolName,
    editorial,
    intro,
    definition,
    howToUse,
    formulaAndMethod,
    methodologies,
    workedExamples,
    propertiesAndTips,
    faqs,
    relatedTools,
    references,
  } = content;

  const faqJsonLd =
    faqs && faqs.length > 0
      ? {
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
        }
      : null;

  return (
    <article
      className={`max-w-4xl mx-auto mt-12 sm:mt-16 space-y-12 sm:space-y-16 text-slate-800 ${className}`}
      aria-label={`Educational Guide and Mathematical Reference for ${toolName}`}
    >
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* ─────────────────────────────────────────────────────────────
          1. Editorial Header & Authority Banner
      ───────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200/60">
              <Sparkles size={12} className="text-blue-500" />
              Verified Educational Guide
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} className="text-slate-400" />
              Updated {editorial.lastUpdated}
            </span>
          </div>
          {editorial.readingTimeMinutes && (
            <span className="flex items-center gap-1">
              <Clock size={13} className="text-slate-400" />
              {editorial.readingTimeMinutes} min comprehensive read
            </span>
          )}
        </div>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          {intro.shortDescription}
        </p>

        {editorial.author && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div>
              <span className="font-semibold text-slate-700">{editorial.author.name}</span>
              {editorial.author.role && ` — ${editorial.author.role}`}
            </div>
            {editorial.reviewedBy && (
              <div className="hidden sm:flex items-center gap-1 text-emerald-700">
                <ShieldCheck size={14} />
                <span>Reviewed by {editorial.reviewedBy.name}</span>
              </div>
            )}
          </div>
        )}
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. Section A: What Is [Tool Name]?
      ───────────────────────────────────────────────────────────── */}
      <section id="definition" className="space-y-6 scroll-mt-24">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
            <BookOpen size={15} />
            <span>Foundational Concept</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
            {definition.heading}
          </h2>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          {definition.overview.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {definition.keyTerminology && definition.keyTerminology.length > 0 && (
          <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <BookmarkCheck size={16} className="text-blue-600" />
              Key Terminology & Definitions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {definition.keyTerminology.map((item) => (
                <div
                  key={item.term}
                  className="bg-white rounded-xl p-3.5 border border-slate-200/70 shadow-2xs space-y-1"
                >
                  <span className="font-semibold text-slate-900 text-sm block">
                    {item.term}
                  </span>
                  <p className="text-xs text-slate-600 leading-normal">
                    {item.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {definition.realWorldApplications && definition.realWorldApplications.length > 0 && (
          <div className="mt-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Practical & Real-World Applications
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-600">
              {definition.realWorldApplications.map((app, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-100">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. Section B: How to Use [Tool Name]
      ───────────────────────────────────────────────────────────── */}
      <section id="how-to-use" className="space-y-6 scroll-mt-24">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
            <Compass size={15} />
            <span>Workflow Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
            {howToUse.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {howToUse.summary}
          </p>
        </div>

        <div className="space-y-3.5">
          {howToUse.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
            >
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                {step.stepNumber}
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.instruction}
                </p>
                {step.fieldDetails && (
                  <p className="text-xs text-slate-500 italic mt-1">
                    Format: {step.fieldDetails}
                  </p>
                )}
                {step.proTip && (
                  <div className="mt-2 text-[11px] sm:text-xs text-amber-800 bg-amber-50/80 border border-amber-200/70 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                    <Lightbulb size={13} className="text-amber-600 shrink-0" />
                    <span><strong>Tip:</strong> {step.proTip}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {howToUse.interpretingResults && (
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200/80 text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900 block mb-1">Interpreting Your Output:</strong>
            {howToUse.interpretingResults}
          </div>
        )}
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. Section C: Formula and Working Method
      ───────────────────────────────────────────────────────────── */}
      {formulaAndMethod && (
        <section id="formula-and-method" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
              <Layers size={15} />
              <span>Mathematical Formulation & Logic</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              {formulaAndMethod.heading}
            </h2>
          </div>

          {formulaAndMethod.formulaDisplay && (
            <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 text-center space-y-3 shadow-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                Primary Mathematical Formula
              </span>
              <div className="text-xl sm:text-2xl md:text-3xl font-mono font-bold tracking-wide text-white py-2">
                {formulaAndMethod.formulaDisplay}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {formulaAndMethod.formulaExplanation}
              </p>
            </div>
          )}

          {formulaAndMethod.variables && formulaAndMethod.variables.length > 0 && (
            <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Variable</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Definition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {formulaAndMethod.variables.map((v) => (
                    <tr key={v.symbol} className="hover:bg-slate-50/60">
                      <td className="py-2.5 px-4 font-mono font-bold text-blue-700">{v.symbol}</td>
                      <td className="py-2.5 px-4 font-medium text-slate-900">{v.name}</td>
                      <td className="py-2.5 px-4 text-slate-600">{v.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {formulaAndMethod.derivationOrLogic && formulaAndMethod.derivationOrLogic.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Underlying Mathematical Logic & Derivation
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                {formulaAndMethod.derivationOrLogic.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {formulaAndMethod.rulesOfOperation && formulaAndMethod.rulesOfOperation.length > 0 && (
            <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Key Operational Rules
              </h3>
              <ul className="space-y-1 text-xs text-blue-950">
                {formulaAndMethod.rulesOfOperation.map((rule, idx) => (
                  <li key={idx} className="flex items-baseline gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. Section D: Step-by-Step Worked Examples
      ───────────────────────────────────────────────────────────── */}
      {workedExamples && workedExamples.length > 0 && (
        <section id="worked-examples" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
              <FileCode2 size={15} />
              <span>Step-by-Step Examples</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              Worked Calculation Examples
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Examine these step-by-step solutions demonstrating intermediate calculations and verified results:
            </p>
          </div>

          <div className="space-y-6">
            {workedExamples.map((example) => (
              <div
                key={example.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 font-display">
                    {example.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    {Object.entries(example.inputs).map(([key, val]) => (
                      <span key={key} className="bg-slate-100 px-2 py-0.5 rounded-md font-semibold text-slate-700">
                        {key}: {val}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {example.steps.map((s) => (
                    <div key={s.stepNumber} className="flex items-start gap-3 text-xs sm:text-sm">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        {s.stepNumber}
                      </span>
                      <div className="flex-1 space-y-1">
                        <p className="font-medium text-slate-900">{s.description}</p>
                        {s.mathOrCode && (
                          <div className="font-mono text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200/60 text-slate-800 break-all">
                            {s.mathOrCode}
                          </div>
                        )}
                        {s.subResult && (
                          <span className="text-[11px] text-slate-500 font-mono block">
                            ↳ Result: {s.subResult}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-emerald-950">
                  <span className="text-xs uppercase font-bold tracking-wider text-emerald-800">
                    Final Verified Result
                  </span>
                  <span className="font-mono font-bold text-base sm:text-lg text-emerald-900">
                    {example.finalResult}
                  </span>
                </div>

                {example.insight && (
                  <p className="text-xs text-slate-500 italic pt-1 border-t border-slate-100">
                    {example.insight}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          6. Section E: Methods and Techniques
      ───────────────────────────────────────────────────────────── */}
      {methodologies && methodologies.length > 0 && (
        <section id="methodologies" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
              <Layers size={15} />
              <span>Technique Comparison</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              Different Calculation Methods Explained
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore the four primary mathematical techniques used to arrive at the solution, depending on context and number magnitude:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {methodologies.map((method) => (
              <div
                key={method.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-2xs hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-base text-slate-900 font-display">
                    {method.name}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      method.difficulty === 'Beginner'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : method.difficulty === 'Intermediate'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'bg-purple-50 text-purple-700 border border-purple-200'
                    }`}
                  >
                    {method.difficulty}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {method.explanation}
                </p>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                    Execution Steps:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700 pl-4 list-decimal marker:text-blue-600">
                    {method.stepList.map((step, idx) => (
                      <li key={idx} className="leading-snug">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                {method.exampleSnapshot && (
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/70 font-mono text-[11px] text-slate-800">
                    {method.exampleSnapshot}
                  </div>
                )}

                <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  <strong className="text-slate-700">When to use:</strong> {method.whenToUse}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          7. Section F: Properties, Common Mistakes & Tips
      ───────────────────────────────────────────────────────────── */}
      {propertiesAndTips && (
        <section id="properties-and-tips" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
              <AlertTriangle size={15} />
              <span>Best Practices & Pitfalls</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              {propertiesAndTips.heading}
            </h2>
          </div>

          {/* Mathematical Properties */}
          {propertiesAndTips.properties && propertiesAndTips.properties.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {propertiesAndTips.properties.map((p) => (
                <div key={p.name} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="font-semibold text-sm text-slate-900 block">{p.name}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.description}</p>
                  {p.mathNotation && (
                    <code className="text-[11px] font-mono text-blue-700 bg-blue-50/70 px-2 py-0.5 rounded-md inline-block mt-1">
                      {p.mathNotation}
                    </code>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Common Mistakes & Corrections */}
          {propertiesAndTips.commonMistakes && propertiesAndTips.commonMistakes.length > 0 && (
            <div className="space-y-3.5 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Common Mistakes to Avoid
              </h3>
              <div className="space-y-3">
                {propertiesAndTips.commonMistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
                  >
                    <div className="flex items-start gap-2 text-xs sm:text-sm text-rose-700 font-semibold">
                      <span className="text-rose-500 font-bold shrink-0">✕ Mistake:</span>
                      <span>{m.mistake}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-700 font-semibold">
                      <span className="text-emerald-500 font-bold shrink-0">✓ Correction:</span>
                      <span>{m.correction}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed pl-5 border-l-2 border-slate-200 mt-1">
                      {m.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Accuracy Tips */}
          {propertiesAndTips.accuracyTips && propertiesAndTips.accuracyTips.length > 0 && (
            <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-5 space-y-2 text-xs sm:text-sm text-amber-950">
              <h3 className="font-bold text-amber-900 flex items-center gap-1.5 uppercase tracking-wider text-xs">
                <Lightbulb size={16} className="text-amber-600" />
                Tips for Speed and Accuracy
              </h3>
              <ul className="space-y-1.5 pl-5 list-disc marker:text-amber-600">
                {propertiesAndTips.accuracyTips.map((tip, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          8. Section G: Frequently Asked Questions
      ───────────────────────────────────────────────────────────── */}
      {faqs && faqs.length > 0 && (
        <section id="faqs" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-600">
              <HelpCircle size={15} />
              <span>Questions & Answers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Find fast answers to common questions about calculating the Least Common Multiple:
            </p>
          </div>

          <EducationalFaqAccordion faqs={faqs} toolName={toolName} />
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          9. Section H: Related Tools (Contextual Internal Linking)
      ───────────────────────────────────────────────────────────── */}
      {relatedTools && relatedTools.length > 0 && (
        <section id="related-tools" className="space-y-5 scroll-mt-24 pt-4 border-t border-slate-200">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
              Related Tools & Calculators
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Explore complementary utilities and mathematical calculators in our free suite:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                className="group p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                      {tool.category}
                    </span>
                    <ArrowRight size={14} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {tool.relationship}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          10. Section I: References & Academic Sources
      ───────────────────────────────────────────────────────────── */}
      {references && references.length > 0 && (
        <footer className="pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-3">
          <h3 className="font-bold uppercase tracking-wider text-[11px] text-slate-600">
            References & Standards Citations
          </h3>
          <ul className="space-y-2">
            {references.map((ref, idx) => (
              <li key={idx} className="flex items-baseline gap-2">
                <span className="text-slate-400 font-mono">[{idx + 1}]</span>
                <div className="flex-1">
                  <span className="font-medium text-slate-700">{ref.title}</span>. {ref.authorOrSource} ({ref.publishedYear || 'n.d.'}).
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-blue-600 hover:underline ml-1"
                    >
                      <span>Source</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  );
}


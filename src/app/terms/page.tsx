import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Terms of Service — Free Online Utilities',
  description: 'Read the Terms of Service for ihatetools. Simple, fair terms for using our 100% free, private, browser-based online developer and PDF tools.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms`,
  },
  openGraph: {
    title: `Terms of Service | ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} Terms of Service — simple, fair terms for free online tools.`,
    url: `${SITE_CONFIG.url}/terms`,
    siteName: SITE_CONFIG.name,
    type: 'website',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  const lastUpdated = 'October 31, 2026';

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">
            <FileText className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Last updated: <time dateTime="2026-10-31">{lastUpdated}</time>
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using {SITE_CONFIG.name} (&quot;the Service&quot;) at{' '}
              <a href={SITE_CONFIG.url} className="text-blue-600 hover:underline">
                {SITE_CONFIG.url}
              </a>
              , you agree to be bound by these Terms of Service. If you do not agree, please do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Description of Service</h2>
            <p>
              {SITE_CONFIG.name} provides a collection of free, browser-based online tools for developers,
              marketers, and business owners. All tools run entirely within your web browser. No account or signup
              is required.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. Free to Use</h2>
            <p>
              All tools on {SITE_CONFIG.name} are provided free of charge with unlimited usage. We reserve the
              right to introduce premium features in the future, but core tools will remain free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. Acceptable Use</h2>
            <p>You agree not to use the Service to:</p>
            <ul className="list-disc list-inside space-y-1 mt-3 text-sm">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe the intellectual property rights of others</li>
              <li>Attempt to disrupt, damage, or gain unauthorized access to our infrastructure</li>
              <li>Use automated scripts to scrape or abuse the Service at scale</li>
              <li>Generate or distribute harmful, malicious, or illegal content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Disclaimer of Warranties</h2>
            <p>
              The Service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or
              implied. {SITE_CONFIG.name} does not warrant that:
            </p>
            <ul className="list-disc list-inside space-y-1 mt-3 text-sm">
              <li>The Service will be uninterrupted, error-free, or completely secure</li>
              <li>The results of using the tools are accurate or suitable for any specific purpose</li>
              <li>Any defects in the Service will be corrected</li>
            </ul>
            <p className="mt-3">
              Tool outputs (e.g., generated privacy policies, QR codes, passwords) are provided for informational
              and convenience purposes only. Generated legal documents are templates and are not a substitute for
              professional legal advice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, {SITE_CONFIG.name} shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising from your use of or inability to use
              the Service, even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Intellectual Property</h2>
            <p>
              The {SITE_CONFIG.name} brand, design, and codebase are the intellectual property of their respective
              owners. You may not copy, modify, or redistribute any part of the Service without prior written
              consent.
            </p>
            <p className="mt-3">
              Content you create using our tools (generated policies, QR codes, etc.) belongs entirely to you.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. Third-Party Links</h2>
            <p>
              The Service may contain links to third-party websites. We are not responsible for the content,
              privacy practices, or terms of those websites. Visiting them is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. The &quot;Last updated&quot; date will reflect the
              most recent changes. Your continued use of the Service after any changes constitutes your acceptance
              of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">10. Governing Law</h2>
            <p>
              These Terms are governed by and construed in accordance with applicable law. Any disputes arising
              from these Terms or your use of the Service shall be resolved in the appropriate jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">11. Contact</h2>
            <p>
              Questions about these Terms? Reach out via{' '}
              <a
                href={`https://twitter.com/${SITE_CONFIG.twitterHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {SITE_CONFIG.twitterHandle}
              </a>{' '}
              on X (Twitter).
            </p>
          </section>
        </div>

        {/* Related link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500 mb-4">
            Also read our{' '}
            <Link href="/privacy-policy" className="text-blue-600 hover:underline font-medium">
              Privacy Policy
            </Link>
          </p>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Browse All Free Tools
          </Link>
        </div>
      </div>
    </div>
  );
}


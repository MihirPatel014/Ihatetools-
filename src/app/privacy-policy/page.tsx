import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '@/data/tools';

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.name}`,
  description: `Read the privacy policy for ${SITE_CONFIG.name}. Learn how we handle your data — spoiler: we don't collect any. All tools run 100% in your browser.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy-policy`,
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: `${SITE_CONFIG.name} Privacy Policy — no data collection, 100% browser-side processing.`,
    url: `${SITE_CONFIG.url}/privacy-policy`,
    siteName: SITE_CONFIG.name,
    type: 'website',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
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
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
            <p className="text-sm text-slate-500 mt-0.5">Last updated: {lastUpdated}</p>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">1. Overview</h2>
            <p>
              {SITE_CONFIG.name} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, and safeguard information when you visit{' '}
              <a href={SITE_CONFIG.url} className="text-blue-600 hover:underline">
                {SITE_CONFIG.url}
              </a>{' '}
              and use our online tools.
            </p>
            <p className="mt-3">
              <strong>The short version:</strong> We do not collect, store, or transmit your personal data. All tool
              processing happens entirely in your browser. Nothing you type or paste into our tools is ever sent to
              our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">2. Information We Do NOT Collect</h2>
            <p>When you use our tools, we do <strong>not</strong> collect:</p>
            <ul className="list-disc list-inside space-y-1 mt-3 text-sm">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Content you process through our tools (JSON, text, passwords, files, etc.)</li>
              <li>Payment or financial information</li>
              <li>Location data</li>
              <li>Browser history</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">3. Client-Side Processing</h2>
            <p>
              All {SITE_CONFIG.name} tools operate entirely within your web browser using JavaScript. When you
              format JSON, generate a password, create a QR code, or use any other tool, the processing happens
              locally on your device. No data is sent to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">4. Cookies &amp; Local Storage</h2>
            <p>
              We use minimal browser storage for functionality only:
            </p>
            <ul className="list-disc list-inside space-y-1 mt-3 text-sm">
              <li>
                <strong>Language preference</strong> — stored in <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">localStorage</code> as{' '}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">toolkit_user_lang</code> when you select a display language.
              </li>
              <li>
                <strong>Google Translate</strong> — if you use the translation feature, Google may set a{' '}
                <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">googtrans</code> cookie. This is governed by{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Google&apos;s Privacy Policy
                </a>
                .
              </li>
            </ul>
            <p className="mt-3">
              We do not use advertising cookies, tracking cookies, or analytics cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">5. Third-Party Services</h2>
            <p>We use the following third-party services that have their own privacy policies:</p>
            <ul className="list-disc list-inside space-y-1 mt-3 text-sm">
              <li>
                <strong>Google Translate</strong> — for page translation functionality. See{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Google Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong>Google Fonts</strong> — for typography (Geist font). Fonts are loaded from Google servers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">6. Server Logs</h2>
            <p>
              Our hosting provider may automatically collect standard server access logs including IP addresses,
              browser type, referring URLs, and timestamps. These logs are used solely for security and operational
              purposes and are not linked to personal identities or sold to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">7. Children&apos;s Privacy</h2>
            <p>
              {SITE_CONFIG.name} is not directed to children under 13. We do not knowingly collect personal
              information from children. If you believe a child has provided us personal information, please contact
              us and we will promptly delete it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">8. GDPR &amp; CCPA</h2>
            <p>
              Since we do not collect personal data, there is nothing to delete, export, or restrict. If you have
              questions about your rights under GDPR (EU) or CCPA (California), please contact us — we are happy
              to assist.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at the top of this page
              will reflect the most recent revision. Continued use of {SITE_CONFIG.name} after any changes
              constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-3">10. Contact</h2>
            <p>
              If you have any questions about this Privacy Policy, please reach out via{' '}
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

        {/* Back to tools */}
        <div className="mt-8 text-center">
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


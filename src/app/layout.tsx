import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from 'sonner';
import { Analytics } from '@vercel/analytics/next';
import { SITE_CONFIG } from '@/data/tools';

const geistSans = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — Free Online Tools for Everyone`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Free Online Tools for Everyone`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Free Online Tools for Everyone`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Free Online Tools for Everyone`,
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.twitterHandle,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  verification: {
    other: {
      'msvalidate.01': 'D67CDA13EE2CE70A0910155320A2582C',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/tools?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#2563EB" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Auto-detect browser/local language on initial visit before translate engine loads */}
        <script
          id="toolkit-detect-lang"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var hasChosen = localStorage.getItem('toolkit_user_lang');
                  var cookieMatch = document.cookie.match(/(?:^|;\\s*)googtrans=([^;]+)/);
                  if (!hasChosen && !cookieMatch) {
                    var browserLang = (navigator.language || navigator.userLanguage || 'en').split('-')[0].toLowerCase();
                    if (browserLang && browserLang !== 'en') {
                      document.cookie = 'googtrans=/auto/' + browserLang + '; path=/;';
                      document.cookie = 'googtrans=/en/' + browserLang + '; path=/;';
                      localStorage.setItem('toolkit_user_lang', browserLang);
                      localStorage.setItem('toolkit_auto_translated', 'true');
                    }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased bg-white text-gray-900">
        {/* Hidden element required for Google Translate engine */}
        <div id="google_translate_element" className="hidden" aria-hidden="true" />

        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors />
        <Analytics />

        {/* Google Analytics / Tag Manager */}
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MZJVGL5L"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Google Translate Element Script & Initializer */}
        <Script
          id="google-translate-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                if (window.google && window.google.translate) {
                  new window.google.translate.TranslateElement(
                    {
                      pageLanguage: 'en',
                      autoDisplay: false,
                      layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                    },
                    'google_translate_element'
                  );
                  setTimeout(function() {
                    var el = document.getElementById('google_translate_element');
                    if (el) {
                      el.querySelectorAll('img').forEach(function(img) {
                        if (!img.hasAttribute('alt')) img.setAttribute('alt', '');
                      });
                      el.querySelectorAll('select').forEach(function(sel) {
                        if (!sel.hasAttribute('aria-label')) sel.setAttribute('aria-label', 'Website language');
                      });
                    }
                  }, 500);
                }
              }
            `,
          }}
        />
        <Script
          id="google-translate-script"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

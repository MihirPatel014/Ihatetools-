import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS, getToolBySlug, getCategoryById, SITE_CONFIG } from '@/data/tools';
import { ComingSoonTool } from '@/components/tools/ComingSoonTool';
import { ToolEducationalContent } from '@/components/tools/ToolEducationalContent';
import { getEducationalContent } from '@/data/tool-content';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) return { title: `Free Online Tools — ${SITE_CONFIG.name}` };

  const cat = getCategoryById(tool.categoryId);

  return {
    title: `${tool.name} — Free Online Tool`,
    description: tool.description,
    keywords: tool.tags,
    alternates: {
      canonical: `${SITE_CONFIG.url}/tools/${slug}`,
    },
    openGraph: {
      title: `${tool.name} — Free Online Tool | ${SITE_CONFIG.name}`,
      description: tool.shortDescription,
      url: `${SITE_CONFIG.url}/tools/${slug}`,
      siteName: SITE_CONFIG.name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tool.name} | Free Online Tool`,
      description: tool.shortDescription,
    },
  };
}

export default async function ToolSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) notFound();

  const educationalContent = getEducationalContent(slug);

  // JSON-LD for this tool
  const cat = getCategoryById(tool.categoryId);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/tools/${slug}`,
        name: tool.name,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Web Browser)',
        url: `${SITE_CONFIG.url}/tools/${slug}`,
        description: tool.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_CONFIG.url}/tools` },
          ...(cat
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: cat.name,
                  item: `${SITE_CONFIG.url}/tools?category=${cat.id}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: cat ? 4 : 3,
            name: tool.name,
            item: `${SITE_CONFIG.url}/tools/${slug}`,
          },
        ],
      },
      ...(educationalContent
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: educationalContent.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
            {
              '@type': 'HowTo',
              name: `How to Use ${tool.name}`,
              description: educationalContent.howToUse.summary,
              step: educationalContent.howToUse.steps.map((s) => ({
                '@type': 'HowToStep',
                name: s.title,
                text: s.instruction,
                position: s.stepNumber,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div>
        <ComingSoonTool tool={tool} />
        {educationalContent && (
          <div className="bg-[#F8FAFC] pb-20 px-4 sm:px-6 lg:px-8">
            <ToolEducationalContent content={educationalContent} />
          </div>
        )}
      </div>
    </>
  );
}

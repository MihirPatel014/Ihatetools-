import { config, fields, collection } from '@keystatic/core';

// Local storage is only suitable for the local development server. In
// production, always use the GitHub backend so a missing build-time secret
// cannot silently ship an admin UI that attempts writes to Vercel's filesystem.
const useGithub = process.env.NODE_ENV !== 'development';

export default config({
  storage: useGithub
    ? {
        kind: 'github',
        repo: 'MihirPatel014/Ihatetools-',
      }
    : { kind: 'local' },
  ui: {
    brand: {
      name: 'ihatetools Blog CMS',
    },
  },
  collections: {
    posts: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            description: 'Keep between 45 and 60 characters for optimal SEO.',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'Meta Description',
          description: 'Recommended 120–160 characters for search & AI snippets.',
          multiline: true,
          validation: { isRequired: true },
        }),
        publishedDate: fields.date({
          label: 'Published Date',
          validation: { isRequired: true },
        }),
        modifiedDate: fields.date({
          label: 'Last Modified Date',
        }),
        readingTime: fields.integer({
          label: 'Reading Time (minutes)',
          defaultValue: 5,
          validation: { min: 1, max: 60 },
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Developer Tools', value: 'Developer Tools' },
            { label: 'E-Commerce Tools', value: 'E-Commerce Tools' },
            { label: 'Utilities', value: 'Utilities' },
            { label: 'PDF Tools', value: 'PDF Tools' },
            { label: 'SEO & Web Tools', value: 'SEO & Web Tools' },
            { label: 'Text & Formatting', value: 'Text & Formatting' },
          ],
          defaultValue: 'Developer Tools',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value || 'Tag',
        }),
        author: fields.text({
          label: 'Author',
          defaultValue: 'ihatetools Team',
        }),
        coverImage: fields.image({
          label: 'Cover Image',
          directory: 'public/images/blog',
          publicPath: '/images/blog/',
        }),
        faqs: fields.array(
          fields.object({
            question: fields.text({ label: 'Question', validation: { isRequired: true } }),
            answer: fields.text({ label: 'Answer', multiline: true, validation: { isRequired: true } }),
          }),
          {
            label: 'FAQs (generates FAQPage JSON-LD)',
            itemLabel: (props) => props.fields.question.value || 'FAQ Item',
          }
        ),
        content: fields.markdoc({
          label: 'Article Content',
        }),
      },
    }),
  },
});

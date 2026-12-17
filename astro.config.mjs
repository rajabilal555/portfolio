// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkAlert from 'remark-github-blockquote-alert';
import { shikiTransformers } from './src/lib/shiki-transformers';

export default defineConfig({
  site: 'https://rbpx.dev',
  redirects: { '/about': '/work' },
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkAlert],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'append',
          properties: { class: 'anchor', ariaLabel: 'Link to this section', 'data-pagefind-ignore': true },
          content: { type: 'text', value: '#' },
        },
      ],
    ],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-default' },
      defaultColor: false,
      transformers: shikiTransformers,
    },
  },
});

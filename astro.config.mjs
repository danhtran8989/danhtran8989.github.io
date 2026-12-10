import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import rehypeCodeBlock from './src/lib/rehype-code-block.mjs';

// Keep this in sync with `domain` in `src/config/site.yaml`.
export default defineConfig({
  site: 'https://danhtran2mind.github.io',
  base: '/', // Use '/' ONLY if your repo is named exactly "danhtran2mind.github.io"
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: {
      // English keeps the existing unprefixed routes; Vietnamese lives under /vi/.
      prefixDefaultLocale: false,
    },
  },
  integrations: [mdx()],
  markdown: {
    // The custom rehype plugin renders fenced code blocks with the site theme.
    syntaxHighlight: false,
    rehypePlugins: [rehypeCodeBlock],
  },
});

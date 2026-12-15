// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// PREVIEW=1 buduje wersję do podglądu w pliku (linki względne, strony jako .html).
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://example.com', // TODO: docelowa domena
  integrations: [mdx()],
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { format: preview ? 'file' : 'directory', assets: preview ? 'assets' : '_astro' },
  trailingSlash: preview ? 'ignore' : 'always',
});

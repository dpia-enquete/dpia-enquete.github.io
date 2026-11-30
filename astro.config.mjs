// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkSources from './src/lib/remark-sources.mjs';

// `site` est la seule ligne a changer le jour d'un nom de domaine propre.
// Ne PAS definir `base` : le depot s'appelle dpia-enquete.github.io,
// le site est donc servi a la racine et les URL des articles sont stables.
export default defineConfig({
  site: 'https://dpia-enquete.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  build: { format: 'directory' },
  markdown: {
    remarkPlugins: [remarkSources],
    shikiConfig: { theme: 'github-light', wrap: true },
  },
});

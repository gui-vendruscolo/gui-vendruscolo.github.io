// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages address. For a repository named <user>.github.io the site lives at the root:
//   SITE=https://<user>.github.io   BASE=/
// For any other repository name it lives under the repository's name:
//   SITE=https://<user>.github.io   BASE=/<repository>
// The deploy workflow fills both in from the repository, so nothing needs editing here.
const site = process.env.SITE ?? 'https://example.github.io';
const base = process.env.BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } } })],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
});

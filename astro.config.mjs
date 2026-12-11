// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL i SITE_BASE dolaze iz okruženja (GitHub Actions) kako bi ista
// konfiguracija radila za testnu adresu (github.io/digitalni-korak) i za domenu.
const site = process.env.SITE_URL || 'https://www.digitalnikorak.com';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'hr',
    locales: ['hr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      i18n: { defaultLocale: 'hr', locales: { hr: 'hr-HR', en: 'en' } },
    }),
  ],
});

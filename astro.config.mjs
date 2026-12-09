import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://<user>.github.io/skol-web/
const SITE = process.env.SITE_URL ?? 'https://santiagokazlauskas12.github.io';
const BASE = process.env.BASE_PATH ?? '/skol-web';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
});

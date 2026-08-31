// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://sarasvati.world',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en', 'ja'],
    routing: {
      prefixDefaultLocale: false,   // /  = zh (default),  /en/  /ja/
      redirectToDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
  },
});

// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://sarasvati.world',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'bo', 'de', 'fr', 'it', 'ja'],
    routing: {
      prefixDefaultLocale: false,   // /  = en (default),  /zh/ /bo/ /de/ /fr/ /it/ /ja/
      redirectToDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
  },
});

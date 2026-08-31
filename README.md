# sarasvati-web

Official site for [**Sarasvatī**](https://github.com/lurongpan47/Sarasvati) — an open archive for cross-lingual protection and translation of world classical canons.

- **Live:** https://sarasvati.world
- **Framework:** [Astro](https://astro.build) (static, no runtime JS by default)
- **i18n:** Chinese (default) · English · Japanese
- **License:** Site source MIT · Content CC-BY-4.0 · See main repo for authoritative charter.

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # → ./dist
```

## Deployment

Pushes to `main` auto-deploy via `.github/workflows/deploy.yml` to GitHub Pages, then served at `sarasvati.world` via CNAME.

## Structure

```
src/
  pages/
    index.astro          # zh (default lang, no prefix)
    en/index.astro       # /en/
    ja/index.astro       # /ja/
    network/index.astro  # /network/ — interactive graph
  components/HomePage.astro   # 7-section home
  layouts/Layout.astro        # header + footer + global CSS
  i18n/ui.ts                  # translation strings
public/
  CNAME                       # sarasvati.world
  favicon.svg
  robots.txt
```

## Adding a Language

1. Add locale to `astro.config.mjs` → `i18n.locales`
2. Add strings to `src/i18n/ui.ts` → `ui.<lang>`
3. Add label to `languages` map
4. Create `src/pages/<lang>/index.astro`

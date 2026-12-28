# Junto Nova Website

Official website for **Junto Nova** — strategy consulting focused on driving down the costs of living for American families.

## Structure

- Single-page site with three main sections:
  - **Dashboard** — cost-of-living projections + interactive “What if?” calculator
  - **Services** — rate card and engagement models
  - **Vision** — purpose and operating principles

## Stack

- Tailwind CSS 3.4.17, compiled to `/styles/tailwind.min.css`
- Chart.js
- Pure HTML/CSS/JS for hosting. The compiled stylesheet is committed, so static hosts can serve the site with no extra build config.

## Rebuild CSS

```bash
npm install
npm run build:css
```

This scans the HTML and JS files and writes a minified, purged stylesheet to `styles/tailwind.min.css`. Commit that file after class changes.

## Local preview

Just open `index.html` in a browser.

## Deployment

Designed for static hosting (GitHub Pages, Porkbun Static, Netlify, Cloudflare Pages, etc).

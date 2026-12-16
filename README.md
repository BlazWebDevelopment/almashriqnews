# Alma Shriq News (ASN)

Responsive Next.js news publication covering politics, business, technology,
sports and culture.

## Development

```bash
npm install
npm run dev
```

## Design system

`src/app/globals.css` defines the ink, paper and cobalt palette and responsive
layouts. Source Serif 4 is used for display headlines and article text; Libre
Franklin for compact headlines, navigation and forms. Both are self-hosted.

The homepage lead and Editor’s Picks are curated by article ID in `src/app/page.tsx`.
The Latest News feed uses the dates and times in `src/data/articles.ts`. Optional
`shortTitle` values are for compact placements and do not change story URLs.

Bookmarks and newsletter preferences use browser local storage. No email
delivery service is configured.

## Brand assets

Regenerate the globe symbol, SVG wordmark, four-size ICO, mobile icons,
social card and web manifest together. The generator caches the Source Serif 4
outlines in `scripts/.cache` on first run.

```bash
npm run brand
```

## Review screenshots

With the dev server running, capture every template at desktop and mobile
widths, plus a typography and console-error report:

```bash
node scripts/shots.mjs
```

# 404 Everything

A minimal Next.js (App Router) app where **every route returns a 404 page**,
and every page is marked `noindex` so search engines drop it from results.

## How it works

- `app/not-found.js` — the shared 404 UI (served with HTTP status 404).
- `app/page.js` — the home route `/`, which calls `notFound()`.
- `app/[...slug]/page.js` — a catch-all so any path at any depth → 404.
- `app/layout.js` — sets `robots: noindex, nofollow` on every page, plus an
  explicit `<meta name="robots" content="noindex, nofollow">` in the head.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000  — any URL shows the 404
npm run build && npm run start   # production
```

## Notes on hiding from Google

- `noindex` is the reliable way to **remove** a page from search results — but
  Google must be able to crawl the page to *see* the tag. Don't also block the
  path in `robots.txt`, or the crawler can't read the `noindex`.
- Removal isn't instant; it happens the next time Google recrawls the URL. To
  speed it up, use the **Removals** tool in Google Search Console.

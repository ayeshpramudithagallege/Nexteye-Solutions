# NextEye Solutions website

A fast, static one-page site (Vite + TypeScript, no backend). Every word, video and image lives in
the source code under `src/data/`, so the site can be hosted for free on any static host.

```bash
npm install          # once
npm run dev          # local preview at http://localhost:5173
npm run build        # production build into dist/
```

## Where the content is

| File | What it holds |
|---|---|
| `src/data/site.ts` | Business details (phone, email, hours, CEO, client count), social links, page text |
| `src/data/services.ts` | The 9 services: name, description, drawing, which portfolio tab they use |
| `src/data/portfolio.ts` | All portfolio work: grand openings, photo shoots, video showcases, graphic designs |
| `index.html` | Page structure, page title, Google/social descriptions |
| `public/portfolio/` | Covers, thumbnails and design images |

### Adding work

- **A video** (Hospitality, Video Production, Vehicle, Street Interviews, Short Videos): add a line to the
  right group in `portfolio.ts`, e.g.
  `{ url: 'https://www.facebook.com/reel/123…', orientation: 'vertical', poster: '/portfolio/vehicle/fb-123….webp' }`.
  Use the full `facebook.com/reel/<number>` address (open a `share/…` link and copy it from the browser).
  Videos open on Facebook or TikTok (`videoPlayback` in `site.ts`).
- **A video cover** that Facebook only shows in Sri Lanka or when logged in: leave out `poster`, then run
  `npm run grab-covers -- --login` on your computer. It uses your Facebook login, kept in `.fb-profile/`
  on that computer only and never committed.
- **A graphic design**: put the image through `npm run optimize-images` (see the script) or add it to
  `public/portfolio/design/` with a `-thumb.webp`, then add an entry to `designs` in `portfolio.ts`.
  Facebook posts hidden when logged out can be listed in `scripts/pending-designs.json` and fetched with
  `npm run grab-designs`.
- **A website** (Web Development tab): save a 1440×900 screenshot of its home page as
  `public/portfolio/web/<name>.webp` plus a 720-wide `<name>-thumb.webp`, then add an entry to `websites` in
  `portfolio.ts`. The 10+ / 12+ figures are `websiteStats` in the same file.
- **A grand opening or photo shoot**: copy an existing entry in `grandOpenings` or `photoEvents`.

Hospitality videos show no business names; service cards list categories only, never client names.

## Publishing (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to **`main`**.

One-time setup:
1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (GitHub Pages needs a public repository, or GitHub Pro for a private one.)
2. Same page, **Custom domain**: `www.nexteyesolutions.com` (also kept in `public/CNAME`), then tick
   **Enforce HTTPS** once the certificate is ready.
3. DNS at Porkbun: `CNAME` record `www` → `ayeshpramudithagallege.github.io`, and four `A` records for the bare
   domain → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.

The site's address is `DEFAULT_SITE_URL` in `vite.config.ts` (now `https://www.nexteyesolutions.com`). It is used
for the canonical link, the WhatsApp/Facebook preview image, `sitemap.xml` and `robots.txt`, which are generated on
every build. GitHub Pages cannot send security headers, so the build adds the Content Security Policy and referrer
policy as `<meta>` tags (`securityMeta` in `vite.config.ts`).

### SEO checklist after going live

- Add the site in Google Search Console (search.google.com/search-console) and submit `/sitemap.xml`.
- Create a Google Business Profile with the same name, phone and website.
- Link the website from the Facebook, Instagram, TikTok, YouTube and LinkedIn profiles.

## Optional details still open

- Google Maps link: `business.mapsUrl` in `src/data/site.ts` (empty = no map link)

# NextEye Solutions website

Single-page site built with [Vite](https://vite.dev) and TypeScript (no framework, no backend).

```bash
npm install
npm run dev              # local dev server
npm run build            # type-check + production build into dist/
npm run preview          # serve the production build
npm run optimize-images  # resize photos for the portfolio (see below)
```

## Where content lives

Everything on the page is generated from typed data files. Edit these, not the HTML:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Business name, email, phone/WhatsApp, location, taglines, social links, About text, process steps |
| `src/data/services.ts` | The services list (cards, ticker, portfolio tabs, form options). Service 6 is `enabled: false` until its details are confirmed |
| `src/data/portfolio.ts` | Grand openings, photo shoots, client projects (videos), graphic design |
| `src/data/types.ts` | The shape of each entry (`npm run build` fails on a typo) |

Empty lists show a neutral "being added" message, so no placeholder work is ever displayed.

### Adding videos

Paste the public URL into a client's or event's `videos` array, with the orientation:

```ts
videos: [
  { url: 'https://www.facebook.com/reel/1234567890', orientation: 'vertical', title: 'Opening day' },
  { url: 'https://www.youtube.com/watch?v=abc123', orientation: 'horizontal' },
]
```

Supported: Facebook reels/videos, TikTok, YouTube (incl. Shorts), Instagram reels, and `.mp4` files in `public/`.
Players load only when the visitor presses play. Links that cannot be embedded (e.g. `fb.watch/…` short links)
show a "Watch on Facebook" button instead. Every video also shows a link to the original post.

### Adding photos

1. Put the original photos in `media/<folder>/`, e.g. `media/chill-cafe/IMG_0412.jpg` (`media/` is not committed).
2. Run `npm run optimize-images`. It writes web-sized `.webp` files and thumbnails to `public/portfolio/<folder>/`
   and prints ready-to-paste entries with the correct width and height.
3. Paste them into the entry's `images` (or `cover`) in `src/data/portfolio.ts` and replace each `alt` with a short description.

### Sharing a project

Each client or event can be linked directly: `https://<your-site>/#view/<id>`, e.g. `#view/chill-cafe`.

## Still to confirm
Tip: Facebook share links (`facebook.com/share/…`) can't play on the site. Open the link and copy the full
address from the browser (`facebook.com/reel/<number>`) before adding it.
Hospitality videos go in `hospitalityShowcase` and vehicle videos in `vehicleShowcase`, both in `src/data/portfolio.ts`.
That tab shows no business names. Reels limited to Sri Lanka have no cover frame we can fetch, so they show the
NextEye logo. Run `npm run grab-covers` on a computer in Sri Lanka to fetch their covers automatically
(it uses Microsoft Edge or Chrome), then commit and push. For reels only logged-in viewers can see, run
`npm run grab-covers -- --login`: log in to Facebook once in the window it opens (kept in `.fb-profile/`, never committed).
Design posts that Facebook hides when logged out are listed in `scripts/pending-designs.json`; `npm run grab-designs`
adds them to the Graphic Design tab with the same login.
Facebook and TikTok videos open on their site in a new tab (`videoPlayback` in `src/data/site.ts`).
Set one to `'embed'` to play them on the site where Facebook allows it.
If a Facebook video shows "Unavailable: this video can't be embedded" (common for reels with licensed
music), add `embeddable: false` to it: the card then opens the video on Facebook instead.

- Google Maps link (`business.mapsUrl` in `src/data/site.ts`)
- Photos for the grand openings, photo shoots, client projects and graphic design
- Video links for the 13 clients in `src/data/portfolio.ts`
- Process steps in `src/data/site.ts` are generic: adjust them to how you actually work

# Nexteye Solutions website

Single-page marketing site built with [Vite](https://vite.dev), vanilla JS and CSS (no UI framework).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Structure
- `index.html`: all page content and copy
- `src/style.css`: design system and section styles
- `src/main.js`: scroll engine (one rAF loop, gated by IntersectionObserver), hero lens, aperture, stacking cards, horizontal gallery
- `src/projects.js`: project cards (sample data, replace with real case studies)
- `src/fonts.css`: self-hosted Latin subsets of Unbounded, Manrope and JetBrains Mono
- `public/`: logos (transparent variants for dark and light backgrounds) and favicon

## Placeholders to replace before launch
- Contact phone, email and hours (`#contact` in `index.html`)
- Stats in the "Who we are" section (`data-count` values)
- Project titles, numbers and descriptions in `src/projects.js`
- The enquiry form only validates on the client: connect it to an email service or backend

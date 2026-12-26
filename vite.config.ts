import { defineConfig, loadEnv, type Plugin } from 'vite';

/** The live address, used for canonical links, social previews and the sitemap.
 *  Override with VITE_SITE_URL (e.g. on Netlify) once the domain is connected. */
const DEFAULT_SITE_URL = 'https://www.nexteyesolutions.com';

/** Security rules for the browser. GitHub Pages cannot send HTTP headers, so the build adds them as
 *  <meta> tags (only at build time, so the dev server's live reload keeps working). */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "media-src 'self' https:",
  'frame-src https://www.facebook.com https://www.tiktok.com https://www.youtube-nocookie.com https://www.instagram.com',
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

function securityMeta(): Plugin {
  return {
    name: 'security-meta',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
    ],
  };
}

/** Writes robots.txt and sitemap.xml with the site's full address. */
function seoFiles(site: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const site = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
  // index.html reads %VITE_SITE_URL%; make sure it is never empty.
  process.env.VITE_SITE_URL = site;
  return { plugins: [securityMeta(), seoFiles(site)] };
});

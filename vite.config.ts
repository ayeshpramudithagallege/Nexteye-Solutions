import { defineConfig, loadEnv, type Plugin } from 'vite';

/** The live address, used for canonical links, social previews and the sitemap.
 *  Override with VITE_SITE_URL (e.g. on Netlify) once the domain is connected. */
const DEFAULT_SITE_URL = 'https://nexteye-solutions.netlify.app';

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
  return { plugins: [seoFiles(site)] };
});

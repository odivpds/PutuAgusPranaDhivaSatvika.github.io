import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  PROJECT_SEO_ROUTES,
  ROUTE_SEO,
  SITE_URL
} from './src/data/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const applyRouteMeta = (html, { title, description, canonical, ogType = 'website' }) => {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanonical = escapeHtml(canonical);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${escapeHtml(ogType)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(DEFAULT_OG_IMAGE)}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
      `<meta property="og:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />`
    );
};

const staticRouteHtmlPlugin = () => ({
  name: 'static-route-seo-html',
  closeBundle() {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexPath)) return;

    const baseHtml = fs.readFileSync(indexPath, 'utf8');

    // Emit /home and /services static entrypoints so GitHub Pages serves HTTP 200 with route-specific meta
    const homeSeo = ROUTE_SEO['/home'];
    fs.writeFileSync(path.join(distDir, 'home.html'), applyRouteMeta(baseHtml, homeSeo), 'utf8');

    const servicesSeo = ROUTE_SEO['/services'];
    fs.writeFileSync(
      path.join(distDir, 'services.html'),
      applyRouteMeta(baseHtml, servicesSeo),
      'utf8'
    );

    // Emit /project/<slug> static entrypoints for all projects in sitemap.xml
    const projectDir = path.join(distDir, 'project');
    fs.mkdirSync(projectDir, { recursive: true });
    for (const project of PROJECT_SEO_ROUTES) {
      const html = applyRouteMeta(baseHtml, {
        title: project.title,
        description: project.description,
        canonical: `${SITE_URL}/project/${project.slug}`,
        ogType: 'article'
      });
      fs.writeFileSync(path.join(projectDir, `${project.slug}.html`), html, 'utf8');
    }
  }
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRouteHtmlPlugin()],
  base: '/',
  build: {
    chunkSizeWarningLimit: 1600, // Increase chunk limit to suppress warning for single-page portfolio
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress EVAL warning from lottie-web which is a known issue
        if (warning.code === 'EVAL' && warning.loc?.file?.includes('lottie')) {
          return;
        }
        warn(warning);
      }
    }
  }
});

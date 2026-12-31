import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { isIndexablePath } from './src/data/indexablePaths.mjs';

const primaryHubPaths = new Set([
  '/best-seo-company-in-delhi-ncr/',
  '/best-seo-company-in-delhi/',
  '/best-seo-company-in-noida/',
  '/best-seo-company-in-gurgaon/',
  '/best-seo-company-in-lucknow/',
  '/best-digital-marketing-agency-in-delhi/',
  '/best-digital-marketing-agency-in-noida/',
  '/best-digital-marketing-agency-in-gurgaon/',
  '/best-digital-marketing-company-in-lucknow/',
  '/website-development-company-in-lucknow/',
  '/website-development-company-in-delhi/',
  '/best-website-development-company-in-delhi-ncr/',
  '/ai-seo-company-in-delhi-ncr/',
  '/aeo-services-in-delhi-ncr/',
  '/geo-services-in-delhi-ncr/',
  '/local-seo-services-in-delhi-ncr/',
]);

const utilityPaths = new Set([
  '/contact-us/',
  '/privacy-policy/',
  '/terms-and-conditions/',
]);

export default defineConfig({
  site: 'https://www.nkdigitaltech.net',
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    sitemap({
      entryLimit: 50000,
      filter: (page) => !page.includes('/404') && isIndexablePath(page),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        let priority = 0.8;
        if (pathname === '/') priority = 1.0;
        else if (pathname === '/blog/') priority = 0.85;
        else if (primaryHubPaths.has(pathname)) priority = 0.9;
        else if (utilityPaths.has(pathname)) priority = 0.7;

        return {
          ...item,
          lastmod: '2026-12-31T00:00:00.000Z',
          changefreq: 'weekly',
          priority,
        };
      },
    }),
    {
      name: 'single-flat-sitemap',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const outDir = fileURLToPath(dir);
          const sm0 = path.join(outDir, 'sitemap-0.xml');
          const smIdx = path.join(outDir, 'sitemap-index.xml');
          const smFlat = path.join(outDir, 'sitemap.xml');
          if (fs.existsSync(sm0)) {
            const raw = fs.readFileSync(sm0, 'utf8');
            const formatted = raw
              .replace(/><url>/g, '>\n  <url>')
              .replace(/<\/url><\/urlset>/g, '</url>\n</urlset>');
            fs.writeFileSync(smFlat, formatted + '\n', 'utf8');
            fs.unlinkSync(sm0);
          }
          if (fs.existsSync(smIdx)) {
            fs.unlinkSync(smIdx);
          }
        },
      },
    },
  ],
  output: 'static',
});

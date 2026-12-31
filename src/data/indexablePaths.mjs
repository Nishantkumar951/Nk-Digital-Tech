// Single source of truth for core indexable URLs (83 high-value pages:
// Homepage + Blog Hub + 28 Blog Articles + 50 Core City/Zonal/Discipline Hubs + 3 Utility Pages).
// All hyper-granular colony & industry doorway pages stay HTTP 200 with `noindex, follow`
// and are excluded from sitemap.xml so Google evaluates the site on high-value content.

export const CORE_INDEXABLE_PATHS = new Set([
  '/',
  '/blog/',
  '/contact-us/',
  '/privacy-policy/',
  '/terms-and-conditions/',

  // Core Delhi NCR Discipline Hubs
  '/best-seo-company-in-delhi-ncr/',
  '/best-website-development-company-in-delhi-ncr/',
  '/ai-seo-company-in-delhi-ncr/',
  '/aeo-services-in-delhi-ncr/',
  '/geo-services-in-delhi-ncr/',
  '/local-seo-services-in-delhi-ncr/',
  '/google-ai-overview-seo-services-in-delhi-ncr/',
  '/chatgpt-seo-services-in-delhi-ncr/',
  '/gemini-seo-services-in-delhi-ncr/',
  '/technical-llm-seo-services-in-delhi-ncr/',

  // City Hubs — Delhi
  '/best-seo-company-in-delhi/',
  '/best-digital-marketing-agency-in-delhi/',
  '/website-development-company-in-delhi/',
  '/ai-seo-company-in-delhi/',
  '/aeo-services-in-delhi/',
  '/geo-services-in-delhi/',
  '/local-seo-services-in-delhi/',

  // Delhi Zonal Hubs (4 zones x 3 core services)
  '/best-seo-company-in-east-delhi/',
  '/best-seo-company-in-west-delhi/',
  '/best-seo-company-in-north-delhi/',
  '/best-seo-company-in-south-delhi/',
  '/digital-marketing-company-in-east-delhi/',
  '/digital-marketing-company-in-west-delhi/',
  '/digital-marketing-company-in-north-delhi/',
  '/digital-marketing-company-in-south-delhi/',
  '/website-development-company-in-east-delhi/',
  '/website-development-company-in-west-delhi/',
  '/website-development-company-in-north-delhi/',
  '/website-development-company-in-south-delhi/',

  // City Hubs — Noida
  '/best-seo-company-in-noida/',
  '/best-digital-marketing-agency-in-noida/',
  '/website-development-company-in-noida/',
  '/ai-seo-company-in-noida/',
  '/aeo-services-in-noida/',
  '/geo-services-in-noida/',
  '/local-seo-services-in-noida/',

  // City Hubs — Gurgaon
  '/best-seo-company-in-gurgaon/',
  '/best-digital-marketing-agency-in-gurgaon/',
  '/website-development-company-in-gurgaon/',
  '/ai-seo-company-in-gurgaon/',
  '/aeo-services-in-gurgaon/',
  '/geo-services-in-gurgaon/',
  '/local-seo-services-in-gurgaon/',

  // City Hubs — Lucknow (HQ)
  '/best-seo-company-in-lucknow/',
  '/best-digital-marketing-company-in-lucknow/',
  '/website-development-company-in-lucknow/',
  '/ai-seo-company-in-lucknow/',
  '/aeo-services-in-lucknow/',
  '/geo-services-in-lucknow/',
  '/local-seo-services-in-lucknow/',
]);

export function normalizePathname(urlOrPath) {
  if (!urlOrPath) return '/';
  let p = String(urlOrPath);
  if (p.startsWith('http://') || p.startsWith('https://')) {
    try {
      p = new URL(p).pathname;
    } catch {
      p = '/';
    }
  }
  if (!p.startsWith('/')) p = '/' + p;
  if (p !== '/' && !p.endsWith('/')) p += '/';
  return p.toLowerCase();
}

export function isIndexablePath(urlOrPath) {
  const p = normalizePathname(urlOrPath);
  if (p.startsWith('/blog/') && p !== '/blog/') return true;
  return CORE_INDEXABLE_PATHS.has(p);
}

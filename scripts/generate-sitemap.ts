import fs from 'node:fs';
import path from 'node:path';
import { TOOLS_CATALOG, CATEGORY_META } from '../src/data/toolsCatalog';
import { GUIDES_CATALOG } from '../src/data/guidesData';
import { PRIMARY_ORIGIN } from '../src/components/SeoHeadManager';

const LAST_MOD = '2026-12-04';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { loc: `${PRIMARY_ORIGIN}/`, lastmod: LAST_MOD, changefreq: 'weekly', priority: '1.0' },
    { loc: `${PRIMARY_ORIGIN}/tools`, lastmod: LAST_MOD, changefreq: 'weekly', priority: '0.9' },
    { loc: `${PRIMARY_ORIGIN}/guides`, lastmod: LAST_MOD, changefreq: 'weekly', priority: '0.9' },
    {
      loc: `${PRIMARY_ORIGIN}/categories`,
      lastmod: LAST_MOD,
      changefreq: 'weekly',
      priority: '0.8',
    },
  ];

  for (const catSlug of Object.keys(CATEGORY_META)) {
    entries.push({
      loc: `${PRIMARY_ORIGIN}/categories/${catSlug}`,
      lastmod: LAST_MOD,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  for (const guide of GUIDES_CATALOG) {
    entries.push({
      loc: `${PRIMARY_ORIGIN}/guides/${guide.slug}`,
      lastmod: LAST_MOD,
      changefreq: 'monthly',
      priority: '0.85',
    });
  }

  for (const tool of TOOLS_CATALOG) {
    entries.push({
      loc: `${PRIMARY_ORIGIN}/tools/${tool.slug}`,
      lastmod: LAST_MOD,
      changefreq: 'monthly',
      priority: tool.number <= 4 || tool.slug.includes('roas') ? '0.85' : '0.8',
    });
  }

  for (const trustPath of ['/about', '/privacy-policy', '/terms', '/disclaimer', '/contact']) {
    entries.push({
      loc: `${PRIMARY_ORIGIN}${trustPath}`,
      lastmod: LAST_MOD,
      changefreq: 'monthly',
      priority: trustPath === '/about' || trustPath === '/contact' ? '0.6' : '0.5',
    });
  }

  return entries;
}

function generateSitemapXml(): string {
  const entries = buildSitemapEntries();
  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

const outPath = path.resolve(process.cwd(), 'public/sitemap.xml');
fs.writeFileSync(outPath, generateSitemapXml(), 'utf8');
console.log(`Generated ${outPath} with ${buildSitemapEntries().length} canonical URLs.`);

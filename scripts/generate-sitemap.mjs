import fs from 'node:fs';
import { PAGE_REGISTRY, PAGE_REGISTRY_COUNTS } from '../src/data/pageRegistry.js';

console.log('PAGE_REGISTRY_COUNTS:', JSON.stringify(PAGE_REGISTRY_COUNTS, null, 2));

const uniqueUrls = [
  ...new Set(
    PAGE_REGISTRY.filter((p) => p.status === 'published' && !p.url.includes('#')).map((p) => p.url)
  ),
];

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map(
    (u) => `  <url><loc>https://www.certwinx.com${u}</loc><changefreq>weekly</changefreq></url>`
  ),
  '</urlset>',
  '',
];

fs.writeFileSync('./public/sitemap.xml', lines.join('\n'), 'utf8');
console.log('SITEMAP_UNIQUE_URLS:', uniqueUrls.length);

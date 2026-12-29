import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(directory, '../src/config/site.config.ts');
const source = fs.readFileSync(configPath, 'utf8');
const match = source.match(/url:\s*(['"])([^'"]+)\1/);
if (!match) throw new Error('Could not read url from src/config/site.config.ts');
const origin = match[2].replace(/\/$/, '');
const routes = ['/', '/about', '/services', '/projects', '/contact', '/privacy', '/terms'];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${origin}${route}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(directory, '../public/sitemap.xml'), sitemap);
fs.writeFileSync(path.join(directory, '../public/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

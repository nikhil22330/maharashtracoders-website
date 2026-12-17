import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SSR_ENTRY = join(ROOT, 'dist-ssr', 'entry-server.js');

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(join(ROOT, '.env'));
loadEnvFile(join(ROOT, '.env.production'));

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing <!--app-head--> or <!--app-html--> placeholders.');
}

const { renderRoute, ALL_INDEXABLE_ROUTES, buildLlmsTxt, getSiteConfig } =
  await import(pathToFileURL(SSR_ENTRY).href);

const { siteUrl, isPlaceholderDomain } = getSiteConfig();

function writeHtml(routePath, htmlContent) {
  const outFile =
    routePath === '/'
      ? join(DIST, 'index.html')
      : routePath === '/404'
        ? join(DIST, '404.html')
        : join(DIST, routePath.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, htmlContent, 'utf8');
  return outFile;
}

const titles = new Map();
const descriptions = new Map();
const generatedHtmlPaths = [];

for (const route of [...ALL_INDEXABLE_ROUTES, '/404']) {
  const { head, html } = renderRoute(route);
  const fullHtml = template
    .replace('<!--app-head-->', head)
    .replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root" data-ssr-route="${route}">${html}</div>`,
    );

  const titleMatch = /<title>(.*?)<\/title>/.exec(fullHtml);
  const descMatch = /<meta name="description" content="([^"]*)"/.exec(fullHtml);
  if (!titleMatch?.[1] || !descMatch?.[1]) {
    throw new Error(`Missing title or meta description on route ${route}`);
  }
  if (titles.has(titleMatch[1])) {
    throw new Error(`Duplicate <title> on ${route} and ${titles.get(titleMatch[1])}`);
  }
  if (descriptions.has(descMatch[1])) {
    throw new Error(
      `Duplicate meta description on ${route} and ${descriptions.get(descMatch[1])}`,
    );
  }
  titles.set(titleMatch[1], route);
  descriptions.set(descMatch[1], route);

  const h1Count = (fullHtml.match(/<h1\b/g) ?? []).length;
  if (h1Count !== 1) {
    throw new Error(`Expected exactly 1 <h1> on ${route}, found ${h1Count}`);
  }

  for (const m of fullHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(m[1]);
  }

  generatedHtmlPaths.push(writeHtml(route, fullHtml));
}

const sitemapComment = isPlaceholderDomain
  ? `<!-- PLACEHOLDER DOMAIN (${siteUrl}): Set VITE_SITE_URL to your real domain and run pnpm build before production submission -->\n`
  : '';

const sitemapUrls = ALL_INDEXABLE_ROUTES.map((route) => {
  const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
  const priority = route === '/' ? '1.0' : route.startsWith('/blog/') ? '0.7' : '0.8';
  return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n${sitemapComment}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapXmlBody(sitemapUrls)}\n</urlset>\n`;

function sitemapXmlBody(body) {
  return body;
}

writeFileSync(join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsComment = isPlaceholderDomain
  ? `# PLACEHOLDER SITEMAP DOMAIN (${siteUrl}): Set VITE_SITE_URL and rebuild before production submission\n`
  : '';

const robotsTxt = `${robotsComment}User-agent: Googlebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
writeFileSync(join(DIST, 'robots.txt'), robotsTxt, 'utf8');

const llmsTxt = buildLlmsTxt();
writeFileSync(join(DIST, 'llms.txt'), llmsTxt, 'utf8');

console.log(
  `Pre-rendered ${generatedHtmlPaths.length} routes + sitemap.xml + robots.txt + llms.txt (${isPlaceholderDomain ? 'placeholder domain' : siteUrl}).`,
);

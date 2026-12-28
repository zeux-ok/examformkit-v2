import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TOOLS_SEO_PATH = path.join(ROOT_DIR, 'src', 'config', 'toolsSeo.ts');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function loadRegistry() {
  const source = fs.readFileSync(TOOLS_SEO_PATH, 'utf8');
  const siteUrlMatch = source.match(/export const SITE_URL\s*=\s*"([^"]+)"/);
  const siteNameMatch = source.match(/export const SITE_NAME\s*=\s*"([^"]+)"/);
  const toolsMatch = source.match(/export const TOOLS_SEO[^=]*=\s*(\[[\s\S]*?\n\]);/);

  if (!siteUrlMatch || !siteNameMatch || !toolsMatch) {
    throw new Error('Unable to parse SITE_URL, SITE_NAME, or TOOLS_SEO from src/config/toolsSeo.ts');
  }

  return {
    siteUrl: siteUrlMatch[1].replace(/\/+$/, ''),
    siteName: siteNameMatch[1],
    tools: JSON.parse(toolsMatch[1]),
  };
}

function replaceOrInsertMeta(html, pattern, replacement) {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function renderFallbackBody(tool, allTools, siteName) {
  const headerLinks = allTools
    .slice(0, 5)
    .map(
      (t) =>
        `<a href="${escapeHtml(t.path)}" style="color:#475569;text-decoration:none;font-size:14px;white-space:nowrap;">${escapeHtml(
          t.navLabel
        )}</a>`
    )
    .join('\n          ');

  const sectionsHtml = tool.guideSections
    .map((section) => {
      const paragraphs = (section.paragraphs || [])
        .map((p) => `<p style="color:#475569;line-height:1.7;margin:0 0 12px;">${escapeHtml(p)}</p>`)
        .join('\n          ');

      const steps =
        section.steps && section.steps.length
          ? `<ol style="color:#475569;line-height:1.65;padding-left:20px;margin:12px 0 0;">${section.steps
              .map((s) => `<li style="margin-bottom:8px;">${escapeHtml(s)}</li>`)
              .join('')}</ol>`
          : '';

      const tips =
        section.tips && section.tips.length
          ? `<ul style="color:#475569;line-height:1.65;padding-left:20px;margin:12px 0 0;">${section.tips
              .map((t) => `<li style="margin-bottom:6px;">${escapeHtml(t)}</li>`)
              .join('')}</ul>`
          : '';

      return `<section style="margin:28px 0;">
          <h2 style="font-size:22px;font-weight:700;color:#0f172a;margin:0 0 12px;">${escapeHtml(
            section.heading
          )}</h2>
          ${paragraphs}
          ${steps}
          ${tips}
        </section>`;
    })
    .join('\n        ');

  const faqsHtml = tool.faqs
    .map(
      (faq) => `<div style="border-top:1px solid #e2e8f0;padding:14px 0;">
            <h3 style="font-size:16px;font-weight:600;color:#0f172a;margin:0 0 6px;">${escapeHtml(
              faq.question
            )}</h3>
            <p style="font-size:14px;color:#475569;line-height:1.6;margin:0;">${escapeHtml(
              faq.answer
            )}</p>
          </div>`
    )
    .join('\n          ');

  const footerLinks = allTools
    .map(
      (t) =>
        `<li><a href="${escapeHtml(t.path)}" style="color:#334155;text-decoration:none;">${escapeHtml(
          t.navLabel
        )}</a> <span style="color:#94a3b8;font-size:12px;">(${escapeHtml(
          t.dimensionsSummary
        )})</span></li>`
    )
    .join('\n            ');

  return `<div style="max-width:1152px;margin:0 auto;padding:16px 24px;font-family:'DM Sans',system-ui,sans-serif;color:#0f172a;">
      <header style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:16px;border-bottom:1px solid #e2e8f0;flex-wrap:wrap;">
        <a href="/" style="font-size:18px;font-weight:800;color:#0f172a;text-decoration:none;">${escapeHtml(
          siteName
        )}</a>
        <nav aria-label="Primary exam tools" style="display:flex;gap:16px;flex-wrap:wrap;">
          ${headerLinks}
        </nav>
      </header>
      <main style="padding:28px 0;">
        <h1 style="font-size:32px;font-weight:800;color:#0f172a;margin:0 0 12px;line-height:1.2;">${escapeHtml(
          tool.h1
        )}</h1>
        <p style="font-size:16px;color:#475569;line-height:1.6;max-width:760px;margin:0 0 8px;">${escapeHtml(
          tool.summary
        )}</p>
        <p style="font-size:13px;color:#64748b;margin:0 0 24px;">${escapeHtml(
          tool.dimensionsSummary
        )} · 100% Browser-Local Privacy · Instant JPG Download</p>
        ${sectionsHtml}
        <section style="margin:32px 0;">
          <h2 style="font-size:22px;font-weight:700;color:#0f172a;margin:0 0 12px;">Frequently Asked Questions</h2>
          ${faqsHtml}
        </section>
      </main>
      <footer style="padding-top:24px;border-top:1px solid #e2e8f0;">
        <h2 style="font-size:15px;font-weight:700;color:#0f172a;margin:0 0 12px;">All Tools — Exam Photo &amp; Signature Resizer Directory</h2>
        <ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
            ${footerLinks}
        </ul>
      </footer>
    </div>`;
}

function buildToolHtml(baseTemplate, tool, allTools, siteUrl, siteName) {
  const canonicalUrl = tool.path === '/' ? `${siteUrl}/` : `${siteUrl}${tool.path}`;
  let html = baseTemplate;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(tool.title)}</title>`);

  // Replace / insert description, canonical, OpenGraph, and Twitter tags
  html = replaceOrInsertMeta(
    html,
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeHtml(tool.description)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeHtml(tool.title)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeHtml(tool.description)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(tool.title)}" />`
  );
  html = replaceOrInsertMeta(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(tool.description)}" />`
  );

  // Strip existing dynamic JSON-LD blocks before injecting exact per-route schema
  // (Preserves any google-site-verification / msvalidate.01 meta tags untouched!)
  html = html.replace(
    /\s*<script\s+id="(?:site-website-jsonld|tool-app-jsonld|exam-faq-jsonld)"\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi,
    ''
  );

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    alternateName: `${siteName} – Instant Exam Photo & Signature Resizer`,
    url: `${siteUrl}/`,
  };

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.h1,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    url: canonicalUrl,
    description: tool.description,
    browserRequirements: 'Requires HTML5 Canvas support',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: `${siteUrl}/`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const safeJson = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');
  const jsonLdBlock = [
    `    <script id="site-website-jsonld" type="application/ld+json">${safeJson(webSiteSchema)}</script>`,
    `    <script id="tool-app-jsonld" type="application/ld+json">${safeJson(appSchema)}</script>`,
    `    <script id="exam-faq-jsonld" type="application/ld+json">${safeJson(faqSchema)}</script>`,
  ].join('\n');

  html = html.replace('</head>', `${jsonLdBlock}\n  </head>`);

  // Inject visible semantic HTML inside <div id="root"> for immediate crawler indexing
  const fallbackMarkup = renderFallbackBody(tool, allTools, siteName);
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${fallbackMarkup}</div>`
  );

  return html;
}

function buildSitemapXml(tools, siteUrl) {
  const today = new Date().toISOString().split('T')[0];
  const entries = tools
    .map((tool) => {
      const loc = tool.path === '/' ? `${siteUrl}/` : `${siteUrl}${tool.path}`;
      const priority = tool.path === '/' ? '1.0' : '0.9';
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildRobotsTxt(siteUrl) {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

function main() {
  const distIndexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error('dist/index.html not found. Run "vite build" before scripts/prerender.js.');
  }

  const baseTemplate = fs.readFileSync(distIndexPath, 'utf8');
  const { siteUrl, siteName, tools } = loadRegistry();

  // Remove any accidental _redirects file (rejected by Cloudflare Workers Static Assets)
  const redirectsPath = path.join(DIST_DIR, '_redirects');
  if (fs.existsSync(redirectsPath)) {
    fs.unlinkSync(redirectsPath);
  }

  for (const tool of tools) {
    const rendered = buildToolHtml(baseTemplate, tool, tools, siteUrl, siteName);
    if (tool.path === '/') {
      fs.writeFileSync(distIndexPath, rendered, 'utf8');
    } else {
      const slugDir = path.join(DIST_DIR, tool.path.replace(/^\/+/, ''));
      fs.mkdirSync(slugDir, { recursive: true });
      fs.writeFileSync(path.join(slugDir, 'index.html'), rendered, 'utf8');
    }
  }

  const sitemapXml = buildSitemapXml(tools, siteUrl);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = buildRobotsTxt(siteUrl);
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[prerender] Generated ${tools.length} static HTML pages, sitemap.xml, and robots.txt for ${siteUrl}`
  );
}

main();

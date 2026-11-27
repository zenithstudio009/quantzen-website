import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROUTE_META, SITE_CONFIG } from "../src/seo/routeMeta.js";
import { buildCanonicalUrl, buildPageSchemas } from "../src/seo/schema.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, ".ssr-tmp");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function injectHeadAndBody(template, meta, appHtml, { isNotFound = false } = {}) {
  const fullTitle = meta.exactTitle
    ? meta.title
    : `${meta.title} | QuantZen™ by QuantNexus`;
  const canonical = isNotFound ? `${SITE_CONFIG.domain}/404` : buildCanonicalUrl(meta.path);
  const robots = isNotFound ? "noindex, nofollow" : "index, follow";
  const ogType = meta.ogType || "website";
  const ogImage = meta.ogImage || SITE_CONFIG.defaultOgImage;

  const schemas = isNotFound ? [] : buildPageSchemas({ ...meta, title: fullTitle });
  const schemaTags = schemas
    .map(
      (s) =>
        `<script type="application/ld+json" data-qz-schema="true">${JSON.stringify(s)}</script>`
    )
    .join("\n    ");

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace("<!--SEO_SCHEMA-->", schemaTags);
  html = html.replace("<!--SSR_OUTLET-->", appHtml);
  return html;
}

function generateSitemap() {
  const urls = ROUTE_META.filter((r) => !r.noindex)
    .map((r) => {
      const loc = buildCanonicalUrl(r.path);
      return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${r.lastmod || "2026-11-27"}</lastmod>
    <changefreq>${r.changefreq || "monthly"}</changefreq>
    <priority>${r.priority || "0.7"}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function generateRobotsTxt() {
  return `# QuantZen™ by QuantNexus Technology Private Limited
# Canonical domain: ${SITE_CONFIG.domain}/

User-agent: *
Allow: /
Disallow: /api/

# Search-indexing crawlers (allowed for discovery & AI Search citations)
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

# Model-training crawlers (policy-separated from search indexing)
User-agent: Google-Extended
Disallow: /

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: ${SITE_CONFIG.domain}/sitemap.xml
`;
}

async function main() {
  console.log("[prerender] Building SSR bundle...");
  fs.rmSync(ssrDir, { recursive: true, force: true });
  execSync("npx vite build --ssr src/entry-server.jsx --outDir .ssr-tmp", {
    cwd: rootDir,
    stdio: "inherit",
  });

  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");
  const serverEntry = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

  for (const meta of ROUTE_META) {
    const appHtml = await serverEntry.render(meta.path);
    const outHtml = injectHeadAndBody(template, meta, appHtml);
    const outFile =
      meta.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, meta.path.replace(/^\/+/, ""), "index.html");
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, outHtml, "utf-8");
  }

  // Render dedicated 404.html for unknown routes
  const notFoundHtml = await serverEntry.render("/__not_found_404__");
  const notFoundOut = injectHeadAndBody(
    template,
    {
      path: "/404",
      title: "Page Not Found (404) | QuantZen™ by QuantNexus",
      exactTitle: true,
      description: "The requested page on QuantZen could not be found.",
      noindex: true,
    },
    notFoundHtml,
    { isNotFound: true }
  );
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundOut, "utf-8");

  // Write sitemap.xml and robots.txt
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), generateSitemap(), "utf-8");
  fs.writeFileSync(path.join(distDir, "robots.txt"), generateRobotsTxt(), "utf-8");

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Successfully rendered ${ROUTE_META.length} routes + 404.html + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error("[prerender] Failed:", err);
  fs.rmSync(ssrDir, { recursive: true, force: true });
  process.exit(1);
});

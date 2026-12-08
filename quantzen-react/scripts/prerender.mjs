import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { buildCanonicalUrl, buildPageSchemas } from "../src/seo/schema.js";
import { getIndexableRoutes, writeSitemapFile, SITE_CONFIG } from "./sitemap.mjs";
import { SOLUTIONS_DATA } from "../src/data/solutionsData.js";
import { PRODUCTS_LIST } from "../src/data/productsData.js";
import { ALL_CATALOG_SOLUTIONS } from "../src/data/solutionCatalogData.js";

// Visible FAQ blocks rendered by SolutionPage.jsx / ProductDetailPage.jsx, keyed by route path.
// Used to emit matching FAQPage JSON-LD in the prerendered HTML.
const FAQS_BY_PATH = new Map(
  [...Object.values(SOLUTIONS_DATA), ...PRODUCTS_LIST, ...ALL_CATALOG_SOLUTIONS]
    .filter((entry) => entry?.path && Array.isArray(entry.faqs) && entry.faqs.length > 0)
    .map((entry) => [entry.path, entry.faqs])
);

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

  const schemas = isNotFound
    ? []
    : buildPageSchemas({ ...meta, title: fullTitle, faqs: FAQS_BY_PATH.get(meta.path) });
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
  // React 19 renderToPipeableStream hoists <link rel="preload"> resource hints at the
  // start of the stream. Move them into <head> so <div id="root"> matches client hydrateRoot.
  const hoistedLinks = [];
  const cleanAppHtml = appHtml.replace(
    /^(?:<link\b[^>]*rel="preload"[^>]*\/?>)+/,
    (matched) => {
      hoistedLinks.push(matched);
      return "";
    }
  );
  if (hoistedLinks.length > 0) {
    html = html.replace("</head>", `    ${hoistedLinks.join("\n    ")}\n  </head>`);
  }
  html = html.replace("<!--SEO_SCHEMA-->", schemaTags);
  html = html.replace(
    '<div id="root"><!--SSR_OUTLET--></div>',
    `<div id="root" data-ssr-path="${escapeHtml(meta.path)}">${cleanAppHtml}</div>`
  );
  return html;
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
  const routes = getIndexableRoutes();

  for (const meta of routes) {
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

  // Write fresh sitemap.xml and ensure dist/robots.txt matches public/robots.txt
  writeSitemapFile(distDir);
  const publicRobotsPath = path.join(rootDir, "public", "robots.txt");
  if (fs.existsSync(publicRobotsPath)) {
    fs.copyFileSync(publicRobotsPath, path.join(distDir, "robots.txt"));
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Successfully rendered ${routes.length} routes + 404.html + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error("[prerender] Failed:", err);
  fs.rmSync(ssrDir, { recursive: true, force: true });
  process.exit(1);
});

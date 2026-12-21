import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ROUTE_META, SITE_CONFIG } from "../src/seo/routeMeta.js";
import { KNOWLEDGE_ARTICLES } from "../src/data/knowledgeData.js";
import { WHITEPAPERS } from "../src/data/whitepapersData.js";
import { buildCanonicalUrl } from "../src/seo/schema.js";
import { parseIsoDate } from "../src/seo/dateUtils.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const EXCLUDED_SEGMENT_RE =
  /^\/(?:admin|login|signin|signup|register|auth|test|testing|private|draft|preview|internal|api|404)(?:\/|$)/i;

const ROUTE_SOURCE_FILES = {
  "/": [
    "src/pages/Home.jsx",
    "src/components/AnimatedHero.jsx",
    "src/components/QuantumReadinessSection.jsx",
  ],
  "/whynow": ["src/pages/Whynow.jsx"],
  "/product": ["src/pages/Product.jsx"],
  "/security": ["src/pages/Security.jsx"],
  "/use-cases": ["src/pages/UseCases.jsx", "src/data/useCases.js"],
  "/deployment": ["src/pages/Deployment.jsx"],
  "/press": ["src/pages/Press.jsx"],
  "/about": ["src/pages/About.jsx"],
  "/contact": ["src/pages/Contact.jsx"],
  "/tools": ["src/pages/ToolsHub.jsx"],
  "/tools/quantum-readiness-assessment": ["src/pages/ReadinessAssessmentTool.jsx"],
  "/tools/pqc-algorithm-comparator": [
    "src/pages/PqcComparatorTool.jsx",
    "src/data/pqcReferenceData.js",
  ],
  "/tools/cbom-explorer": ["src/pages/CbomExplorerTool.jsx"],
  "/tools/nist-pqc-reference": [
    "src/pages/NistReferenceTool.jsx",
    "src/data/pqcReferenceData.js",
  ],
  "/resources/whitepapers": [
    "src/pages/WhitepapersHub.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/global-cyber-incident-pqc-threat-briefing-december-2026": [
    "src/pages/WhitepaperCyberIncidentPqcBriefDec2026.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-telecom-5g-core-open-ran-esim-security": [
    "src/pages/WhitepaperTelecom5gOpenRanEsimPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-ot-ics-critical-infrastructure-security": [
    "src/pages/WhitepaperOtIcsCriticalInfrastructurePqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-identity-iam-passkeys-zero-trust-federation": [
    "src/pages/WhitepaperIdentityIamFederationPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-network-vpn-sovereign-wan-security": [
    "src/pages/WhitepaperNetworkVpnSovereignPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-data-at-rest-database-kms-envelope-security": [
    "src/pages/WhitepaperDataAtRestKmsPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-pki-automated-certificate-lifecycle": [
    "src/pages/WhitepaperPkiClmPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-api-security-service-mesh-telemetry": [
    "src/pages/WhitepaperApiServiceMeshPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/post-quantum-software-supply-chain-ci-cd-provenance": [
    "src/pages/WhitepaperSoftwareSupplyChainPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/pqc-migration-banking-payment-sovereign-cloud": [
    "src/pages/WhitepaperBankingSovereignPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/securing-agentic-ai-post-quantum-era": [
    "src/pages/WhitepaperAgenticAiSecurity.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/adding-pqc-to-firmware-embedded-designs": [
    "src/pages/WhitepaperFirmwareEmbeddedPqc.jsx",
    "src/data/whitepapersData.js",
  ],
  "/whitepapers/connected-device-lifecycle-security": [
    "src/pages/WhitepaperConnectedDeviceLifecycle.jsx",
    "src/data/whitepapersData.js",
  ],
  "/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials": [
    "src/pages/WhitepaperIotCbom.jsx",
    "src/data/whitepapersData.js",
  ],
  "/resources/whitepapers/understanding-post-quantum-cryptography": [
    "src/pages/WhitepaperQuantumEra.jsx",
    "src/data/whitepapersData.js",
  ],
  "/knowledge": ["src/pages/KnowledgeHub.jsx", "src/data/knowledgeData.js"],
  "/privacypolicy": ["src/pages/PrivacyPolicy.jsx"],
  "/termsofuse": ["src/pages/TermsOfUse.jsx"],
  "/cookie": ["src/pages/CookiePolicy.jsx"],
  "/responsibledisclosurepolicy": ["src/pages/ResponsibleDisclosurePolicy.jsx"],
  "/exportcontrol": ["src/pages/ExportControl.jsx"],
};

const gitDateCache = new Map();

export function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function normalizeRoutePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const cleaned = withSlash.replace(/\/+$/, "");
  return cleaned || "/";
}

function getSourceFilesForRoute(routePath) {
  if (ROUTE_SOURCE_FILES[routePath]) return ROUTE_SOURCE_FILES[routePath];
  if (routePath.startsWith("/platform/") || routePath.startsWith("/solutions/")) {
    return [
      "src/pages/SolutionPage.jsx",
      "src/data/solutionsData.js",
      "src/data/solutionCatalogData.js",
    ];
  }
  if (routePath.startsWith("/products/")) {
    return ["src/pages/ProductDetailPage.jsx", "src/data/productsData.js"];
  }
  if (routePath.startsWith("/regulations/")) {
    return ["src/pages/RegulationPage.jsx", "src/data/solutionsData.js"];
  }
  if (routePath.startsWith("/knowledge/")) {
    return ["src/pages/KnowledgeArticle.jsx", "src/data/knowledgeData.js"];
  }
  if (routePath.startsWith("/resources/whitepapers/")) {
    const wp = WHITEPAPERS.find((w) => normalizeRoutePath(w.path) === routePath);
    return wp?.sourceFile
      ? [wp.sourceFile, "src/data/whitepapersData.js"]
      : ["src/data/whitepapersData.js"];
  }
  return [];
}

let shallowRootsCache = null;

function getShallowRootCommits() {
  if (shallowRootsCache) return shallowRootsCache;
  shallowRootsCache = new Set();
  try {
    const gitCommonDir = execFileSync(
      "git",
      ["rev-parse", "--git-common-dir"],
      { cwd: rootDir, encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    const shallowPath = path.resolve(rootDir, gitCommonDir, "shallow");
    if (fs.existsSync(shallowPath)) {
      const lines = fs.readFileSync(shallowPath, "utf-8").split(/\r?\n/);
      for (const line of lines) {
        const hash = line.trim();
        if (hash) shallowRootsCache.add(hash);
      }
    }
  } catch {
    // Not a git worktree or shallow check unavailable
  }
  return shallowRootsCache;
}

function getGenuineGitDate(files) {
  if (!files.length) return null;
  const key = files.join("|");
  if (gitDateCache.has(key)) return gitDateCache.get(key);

  let resolved = null;
  try {
    const out = execFileSync(
      "git",
      ["log", "-1", "--format=%H %cs", "--", ...files],
      { cwd: rootDir, encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    const match = out.match(/^([0-9a-f]{7,40})\s+(\d{4}-\d{2}-\d{2})$/);
    if (match) {
      const [, commitHash, commitDate] = match;
      // Ignore shallow-clone graft boundary commits so untouched files do not get the CI graft date
      if (!getShallowRootCommits().has(commitHash)) {
        resolved = commitDate;
      }
    }
  } catch {
    resolved = null;
  }

  gitDateCache.set(key, resolved);
  return resolved;
}

function extractDeclaredAppRoutes() {
  const appPath = path.join(rootDir, "src", "App.jsx");
  const source = fs.readFileSync(appPath, "utf-8");
  const exactPaths = new Set();
  const dynamicPrefixes = [];

  for (const m of source.matchAll(/<Route\b[^>]*\bpath="([^"]+)"/g)) {
    const routePattern = m[1].trim();
    if (routePattern === "*") continue;
    if (routePattern.includes(":")) {
      const prefix = routePattern.split(":")[0];
      dynamicPrefixes.push(prefix);
    } else {
      exactPaths.add(normalizeRoutePath(routePattern));
    }
  }
  return { exactPaths, dynamicPrefixes };
}

function isRouteRegisteredInApp(routePath, { exactPaths, dynamicPrefixes }) {
  if (exactPaths.has(routePath)) return true;
  return dynamicPrefixes.some(
    (prefix) => routePath.startsWith(prefix) && routePath.length > prefix.length
  );
}

function buildArticleMetaFromData(article) {
  const pathStr = normalizeRoutePath(article.path || `/knowledge/${article.slug}`);
  const pubIso = parseIsoDate(article.publishedAt);
  const modIso = parseIsoDate(article.updatedAt) || pubIso;

  return {
    path: pathStr,
    title: `${article.title} | QuantZen`,
    exactTitle: true,
    description: article.summary,
    schemaType: "TechArticle",
    ogType: "article",
    authorKey: "ashish",
    ...(pubIso ? { datePublished: pubIso } : {}),
    ...(modIso ? { dateModified: modIso } : {}),
    headline: article.title,
    breadcrumbs: [
      { name: "Knowledge Hub", path: "/knowledge" },
      { name: article.title, path: pathStr },
    ],
    priority: "0.85",
    changefreq: "monthly",
  };
}

function buildWhitepaperMetaFromData(wp) {
  const pathStr = normalizeRoutePath(wp.path || `/resources/whitepapers/${wp.slug}`);
  const pubIso = parseIsoDate(wp.publishedAt);
  const modIso = parseIsoDate(wp.updatedAt) || pubIso;

  return {
    path: pathStr,
    title: wp.seoTitle || `${wp.title} | QuantZen`,
    exactTitle: true,
    description: wp.seoDescription || wp.summary,
    ...(wp.ogImage ? { ogImage: wp.ogImage } : {}),
    schemaType: "Article",
    ogType: "article",
    authorKey: "researchTeam",
    ...(pubIso ? { datePublished: pubIso } : {}),
    ...(modIso ? { dateModified: modIso } : {}),
    headline: wp.headline || wp.title,
    breadcrumbs: [
      { name: "Published Whitepapers", path: "/resources/whitepapers" },
      { name: `Whitepaper ${wp.number} · ${wp.shortTitle || wp.title}`, path: pathStr },
    ],
    priority: "0.95",
    changefreq: "monthly",
  };
}

function isExcludedRoute(route) {
  if (!route || !route.path) return true;
  if (route.noindex || route.private || route.excludeFromSitemap) return true;
  if (route.status && /draft|private|hidden|unpublished/i.test(String(route.status))) {
    return true;
  }
  const clean = normalizeRoutePath(route.path);
  if (/[?#*]/.test(clean) || clean.includes(":")) return true;
  if (EXCLUDED_SEGMENT_RE.test(clean)) return true;
  return false;
}

/**
 * Returns the deduplicated, verified list of all canonical indexable public routes,
 * combining ROUTE_META with any newly published articles in KNOWLEDGE_ARTICLES
 * and validating each route against App.jsx declarations.
 */
export function getIndexableRoutes() {
  const appRoutes = extractDeclaredAppRoutes();
  const baseByPath = new Map();

  for (const route of ROUTE_META) {
    const clean = normalizeRoutePath(route.path);
    if (!isExcludedRoute({ ...route, path: clean })) {
      baseByPath.set(clean, { ...route, path: clean });
    }
  }

  for (const article of KNOWLEDGE_ARTICLES) {
    const clean = normalizeRoutePath(article.path || `/knowledge/${article.slug}`);
    const isDraftOrPrivate =
      article.private ||
      article.noindex ||
      /draft|private|hidden|unpublished/i.test(String(article.status || ""));

    if (isDraftOrPrivate) {
      baseByPath.delete(clean);
      continue;
    }

    const articleMeta = buildArticleMetaFromData(article);
    if (baseByPath.has(clean)) {
      const existing = baseByPath.get(clean);
      baseByPath.set(clean, {
        ...existing,
        ...(articleMeta.datePublished ? { datePublished: articleMeta.datePublished } : {}),
        ...(articleMeta.dateModified ? { dateModified: articleMeta.dateModified } : {}),
      });
    } else {
      baseByPath.set(clean, articleMeta);
    }
  }

  for (const wp of WHITEPAPERS) {
    const clean = normalizeRoutePath(wp.path || `/resources/whitepapers/${wp.slug}`);
    const isDraftOrPrivate =
      wp.private ||
      wp.noindex ||
      /draft|private|hidden|unpublished/i.test(String(wp.status || ""));

    if (isDraftOrPrivate) {
      baseByPath.delete(clean);
      continue;
    }

    const wpMeta = buildWhitepaperMetaFromData(wp);
    if (baseByPath.has(clean)) {
      const existing = baseByPath.get(clean);
      baseByPath.set(clean, {
        ...existing,
        ...(wpMeta.datePublished ? { datePublished: wpMeta.datePublished } : {}),
        ...(wpMeta.dateModified ? { dateModified: wpMeta.dateModified } : {}),
      });
    } else {
      baseByPath.set(clean, wpMeta);
    }
  }

  const seenLocs = new Set();
  const verified = [];

  for (const route of baseByPath.values()) {
    if (!isRouteRegisteredInApp(route.path, appRoutes)) {
      continue;
    }
    const loc = buildCanonicalUrl(route.path);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);

    // Derive genuine lastmod from article updatedAt/dateModified or git commit history; never fabricate
    const articleModDate = parseIsoDate(route.dateModified);
    const gitDate = getGenuineGitDate(getSourceFilesForRoute(route.path));
    const genuineLastmod =
      route.path.startsWith("/knowledge/") && articleModDate
        ? articleModDate
        : gitDate || articleModDate || null;

    verified.push({
      ...route,
      loc,
      ...(genuineLastmod ? { lastmod: genuineLastmod } : {}),
    });
  }

  return verified;
}

export function generateSitemapXml() {
  const routes = getIndexableRoutes();
  const urls = routes
    .map((r) => {
      const lines = [
        `  <url>`,
        `    <loc>${escapeXml(r.loc)}</loc>`,
      ];
      if (r.lastmod) {
        lines.push(`    <lastmod>${escapeXml(r.lastmod)}</lastmod>`);
      }
      if (r.changefreq) {
        lines.push(`    <changefreq>${escapeXml(r.changefreq)}</changefreq>`);
      }
      if (r.priority) {
        lines.push(`    <priority>${escapeXml(r.priority)}</priority>`);
      }
      lines.push(`  </url>`);
      return lines.join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function writeSitemapFile(targetDir = path.join(rootDir, "dist")) {
  const xml = generateSitemapXml();
  fs.mkdirSync(targetDir, { recursive: true });
  const outPath = path.join(targetDir, "sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf-8");
  return outPath;
}

export { SITE_CONFIG };

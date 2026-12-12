import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { SITE_CONFIG } from "../src/seo/routeMeta.js";
import { getIndexableRoutes } from "./sitemap.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "/").split("?")[0];
      let target = path.join(distDir, reqPath === "/" ? "index.html" : reqPath);
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
        target = path.join(target, "index.html");
      } else if (!fs.existsSync(target) && !path.extname(target)) {
        target = path.join(distDir, reqPath, "index.html");
      }

      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        const nf = path.join(distDir, "404.html");
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : "Not Found");
        return;
      }

      const ext = path.extname(target);
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(fs.readFileSync(target));
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

async function runTests() {
  assert.ok(fs.existsSync(distDir), "dist/ directory must exist. Run npm run build first.");
  const publicRobotsPath = path.join(rootDir, "public", "robots.txt");
  const robotsPath = path.join(distDir, "robots.txt");
  const sitemapPath = path.join(distDir, "sitemap.xml");
  assert.ok(fs.existsSync(publicRobotsPath), "public/robots.txt missing");
  assert.ok(fs.existsSync(robotsPath), "dist/robots.txt missing");
  assert.ok(fs.existsSync(sitemapPath), "dist/sitemap.xml missing");

  const expectedRoutes = getIndexableRoutes();
  const knownRoutes = new Set(expectedRoutes.map((r) => r.path));
  const { server, baseUrl } = await startStaticServer();
  const seenTitles = new Map();
  const seenDescs = new Map();
  let brokenLinks = [];

  try {
    // 0. Verify HTTP /robots.txt and /sitemap.xml return proper status, content-type, and valid XML
    const robotsResp = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsResp.status, 200, `Expected HTTP 200 for /robots.txt, got ${robotsResp.status}`);
    assert.match(robotsResp.headers.get("content-type") || "", /text\/plain/);
    const robotsTxt = await robotsResp.text();
    assert.match(robotsTxt, /Sitemap:\s*https:\/\/www\.quantzenpqc\.com\/sitemap\.xml/);

    const sitemapResp = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapResp.status, 200, `Expected HTTP 200 for /sitemap.xml, got ${sitemapResp.status}`);
    assert.match(sitemapResp.headers.get("content-type") || "", /xml/);
    const sitemapXml = await sitemapResp.text();
    assert.doesNotMatch(sitemapXml, /<!doctype html|<div id="root">/i, "sitemap.xml must return XML, not React HTML");
    assert.match(sitemapXml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(sitemapXml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);

    const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    assert.equal(
      new Set(locs).size,
      locs.length,
      "sitemap.xml must not contain duplicate <loc> entries"
    );
    assert.equal(
      locs.length,
      expectedRoutes.length,
      `sitemap.xml URL count (${locs.length}) must match verified indexable route count (${expectedRoutes.length})`
    );
    for (const loc of locs) {
      assert.doesNotMatch(
        loc,
        /\/(?:admin|login|signin|signup|auth|test|testing|private|draft|preview|internal|api|404)(?:\/|$)/i,
        `Excluded route leaked into sitemap.xml: ${loc}`
      );
    }

    const lastmods = [...sitemapXml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
    for (const d of lastmods) {
      assert.match(d, /^\d{4}-\d{2}-\d{2}$/, `Invalid <lastmod> date format: ${d}`);
    }

    // 1. Verify every sitemap URL returns HTTP 200 and meets technical SEO invariants
    for (const loc of locs) {
      const urlObj = new URL(loc);
      assert.equal(`${urlObj.protocol}//${urlObj.host}`, SITE_CONFIG.domain, `Invalid sitemap host: ${loc}`);
      const pathname = urlObj.pathname === "/" ? "/" : urlObj.pathname.replace(/\/+$/, "");

      const resp = await fetch(`${baseUrl}${pathname}`);
      assert.equal(resp.status, 200, `Expected HTTP 200 for ${pathname}, got ${resp.status}`);
      const html = await resp.text();

      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
      assert.ok(titleMatch && titleMatch[1].trim().length > 10, `Missing/short title on ${pathname}`);
      const title = titleMatch[1].trim();
      assert.ok(!seenTitles.has(title), `Duplicate title "${title}" on ${pathname} and ${seenTitles.get(title)}`);
      seenTitles.set(title, pathname);

      const descMatch = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/>/);
      assert.ok(descMatch && descMatch[1].trim().length > 40, `Missing/short meta description on ${pathname}`);
      const desc = descMatch[1].trim();
      assert.ok(!seenDescs.has(desc), `Duplicate meta description on ${pathname} and ${seenDescs.get(desc)}`);
      seenDescs.set(desc, pathname);

      const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([\s\S]*?)"\s*\/>/);
      assert.ok(canonMatch && canonMatch[1] === loc, `Canonical mismatch on ${pathname}: got ${canonMatch?.[1]} expected ${loc}`);

      const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([\s\S]*?)"\s*\/>/);
      assert.ok(robotsMatch && robotsMatch[1].includes("index"), `Unexpected noindex on ${pathname}`);

      // Verify crawlable body content inside #root
      const rootSplit = html.split(/<div id="root"[^>]*>/)[1] || "";
      const visibleWords = stripTags(rootSplit).split(" ").filter(Boolean);
      assert.ok(visibleWords.length >= 120, `Thin SSR content (${visibleWords.length} words) on ${pathname}`);

      // Verify single H1 in SSR output
      const h1Matches = [...rootSplit.matchAll(/<h1[\s>]/gi)];
      assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1> on ${pathname}, found ${h1Matches.length}`);

      // Verify JSON-LD parses cleanly
      const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      assert.ok(jsonLdMatches.length >= 3, `Expected JSON-LD schemas on ${pathname}`);
      for (const m of jsonLdMatches) {
        JSON.parse(m[1]);
      }

      // Verify visible FAQ sections ship matching FAQPage JSON-LD (and vice versa)
      const parsedSchemas = jsonLdMatches.map((m) => JSON.parse(m[1]));
      const faqSchemas = parsedSchemas.filter((s) => s["@type"] === "FAQPage");
      const hasVisibleFaq = />\s*Frequently Asked Questions\s*</.test(rootSplit);
      if (hasVisibleFaq) {
        assert.equal(faqSchemas.length, 1, `Expected exactly 1 FAQPage JSON-LD on ${pathname} (visible FAQ section found)`);
      }
      for (const faq of faqSchemas) {
        assert.ok(hasVisibleFaq, `FAQPage JSON-LD on ${pathname} without a visible FAQ section`);
        assert.ok(Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0, `Empty FAQPage mainEntity on ${pathname}`);
        const visibleText = decodeHtmlEntities(stripTags(rootSplit)).replace(/\s+/g, " ");
        for (const q of faq.mainEntity) {
          assert.equal(q["@type"], "Question", `Invalid FAQ Question type on ${pathname}`);
          assert.ok(q.acceptedAnswer?.["@type"] === "Answer" && q.acceptedAnswer.text, `Missing FAQ answer on ${pathname}`);
          assert.ok(
            visibleText.includes(q.name.replace(/\s+/g, " ").trim()),
            `FAQPage question not visible on ${pathname}: "${q.name}"`
          );
        }
      }

      // Verify verified certificate IDs appear in footer and no confidential markers leak into HTML
      assert.ok(
        /E20260852167/.test(html) && /ECI\/2608\/4684/.test(html) && /DIPP285619/.test(html),
        `Expected verified ISO 9001, ISO 27001, and DPIIT certificate IDs on ${pathname}`
      );
      assert.ok(!/Nayak Credit|Pre-Seed|Sun Icon Ventures/i.test(html), `Confidential fundraising/contract text leaked on ${pathname}`);
      assert.ok(!/ashish\.janghel@/i.test(html), `Personal email leaked on ${pathname}`);
      assert.ok(!/[\u2012\u2013\u2014\u2015]|&[mn]dash;/i.test(html), `Typographic dash (en/em-dash) found on ${pathname}`);

      // Check internal <a href="..."> links inside rendered HTML
      const hrefs = [...rootSplit.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/gi)].map((m) => m[1]);
      for (const href of hrefs) {
        const cleanHref = href === "/" ? "/" : href.replace(/\/+$/, "");
        if (cleanHref.endsWith(".pdf")) {
          const pdfPath = path.join(distDir, cleanHref.replace(/^\/+/, ""));
          assert.ok(fs.existsSync(pdfPath), `Missing PDF asset ${cleanHref} referenced on ${pathname}`);
          continue;
        }
        if (!knownRoutes.has(cleanHref)) {
          brokenLinks.push({ from: pathname, to: cleanHref });
        }
      }

      // Check local image src="/..." assets exist in dist/
      const imgSrcs = [...rootSplit.matchAll(/<img\b[^>]*\bsrc="(\/[^"#?]*)/gi)].map((m) => m[1]);
      for (const src of imgSrcs) {
        const assetPath = path.join(distDir, src.replace(/^\/+/, ""));
        assert.ok(fs.existsSync(assetPath), `Missing image asset ${src} referenced on ${pathname}`);
      }
    }

    assert.equal(brokenLinks.length, 0, `Broken internal links found: ${JSON.stringify(brokenLinks)}`);

    // 2. Verify unknown routes return HTTP 404 + noindex (no Soft 404)
    const nfResp = await fetch(`${baseUrl}/this-route-does-not-exist-seo-qa`);
    assert.equal(nfResp.status, 404, `Expected HTTP 404 for unknown route, got ${nfResp.status}`);
    const nfHtml = await nfResp.text();
    assert.match(nfHtml, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/);

    // 3. Verify contact form markup remains functional on /contact
    const contactHtml = fs.readFileSync(path.join(distDir, "contact", "index.html"), "utf-8");
    assert.match(contactHtml, /id="contact-org"/);
    assert.match(contactHtml, /id="contact-email"/);
    assert.match(contactHtml, /id="contact-interest"/);

    console.log(`[seo-audit-test] PASS: Verified /robots.txt, /sitemap.xml (${locs.length} valid XML URLs), HTTP 200 HTML SEO checks, JSON-LD, internal links, and 404 handling.`);
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error("[seo-audit-test] FAIL:", err);
  process.exit(1);
});

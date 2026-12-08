# Complete Change Log & Rollback Instructions

**Git Branch:** `feature/global-seo-authority` (branched from `main` at `96b30e6`)

## Summary of Changes
- **`seo/` Documentation & Editorial Assets:**
  - Added `SEO_BASELINE_AUDIT.md`, `KEYWORD_MASTER_MAP.csv`, `COMPETITOR_CONTENT_GAP.md`, `AUTHORITY_OUTREACH_PLAN.md`, `ANALYTICS_AND_CONVERSION_SETUP.md`, `TWELVE_MONTH_EDITORIAL_ROADMAP.md`, `TECHNICAL_SEO_IMPLEMENTATION_REPORT.md`, `PENDING_OWNER_ACTIONS.md`, `CHANGELOG_AND_ROLLBACK.md`, and 15 technical drafts in `seo/editorial-drafts/`.
- **Technical SEO & SSG Pre-rendering (`quantzen-react/`):**
  - Added `src/seo/siteConfig.js`, `src/seo/routeMeta.js`, `src/seo/schema.js`, `src/entry-server.jsx`, `scripts/prerender.mjs`, `scripts/seo-audit-test.mjs`.
  - Updated `index.html`, `vite.config.js`, `package.json`, `vercel.json`, `src/main.jsx`, `src/App.jsx`, `src/components/PageMeta.jsx`, `src/components/Layout.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/components/AnimatedHero.jsx`, `src/components/ArchDiagram.jsx`, `src/components/GlobeSection.jsx`, `src/components/ConsentBanner.jsx`, `src/lib/analytics.js`, and existing page `<PageMeta>` props.
- **New Pages & Interactive Tools (`quantzen-react/src/pages/`, `src/data/`):**
  - `NotFound.jsx` (`/404`), `SolutionPage.jsx` (6 commercial pages), `RegulationPage.jsx` (3 regional regulatory pages), `ToolsHub.jsx` + 4 interactive tools, `KnowledgeHub.jsx` + `KnowledgeArticle.jsx` (8 clusters, 9 published guides).
- **Media Optimization (`quantzen-react/public/`):**
  - Resized `quantnexus-logo.png` and `Logo.png`; generated `1200×630` `og-image.jpg`.
- **CI/CD Automation:**
  - Added `.github/workflows/seo-qa.yml`.

## Safe Rollback Instructions
1. **Return to pre-SEO branch locally (zero loss to `main`):**
   ```bash
   git checkout main
   ```
2. **If `feature/global-seo-authority` was merged to `main` and needs full revert:**
   ```bash
   git checkout main
   git revert -m 1 <merge-commit-sha>
   git push origin main
   ```
3. **Vercel Instant Rollback:** In the Vercel Dashboard → Deployments → select the previous production deployment from commit `96b30e6` → click **Promote to Production**.


---

## Daily SEO Cycle Log

### 2026-12-08 17:50 IST: Priority A (Technical & Schema Health): FAQPage JSON-LD for visible FAQ sections

**Branch / HEAD at start:** `main` @ `f07bbd9` (committed and pushed to `origin/main` per owner instruction).

**Inspected**
- Grounding: `Quantnexus tech pvt ltd/quantnexus-knowledge-base.md`, this changelog (no prior daily entries, so no repeat risk).
- SEO assets: `seo/KEYWORD_MASTER_MAP.csv`, `seo/TWELVE_MONTH_EDITORIAL_ROADMAP.md`, `seo/COMPETITOR_CONTENT_GAP.md`, `seo/editorial-drafts/` (15 drafts, all still `Editorial Draft Ready for Technical Review Sign-Off`, 143 to 270 words each).
- Source: `src/seo/routeMeta.js`, `src/seo/schema.js`, `src/data/knowledgeData.js` (9 published / 15 drafts), `src/data/whitepapersData.js` (4 whitepapers), `scripts/prerender.mjs`, `scripts/sitemap.mjs`, `scripts/seo-audit-test.mjs`.
- Baseline `npm run lint && npm run build && npm run test:seo`: PASS (oxlint 0 warnings / 0 errors; build OK, 73 routes prerendered; seo-audit-test PASS, 73 sitemap URLs).
- Live check: `https://www.quantzenpqc.com/sitemap.xml` HTTP 200 (73 URLs) and `/robots.txt` HTTP 200. Live and local sitemap URL sets match exactly (0 only-live, 0 only-local); live `robots.txt` is byte-identical to local `dist/robots.txt`.
- Local SSR audit of all 73 prerendered routes: no missing `alt` attributes, exactly one `<h1>` per page, no duplicate titles/descriptions, no thin pages (lowest about 567 words incl. chrome).

**Gap found**
- 36 commercial pages render a visible "Frequently Asked Questions" block (72 Q&A pairs) but emitted no `FAQPage` structured data: 4 `/platform/*`, `/solutions/banking-fintech`, `/solutions/embedded-iot-telecom`, 18 `/solutions/*` catalog pages, and 12 `/products/*` pages. No FAQ schema builder existed anywhere in `src/seo/`.

**Single improvement shipped**
- Added `FAQPage` JSON-LD (`@id` = `<canonical>#faq`) that mirrors, word for word, the FAQ copy already visible on each page. Emitted both in prerendered HTML (SSR) and client-side by `PageMeta` (so hydration does not strip it). No new claims or copy were introduced; FAQ text was spot-checked against the knowledge base (built-today vs. partner-triggered/2027+ `Device Route v1` separation is preserved).
- Targets: the commercial landing pages mapped in `KEYWORD_MASTER_MAP.csv` to `CBOM Scanner` / `Cryptographic Discovery Tool` (`/platform/cbom-cryptographic-discovery`), `Crypto Agility Platform` (`/platform/crypto-agility`), `PQC Migration Platform` (`/platform/pqc-migration`), `Agentic AI Cybersecurity Platform` / `Autonomous AI Security Testing` (`/platform/agentic-ai-security`), `Post Quantum Cryptography for Banks` / `Quantum Safe Banking` (`/solutions/banking-fintech`), plus `/solutions/*` catalog and `/products/*`. Each page's FAQ schema only describes its own on-page Q&A, so no new keyword overlap between pages.
- Regression guard: `seo-audit-test.mjs` now fails if a page shows a visible FAQ section without exactly one `FAQPage` schema, if `FAQPage` exists without a visible FAQ, or if any schema question is not present in the visible SSR text.

**Files changed**
- `quantzen-react/src/seo/schema.js`: new `buildFaqPageSchema()`; `buildPageSchemas()` appends `FAQPage` when `meta.faqs` is non-empty.
- `quantzen-react/src/components/PageMeta.jsx`: new `faqs` prop passed to `buildPageSchemas()` (plus effect dependency).
- `quantzen-react/src/pages/SolutionPage.jsx`, `quantzen-react/src/pages/ProductDetailPage.jsx`: pass `faqs={data.faqs}` to `PageMeta`.
- `quantzen-react/scripts/prerender.mjs`: builds `FAQS_BY_PATH` from `solutionsData.js`, `productsData.js`, `solutionCatalogData.js` and injects FAQs into SSR schema (no new imports added to the client main bundle).
- `quantzen-react/scripts/seo-audit-test.mjs`: FAQPage parity assertions + `decodeHtmlEntities()` helper.
- `seo/CHANGELOG_AND_ROLLBACK.md`: this entry.

**Verification after final edit** (`cd quantzen-react && npm run lint && npm run build && npm run test:seo`, exit code 0)
- `lint`: PASS: `Found 0 warnings and 0 errors. Finished in 29ms on 86 files with 76 rules using 8 threads.`
- `build`: PASS: `✓ built in 315ms` (client), `✓ built in 55ms` (SSR), `[prerender] Successfully rendered 73 routes + 404.html + sitemap.xml + robots.txt`. Existing non-blocking Vite notice remains: "Some chunks are larger than 500 kB after minification" (`index` about 775 kB, `vendor-three` about 537 kB).
- `test:seo`: PASS: `[seo-audit-test] PASS: Verified /robots.txt, /sitemap.xml (73 valid XML URLs), HTTP 200 HTML SEO checks, JSON-LD, internal links, and 404 handling.`
- Output check: 36 prerendered pages now carry `FAQPage` with 72 `Question` entities in total.

- **Rollback:** `git revert <commit>` on `main` and push to `origin/main`.

**Candidates for upcoming cycles (not done today)**
- Priority A: `PageMeta` ignores the `softwareName` prop, so the client-side `SoftwareApplication` name falls back to "QuantZen™ Platform" after hydration while SSR uses the page-specific product name. This should be fixed so SSR and client schema match.
- Priority B: `/solutions/embedded-iot-telecom` has no contextual links to the 3 IoT/embedded whitepapers (`/resources/whitepapers/why-iot-manufacturers-need-cryptographic-bill-of-materials`, `/whitepapers/connected-device-lifecycle-security`, `/whitepapers/adding-pqc-to-firmware-embedded-designs`). The 3 `/regulations/*` pages and `/product` have no Knowledge Hub links.
- Priority D: 35 of the 73 rendered titles are longer than 60 characters (for example `/solutions/achieve-crypto-agility` at 72 and `/products/qiskit-simulation-attack-lab` at 71), and 24 meta descriptions fall outside 140 to 160 characters (legal pages included).
- Priority C: Wave 1 drafts (#02, #04, #06, #07, #08, #10, #11, #12) are due under the Days 31-60 roadmap phase, but all still say "Ready for Technical Review Sign-Off" and are thin (143 to 270 words). They need founder/CTO sign-off and expansion before they are published.
- Note: whitepaper URLs use two prefixes (`/whitepapers/*` for 003/004, `/resources/whitepapers/*` for 001/002). This works today, but any change to unify them needs 301 redirects in `vercel.json`.

**Blocked: needs owner credentials or action**
- Google Search Console and Bing Webmaster Tools: submit the sitemap, request re-crawl of the 36 FAQ pages, and check for FAQ structured-data errors in the Rich Results / Enhancements reports. No query, impression or CTR data is available to this cycle.
- GA4 (`VITE_GA_MEASUREMENT_ID`): conversion and landing-page data are unavailable.
- Keyword volumes and difficulty in `KEYWORD_MASTER_MAP.csv` still read "Unavailable" until Keyword Planner or an SEO tool is connected.
- Backlinks and outreach (`seo/AUTHORITY_OUTREACH_PLAN.md`) need founder approval and accounts.
- Production promotion: Vercel auto-deploys from `main` on push; verify deployment status in the Vercel dashboard.
- Expectation: Google currently limits FAQ rich-result display to a small set of authoritative government and health sites. The schema is still valid and machine-readable for search and AI engines, but visible FAQ snippets are not guaranteed.

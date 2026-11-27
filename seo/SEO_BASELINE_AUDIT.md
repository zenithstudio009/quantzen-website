# QuantZen™ — Complete Technical & Content SEO Baseline Audit

**Audit Date:** November 27, 2026  
**Audited Domain:** `https://www.quantzenpqc.com/`  
**Audited Repository:** `/Users/ashu2793/Documents/quantzen-website` (branch `feature/global-seo-authority`, baseline commit `9f1eff4` + working UI snapshot)  
**Company:** QuantNexus Technology Private Limited (`CIN: U63999KA2026PTC222762`, `GSTIN: 29AABCQ2904R1ZX`)  
**Product:** QuantZen™ (`Verify → Route → Prove`)

---

## 1. Executive Summary & Live Inspection Findings

Direct HTTP inspection (`curl`) of `https://www.quantzenpqc.com/` and full repository inspection revealed **three critical indexing blockers** and several high-severity technical, performance, and governance issues:

1. **All subpages return HTTP 404 in production:** Root `vercel.json` routes `/(.*)` to the `quantzen-react` Vercel Service (`"framework": "vite"`), bypassing `quantzen-react/vercel.json`. Only `/` resolves (`HTTP/2 200`, `2,584` bytes); direct requests to `/whynow`, `/product`, `/security`, `/use-cases`, `/deployment`, `/about`, `/press`, and `/contact` return `HTTP/2 404` (`79` bytes `NOT_FOUND`).
2. **Zero crawlable body content in server-delivered HTML:** `dist/index.html` ships an empty `<div id="root"></div>` mount node. Search crawlers or AI search fetchers that do not execute client-side JavaScript receive no `<h1>`, no copy, no internal links, and no structured data.
3. **Missing `robots.txt` and `sitemap.xml`:** Both `https://www.quantzenpqc.com/robots.txt` and `https://www.quantzenpqc.com/sitemap.xml` return `HTTP/2 404`.
4. **Unoptimized 1.0 MB JS bundle & render-blocking third-party icon CSS:** `dist/assets/index-CwACI8NY.js` is `1.0 MB` (unsplit monolith bundling `three` and all pages), and `index.html` loads `@tabler/icons-webfont` from `cdn.jsdelivr.net`.
5. **Unverified certification wording in footer:** `Footer.jsx` states *"ISO 9001 and ISO 27001 certifications"*, whereas verified records on file confirm **ISO 9001:2015** (`E20260852167`) and **DPIIT Startup Recognition** (`DIPP285619`), while ISO 27001 currently has a service invoice (`FILS-R-2608-869`) and alignment practices rather than an issued certificate PDF.

---

## 2. Technology Stack & Architecture Inventory

| Layer | Technology Observed | Location |
|---|---|---|
| Frontend Framework | React `19.2.7` + Vite `8.1.0` + Tailwind CSS `@tailwindcss/vite` `4.3.1` | `quantzen-react/package.json` |
| Client Routing | `react-router-dom` `7.18.0` (`BrowserRouter`) | `quantzen-react/src/main.jsx`, `App.jsx` |
| 3D / Visuals | `three` `0.185.1` (`GlobeAnimation.jsx`), `lucide-react` `1.23.0`, `@tabler/icons-react` + CDN webfont | `quantzen-react/src/components/` |
| Linting | `oxlint` `1.69.0` (baseline had 2 `no-unused-vars` warnings, 0 errors) | `quantzen-react/.oxlintrc.json` |
| Backend API | Express `4.19.2` + Mongoose `8.5.1` (`/api/health`, `/api/contact`, `/api/newsletter`) | `backend/src/` |
| Hosting / Routing | Vercel Services (`backend` + `quantzen-react` static output) | `vercel.json`, `quantzen-react/vercel.json` |

---

## 3. Public Routes & HTTP Status Audit (Baseline)

| Route | Live HTTP Status | Raw HTML Body Length | Canonical Tag in Raw HTML | Baseline Status |
|---|---|---|---|---|
| `/` | `200` | `2,584` bytes (`<div id="root"></div>`) | `https://www.quantzenpqc.com/` | Indexable shell only; zero SSR/SSG content |
| `/whynow` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/product` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/security` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/use-cases` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/deployment` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/press` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/about` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/contact` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/privacypolicy` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/termsofuse` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/cookie` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/responsibledisclosurepolicy` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/exportcontrol` | `404` | `79` bytes (`NOT_FOUND`) | None | Broken direct access / unindexable |
| `/robots.txt` | `404` | `79` bytes (`NOT_FOUND`) | N/A | Missing |
| `/sitemap.xml` | `404` | `79` bytes (`NOT_FOUND`) | N/A | Missing |

### Domain Canonicalization & Redirect Checks (Baseline)
- `http://www.quantzenpqc.com/` → `308 Permanent Redirect` → `https://www.quantzenpqc.com/` (Good)
- `https://quantzenpqc.com/` → `308 Permanent Redirect` → `https://www.quantzenpqc.com/` (Good)
- `http://quantzenpqc.com/` → `308 Permanent Redirect` → `https://quantzenpqc.com/` → `308` → `https://www.quantzenpqc.com/` (2-hop redirect chain on root apex HTTP; acceptable via Vercel edge HSTS, monitor in Search Console)

---

## 4. Analytics, Search Console, Backlinks & Rankings Baseline

| Metric Category | Current State | Availability / Action Required |
|---|---|---|
| Google Search Console (GSC) | Not verified / No property access in repo | **Unavailable** — Owner must verify `https://www.quantzenpqc.com/` domain property via DNS TXT and grant access. |
| Bing Webmaster Tools | Not configured | **Unavailable** — Owner must verify domain or import from GSC. |
| GA4 / Privacy Analytics | No tracking script or measurement ID in `index.html` or React code | **Unavailable** — Owner must provide Measurement ID (`G-...`) or privacy-first analytics token and approve consent copy. |
| Current Keyword Rankings | No GSC/rank-tracker data connected (`site:quantzenpqc.com` web search surfaces only root domain summary + older Medium references) | **Unavailable** — Do not fabricate positions; establish baseline after GSC verification. |
| Referring Domains & Backlinks | No third-party backlink API connected; public search surfaces `quantzenpqc.com` and legacy `medium.com` articles | **Unavailable** — Export referring domains from GSC / Ahrefs / Semrush once owner links property. |
| Core Web Vitals (CrUX Real-User) | Insufficient field traffic / no CrUX report attached | **Unavailable** — Record lab Lighthouse results after build; monitor CrUX in GSC as traffic scales. |

---

## 5. Detailed Issue Register

| ID | Severity | Category | Affected URL / File | Issue Description | Proposed Fix | Responsible Party | Verification Method |
|---|---|---|---|---|---|---|---|
| AUD-01 | **Critical** | Crawlability / HTTP Status | `/whynow`, `/product`, `/security`, `/use-cases`, `/deployment`, `/about`, `/press`, `/contact`, legal routes | All subpages return `HTTP 404` on direct fetch under Vercel Services routing (`vercel.json`), preventing indexing and breaking shared URLs. | Implement build-time SSG pre-rendering (`dist/<route>/index.html`) for every public route + clean Vercel routing so every public page returns `HTTP 200` static HTML. | Engineering / SEO | `curl -sI https://www.quantzenpqc.com/<route>` returns `200` & `seo-audit-test.mjs` |
| AUD-02 | **Critical** | Rendering | `/` (`quantzen-react/index.html`) | Server-delivered HTML has empty `<div id="root"></div>` (`2,584` bytes). Crawlers and AI bots without JS see zero text, headings, or links. | Pre-render full React DOM via `renderToString` + `StaticRouter` at build time so raw HTML contains complete H1, copy, schema, and `<nav>` links. | Engineering / SEO | `curl -s` raw HTML word count > 300 words and visible `<h1>` |
| AUD-03 | **Critical** | Indexing Discovery | `/robots.txt`, `/sitemap.xml` | Both files return `HTTP 404`. | Generate valid `robots.txt` and `sitemap.xml` in `public/` / `dist/` containing only canonical HTTP 200 indexable URLs. | Engineering / SEO | `curl` + XML schema & URL 200 validation |
| AUD-04 | **High** | Metadata / Canonicals | `src/components/PageMeta.jsx` | `PageMeta` does not update `link[rel="canonical"]`, `og:url`, `og:image`, `og:type`, or `robots` meta; all client-navigated routes inherit `/` canonical. | Upgrade `PageMeta` + SSG HTML template injection to emit unique `<title>`, `<meta description>`, `<link rel="canonical">`, `og:url`, `og:image`, `robots`, and JSON-LD per route. | Engineering / SEO | Inspect built `<head>` per route in `dist/` |
| AUD-05 | **High** | Soft 404 | `src/App.jsx` (`<Route path="*" element={<Home />} />`) | Client-side wildcard renders Home page on unknown URLs (Soft 404 risk). | Replace wildcard with dedicated `NotFound` component (`noindex, nofollow`) and emit static `dist/404.html` returning HTTP 404. | Engineering | Request `/nonexistent-route` on preview/prod → HTTP 404 + `noindex` |
| AUD-06 | **High** | Structured Data | All pages | Zero JSON-LD (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `SoftwareApplication`, `TechArticle`, `Person`). | Inject validated, visible-content-backed JSON-LD schemas on every route during SSR/SSG and client navigation. | Engineering / SEO | Automated JSON-LD parse & schema test |
| AUD-07 | **High** | Performance / JS Payload | `quantzen-react/vite.config.js`, `GlobeSection.jsx`, `index.html` | Monolithic `1.0 MB` JS bundle (`three` bundled synchronously on initial load); external `@tabler/icons-webfont` CDN CSS blocks render. | Lazy-load `GlobeAnimation` (`three` chunk), route-split pages via `React.lazy`, replace `ti-*` font icons in `ArchDiagram.jsx` with `lucide-react` SVGs, and remove CDN stylesheet. | Engineering | Inspect `vite build` chunk sizes & Lighthouse perf |
| AUD-08 | **High** | Content & Keyword Coverage | `/` and missing cluster/solution pages | Missing dedicated landing pages for CBOM Scanner, Crypto-Agility, PQC Migration, Agentic AI Security, Banking/Fintech, Embedded/IoT/Telecom, Knowledge Hub (8 clusters), and interactive PQC tools. | Build dedicated commercial solution pages, regional regulatory pages, 8-cluster Knowledge Hub with initial 6 reviewed articles (+ 18 editorial drafts), and 4 interactive tools. | Content / Engineering | Route audit + keyword-to-page 1:1 mapping check |
| AUD-09 | **Medium** | Homepage SEO Alignment | `index.html`, `Home.jsx`, `AnimatedHero.jsx` | Homepage title, H1, and meta description do not match strategic target phrasing (`Post Quantum Cryptography & Agentic AI Platform | QuantZen` / `The Autonomous Agentic AI Platform for Post-Quantum Cybersecurity.`). | Update homepage `<title>`, `<h1>`, and `<meta name="description">` to exact approved copy. | Content / SEO | HTML `<title>`, `<h1>`, `<meta description>` check |
| AUD-10 | **Medium** | Media & Social Sharing | `public/Logo.png`, `quantnexus-logo.png`, `team-*.jpg` | `og:image` uses square `Logo.png` (`99 KB`); images lack WebP optimization and explicit `width`/`height` attributes (CLS risk). | Generate `1200x630` `og-image.png`, add optimized WebP image assets, explicit dimensions, and `loading="lazy"` on below-the-fold images only. | Engineering / Design | Image dimension & `<head>` OG check |
| AUD-11 | **Medium** | Compliance Accuracy | `src/components/Footer.jsx` (line 148) | Footer text states *"ISO 9001 and ISO 27001 certifications"* whereas only ISO 9001:2015 (`E20260852167`) and DPIIT (`DIPP285619`) certificates are verified; ISO 27001 has invoice `FILS-R-2608-869` only. | Correct `Footer.jsx` to state *"ISO 9001:2015 certification (E20260852167), ISO 27001-aligned security controls, and DPIIT Startup Recognition (DIPP285619)"*. | Compliance / Engineering | Grep check in `seo-audit-test.mjs` |
| AUD-12 | **Medium** | Code Hygiene | `PressRelease.jsx`, `QtoZSection.jsx` | `oxlint` reports 2 unused import warnings (`formatQuantZen`). | Remove unused imports so `npm run lint` passes with 0 warnings, 0 errors. | Engineering | `npm run lint` |
| AUD-13 | **Medium** | Analytics & GSC | `index.html`, owner accounts | No GSC, Bing Webmaster Tools, GA4/consent tracking, or lead conversion attribution configured. | Document owner setup & implement privacy-safe consent-ready event hooks in `Contact.jsx`, `NewsletterSection.jsx`, and `/tools/*`. | Owner / Engineering | Verify owner checklist & `analytics.js` hooks |

---

## 6. Post-Implementation Verification Plan
After implementing fixes on `feature/global-seo-authority`:
1. Run `npm run lint` (0 errors, 0 warnings).
2. Run `npm run build` (Vite bundle + SSG pre-renderer generating all HTML pages, `sitemap.xml`, `robots.txt`, `404.html`).
3. Run `npm run test:seo` (`scripts/seo-audit-test.mjs`) validating HTTP 200 on every sitemap URL, canonical parity, unique titles/descriptions, JSON-LD validity, zero broken internal links, 404 status on invalid routes, and zero confidential/unverified strings.
4. Measure bundle sizes and preview server responses for mobile usability and performance.

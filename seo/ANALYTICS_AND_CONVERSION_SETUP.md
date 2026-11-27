# Search Console, Analytics & Organic Lead Attribution Setup

**Canonical Domain:** `https://www.quantzenpqc.com/`  
**Current Telemetry Status:** **No GSC, Bing Webmaster, or GA4 credentials are stored in the repository.** Historical metrics are unavailable until owner verification is completed.

---

## 1. Owner Configuration Checklist

### A. Google Search Console (GSC)
1. Sign in to Google Search Console and add a **Domain property** for `quantzenpqc.com`.
2. Add the provided **DNS TXT** verification record at your domain registrar/DNS host.
3. Submit the canonical sitemap URL:
   `https://www.quantzenpqc.com/sitemap.xml`
4. Run **URL Inspection** on key commercial and pillar pages:
   - `https://www.quantzenpqc.com/`
   - `https://www.quantzenpqc.com/product`
   - `https://www.quantzenpqc.com/platform/cbom-cryptographic-discovery`
   - `https://www.quantzenpqc.com/solutions/banking-fintech`
   - `https://www.quantzenpqc.com/knowledge`
   - `https://www.quantzenpqc.com/tools/quantum-readiness-assessment`

### B. Bing Webmaster Tools
1. Verify `https://www.quantzenpqc.com/` (can import directly from verified Google Search Console property).
2. Submit `https://www.quantzenpqc.com/sitemap.xml` (supports Bing + Copilot / ChatGPT Search discovery).

### C. Privacy-Compliant Analytics (`VITE_GA_MEASUREMENT_ID`)
The codebase (`src/lib/analytics.js` & `src/components/ConsentBanner.jsx`) implements **opt-in consent gating**:
- Analytics scripts **do not load** until the visitor clicks **Accept Analytics**.
- Set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in Vercel Environment Variables for `quantzen-react` and redeploy.
- **Strict PII Rule:** Never pass emails, organization names, form inquiry text, or source code to `trackEvent()`.

---

## 2. Implemented Conversion & Engagement Events

| Event Name | Trigger Location | Safe Parameters Sent | Business Objective |
|---|---|---|---|
| `demo_request_submit` | `src/pages/Contact.jsx` (on HTTP 201 backend confirmation) | `{ interest_category }` | Qualified enterprise lead attribution |
| `newsletter_subscribe` | `src/components/NewsletterSection.jsx` | `{ source: "intelligence_brief" }` | Mid-funnel briefing opt-in |
| `readiness_assessment_complete` | `src/pages/ReadinessAssessmentTool.jsx` | `{ score_pct, tier }` | High-intent assessment engagement |
| `checklist_download` | `src/pages/ToolsHub.jsx` | `{ asset: "pqc_migration_checklist" }` | Link-worthy resource download |
| `cbom_template_download` | `src/pages/CbomExplorerTool.jsx` | `{ format: "cyclonedx_1_6_json" }` | Technical evaluator engagement |

---

## 3. KPI Cadence (Post-Verification)
Track monthly in GSC + GA4 + MongoDB CRM (`ContactMessage` counts):
- Indexed canonical pages vs. submitted sitemap count
- Non-branded organic impressions & clicks by country (US, UK, IN, EU, CA, SG, UAE, AU, JP, KR) and device
- Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75)
- Qualified demo/assessment requests attributed to organic landing pages

# Pending Owner Actions & Approval Gates

1. **Production Deployment Approval:** Review `feature/global-seo-authority` (or Vercel staging preview once pushed) and approve merge to `main`. Do not deploy to production without final owner sign-off.
2. **Google Search Console Verification:** Add Domain property for `quantzenpqc.com` via DNS TXT record and submit `https://www.quantzenpqc.com/sitemap.xml`.
3. **Bing Webmaster Tools Verification:** Verify domain (or import from GSC) and submit `https://www.quantzenpqc.com/sitemap.xml`.
4. **Analytics Configuration:** Provision GA4 Measurement ID (or approved privacy-first alternative) and set `VITE_GA_MEASUREMENT_ID` in Vercel project environment variables. Confirm consent banner copy matches legal counsel expectations.
5. **ISO 27001 Certificate File:** Currently only FastInfo service invoice `FILS-R-2608-869` is on file; site copy has been standardized to *"ISO 27001-aligned security controls"* until the issued ISO 27001 certificate PDF is supplied.
6. **Technical Review & Staged Publication of Remaining 15 Drafts:** Review `seo/editorial-drafts/*.md` (including Draft #24 reproducible benchmark execution on the QuantZen engine) before promoting them to `ROUTE_META` and `/knowledge/*`.
7. **Outreach Sign-Off:** Review and approve drafts in `seo/AUTHORITY_OUTREACH_PLAN.md` before contacting universities, publications, or standards working groups.
8. **AI Training Crawler Policy Confirmation:** Confirm whether `Google-Extended`, `GPTBot`, and `CCBot` should remain `Disallow: /` in `robots.txt` (while search indexers `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot` remain `Allow: /`).

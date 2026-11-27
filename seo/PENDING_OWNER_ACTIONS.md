# Pending Owner Actions & Approval Gates

1. **Production Deployment Approval:** Review `feature/global-seo-authority` (or Vercel staging preview once pushed) and approve merge to `main`. Do not deploy to production without final owner sign-off.
2. **Google Search Console Verification:** Add Domain property for `quantzenpqc.com` via DNS TXT record and submit `https://www.quantzenpqc.com/sitemap.xml`.
3. **Bing Webmaster Tools Verification:** Verify domain (or import from GSC) and submit `https://www.quantzenpqc.com/sitemap.xml`.
4. **Analytics Configuration:** Provision GA4 Measurement ID (or approved privacy-first alternative) and set `VITE_GA_MEASUREMENT_ID` in Vercel project environment variables. Confirm consent banner copy matches legal counsel expectations.
5. **Archive ISO/IEC 27001:2022 Certificate in Data Room:** ISO/IEC 27001:2022 Certificate No. `ECI/2608/4684` (Euroswiss Certification Inc., issued Aug 20, 2026, valid through Aug 19, 2029) has been verified and updated across the website; save the certificate PDF into the investor data room alongside ISO 9001:2015 (`E20260852167`) and DPIIT (`DIPP285619`), and update `quantnexus-knowledge-base.md` §1/§10 accordingly.
6. **Technical Review & Staged Publication of Remaining 15 Drafts:** Review `seo/editorial-drafts/*.md` (including Draft #24 reproducible benchmark execution on the QuantZen engine) before promoting them to `ROUTE_META` and `/knowledge/*`.
7. **Outreach Sign-Off:** Review and approve drafts in `seo/AUTHORITY_OUTREACH_PLAN.md` before contacting universities, publications, or standards working groups.
8. **AI Training Crawler Policy Confirmation:** Confirm whether `Google-Extended`, `GPTBot`, and `CCBot` should remain `Disallow: /` in `robots.txt` (while search indexers `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot` remain `Allow: /`).

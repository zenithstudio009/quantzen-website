import { SITE_CONFIG } from "./siteConfig.js";

export function buildCanonicalUrl(pathname) {
  if (!pathname || pathname === "/") {
    return `${SITE_CONFIG.domain}/`;
  }
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_CONFIG.domain}${clean.replace(/\/+$/, "")}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.brandPlain,
    url: `${SITE_CONFIG.domain}/`,
    logo: {
      "@type": "ImageObject",
      url: SITE_CONFIG.quantNexusLogoUrl,
    },
    description:
      "QuantNexus Technology Private Limited develops QuantZen, an autonomous agentic AI and Post-Quantum Cryptography cybersecurity platform built around Verify, Route, and Prove.",
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      ...SITE_CONFIG.address,
    },
    sameAs: [SITE_CONFIG.social.x, SITE_CONFIG.social.linkedin],
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.authors.ashish.name,
      jobTitle: SITE_CONFIG.authors.ashish.jobTitle,
      sameAs: SITE_CONFIG.authors.ashish.url,
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.domain}/#website`,
    name: "QuantZen™ by QuantNexus",
    url: `${SITE_CONFIG.domain}/`,
    publisher: { "@id": `${SITE_CONFIG.domain}/#organization` },
    inLanguage: "en",
  };
}

export function buildBreadcrumbSchema(breadcrumbs = []) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_CONFIG.domain}/`,
    },
    ...breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 2,
      name: crumb.name,
      item: buildCanonicalUrl(crumb.path),
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function buildSoftwareApplicationSchema(meta) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: meta.softwareName || "QuantZen™ Platform",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Linux, macOS, Cloud, On-Premises, Air-Gapped",
    description: meta.description,
    url: buildCanonicalUrl(meta.path),
    publisher: { "@id": `${SITE_CONFIG.domain}/#organization` },
    featureList: [
      "6-language Tree-sitter AST Cryptographic Discovery",
      "CycloneDX 1.6 Cryptographic Bill of Materials (CBOM)",
      "Fixed-Buffer Crypto-Agility Friction Analysis",
      "Key Custody Provenance & CWE-338 PRNG Detection",
      "Sandboxed Hybrid NIST PQC Migration (ML-KEM, ML-DSA, SLH-DSA)",
      "24/7 SSRF-Safe Autonomous AI Red Agent",
      "SHA-256 Hash-Chained Compliance Evidence",
    ],
  };
}

export function buildTechArticleSchema(meta) {
  const author = SITE_CONFIG.authors[meta.authorKey || "ashish"] || SITE_CONFIG.authors.ashish;
  const authorSchema =
    author["@type"] === "Organization"
      ? {
          "@type": "Organization",
          name: author.name,
          url: author.url,
        }
      : {
          "@type": "Person",
          name: author.name,
          jobTitle: author.jobTitle,
          url: author.url,
        };
  return {
    "@context": "https://schema.org",
    "@type": meta.schemaType === "Article" ? "Article" : "TechArticle",
    headline: meta.headline || meta.title,
    description: meta.description,
    url: buildCanonicalUrl(meta.path),
    image: meta.ogImage || SITE_CONFIG.defaultOgImage,
    datePublished: meta.datePublished || "2026-11-27",
    dateModified: meta.dateModified || "2026-11-27",
    inLanguage: "en",
    author: authorSchema,
    publisher: { "@id": `${SITE_CONFIG.domain}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": buildCanonicalUrl(meta.path),
    },
  };
}

export function buildWebPageSchema(meta) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${buildCanonicalUrl(meta.path)}#webpage`,
    url: buildCanonicalUrl(meta.path),
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` },
    about: { "@id": `${SITE_CONFIG.domain}/#organization` },
    inLanguage: "en",
  };
}

// FAQPage JSON-LD mirrors the visible "Frequently Asked Questions" block rendered by
// SolutionPage.jsx and ProductDetailPage.jsx. Only emit when Q&A pairs are rendered on-page.
export function buildFaqPageSchema(meta) {
  const faqs = (meta.faqs || []).filter(
    (f) => f && typeof f.q === "string" && typeof f.a === "string" && f.q.trim() && f.a.trim()
  );
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${buildCanonicalUrl(meta.path)}#faq`,
    url: buildCanonicalUrl(meta.path),
    inLanguage: "en",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a.trim(),
      },
    })),
  };
}

export function buildPageSchemas(meta) {
  const schemas = [buildOrganizationSchema(), buildWebsiteSchema(), buildWebPageSchema(meta)];
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    schemas.push(buildBreadcrumbSchema(meta.breadcrumbs));
  }
  if (meta.schemaType === "SoftwareApplication") {
    schemas.push(buildSoftwareApplicationSchema(meta));
  }
  if (meta.schemaType === "TechArticle" || meta.schemaType === "Article") {
    schemas.push(buildTechArticleSchema(meta));
  }
  if (meta.schemaType === "Person") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Person",
      name: SITE_CONFIG.authors.ashish.name,
      jobTitle: SITE_CONFIG.authors.ashish.jobTitle,
      url: SITE_CONFIG.authors.ashish.url,
      worksFor: { "@id": `${SITE_CONFIG.domain}/#organization` },
    });
  }
  const faqSchema = buildFaqPageSchema(meta);
  if (faqSchema) {
    schemas.push(faqSchema);
  }
  return schemas;
}

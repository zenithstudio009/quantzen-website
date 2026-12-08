import { useEffect } from "react";
import { buildCanonicalUrl, buildPageSchemas } from "../seo/schema";
import { SITE_CONFIG } from "../seo/siteConfig";

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertSchemaScripts(schemas) {
  const existing = document.querySelectorAll('script[data-qz-schema="true"]');
  existing.forEach((node) => node.remove());
  schemas.forEach((schema) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-qz-schema", "true");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export default function PageMeta({
  title,
  description,
  path = "/",
  ogType = "website",
  ogImage,
  noindex = false,
  breadcrumbs = [],
  schemaType = "WebPage",
  authorKey = "ashish",
  datePublished,
  dateModified,
  headline,
  exactTitle = false,
  faqs,
}) {
  useEffect(() => {
    const fullTitle = exactTitle
      ? title
      : title
      ? `${title} | QuantZen™ by QuantNexus`
      : "Post Quantum Cryptography & Agentic AI Platform | QuantZen";
    const desc =
      description ||
      "Discover cryptographic risks, assess quantum readiness and plan PQC migration with QuantZen's agentic AI cybersecurity and cryptographic intelligence platform.";
    const canonical = buildCanonicalUrl(path);
    const robotsValue = noindex ? "noindex, nofollow" : "index, follow";
    const resolvedOgImage = ogImage || SITE_CONFIG.defaultOgImage;

    document.title = fullTitle;
    upsertCanonical(canonical);
    upsertMeta("name", "description", desc);
    upsertMeta("name", "robots", robotsValue);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:image", resolvedOgImage);
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", desc);
    upsertMeta("name", "twitter:image", resolvedOgImage);

    const schemas = buildPageSchemas({
      title: fullTitle,
      description: desc,
      path,
      ogImage: resolvedOgImage,
      breadcrumbs,
      schemaType,
      authorKey,
      datePublished,
      dateModified,
      headline,
      faqs,
    });
    upsertSchemaScripts(schemas);
  }, [
    title,
    description,
    path,
    ogType,
    ogImage,
    noindex,
    breadcrumbs,
    schemaType,
    authorKey,
    datePublished,
    dateModified,
    headline,
    exactTitle,
    faqs,
  ]);

  return null;
}

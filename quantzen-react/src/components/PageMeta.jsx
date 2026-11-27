import { useEffect } from "react";

const DEFAULT_TITLE =
  "QuantZen™ | The Post-Quantum Cryptography and Autonomous AI Intelligence Cybersecurity Platform";
const DEFAULT_DESCRIPTION =
  "QuantZen™ by QuantNexus Technology Private Limited unifies cryptographic discovery (CycloneDX CBOM), crypto-agility analysis, sandboxed NIST PQC migration, and autonomous AI security intelligence.";

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute("content", content);
  }
}

export default function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — QuantZen™ by QuantNexus` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;

    document.title = fullTitle;
    setMetaContent('meta[name="description"]', desc);
    setMetaContent('meta[property="og:title"]', fullTitle);
    setMetaContent('meta[property="og:description"]', desc);
    setMetaContent('meta[name="twitter:title"]', fullTitle);
    setMetaContent('meta[name="twitter:description"]', desc);
  }, [title, description]);

  return null;
}

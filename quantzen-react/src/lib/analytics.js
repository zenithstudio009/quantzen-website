const CONSENT_STORAGE_KEY = "qz_analytics_consent_v1";

export function getAnalyticsConsent() {
  if (typeof window === "undefined") return "unset";
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) || "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    if (value === "granted") {
      initAnalytics();
    }
  } catch {
    // Ignore storage restriction errors in private browsing modes
  }
}

export function initAnalytics() {
  if (typeof window === "undefined") return;
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId || getAnalyticsConsent() !== "granted") return;
  if (window.__qzGaInitialized) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
  window.__qzGaInitialized = true;
}

/**
 * Fires privacy-safe conversion or engagement events only after consent.
 * Never pass PII (emails, names, organization text, or source code) in params.
 */
export function trackEvent(eventName, safeParams = {}) {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }
}

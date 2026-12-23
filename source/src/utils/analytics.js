/**
 * Lightweight Google Analytics 4 & UTM campaign attribution helper.
 * Active only when VITE_GA_MEASUREMENT_ID is set at build time; otherwise no-ops
 * with zero third-party network overhead.
 */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '';
const UTM_STORAGE_KEY = 'easc_utm_attribution';

const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

let gaInitialized = false;

export function captureUtmParameters() {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const captured = {};
    let hasUtm = false;

    for (const key of UTM_PARAMS) {
      const val = params.get(key);
      if (val) {
        captured[key] = val.slice(0, 120);
        hasUtm = true;
      }
    }

    if (hasUtm) {
      captured.landing_path = window.location.pathname;
      captured.captured_at = new Date().toISOString();
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }

    const existing = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return existing ? JSON.parse(existing) : null;
  } catch {
    return null;
  }
}

export function getStoredUtmParameters() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined' || !GA_ID || gaInitialized) return;
  if (!/^G-[A-Z0-9]+$/i.test(GA_ID)) return;

  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    send_page_view: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path, title) {
  const utm = captureUtmParameters();
  if (typeof window === 'undefined' || !GA_ID || typeof window.gtag !== 'function') return;

  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
    ...(utm ? { campaign_source: utm.utm_source, campaign_medium: utm.utm_medium, campaign_name: utm.utm_campaign } : {}),
  });
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || !GA_ID || typeof window.gtag !== 'function') return;
  const utm = getStoredUtmParameters();
  window.gtag('event', eventName, {
    ...params,
    ...(utm?.utm_source ? { utm_source: utm.utm_source, utm_campaign: utm.utm_campaign } : {}),
  });
}

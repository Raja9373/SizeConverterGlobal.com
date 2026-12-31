/**
 * Opt-in, zero-cookie-by-default GA4 hook.
 * Stays 100% dormant unless the site owner explicitly sets VITE_GA4_MEASUREMENT_ID
 * (e.g., G-XXXXXXXXXX) in their deployment environment variables.
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function getGa4Id(): string {
  return (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '';
}

export function initAnalytics(): void {
  const id = getGa4Id();
  if (!id || initialized || typeof window === 'undefined' || !/^G-[A-Z0-9]+$/i.test(id)) {
    return;
  }
  initialized = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true, send_page_view: false });
}

export function trackPageView(pagePath: string, title: string): void {
  if (!initialized || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: title,
    page_location: window.location.href,
  });
}

export function trackConversionEvent(name: string, params?: Record<string, string | number>): void {
  if (!initialized || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params ?? {});
}

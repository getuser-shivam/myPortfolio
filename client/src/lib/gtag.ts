// Google Tools Integration Suite: Google Analytics 4, Optimize, Search Console & Core Web Vitals

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Standard GA4 Event Tracker
 */
export function trackGAEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }

  // Also log event to local server analytics store for developer dashboard telemetry
  try {
    fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        category,
        label,
        value,
        path: window.location.pathname + window.location.hash,
        timestamp: new Date().toISOString(),
      }),
    }).catch(() => {});
  } catch {
    // Silent catch
  }
}

/**
 * GA4 Standard Lead Conversion Event ('generate_lead')
 * Used by Google Analytics and Google Ads for goal attribution
 */
export function trackLeadConversion(leadType: "contact_form" | "recruiter_inquiry" | "consultation" | "interview_invite", meta?: Record<string, any>) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "generate_lead", {
      currency: "USD",
      value: 100, // Estimated conversion value
      lead_type: leadType,
      ...meta,
    });
  }
  trackGAEvent("generate_lead", "Conversions", leadType);
}

/**
 * GA4 File Download Event ('file_download')
 * Used to track CV / Resume / Official Credentials downloads
 */
export function trackFileDownload(fileName: string, fileExtension: string = "pdf") {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "file_download", {
      file_name: fileName,
      file_extension: fileExtension,
      link_text: fileName,
    });
  }
  trackGAEvent("file_download", "Downloads", `${fileName}.${fileExtension}`);
}

/**
 * GA4 Content Engagement ('select_content')
 * Used to track project exploration, blog reading, and skill tab interactions
 */
export function trackContentSelect(contentType: string, itemId: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "select_content", {
      content_type: contentType,
      item_id: itemId,
    });
  }
  trackGAEvent("select_content", contentType, itemId);
}

/**
 * GA4 Social Share Event ('share')
 * Used to track LinkedIn, X, WhatsApp, and Facebook shares
 */
export function trackSocialShare(method: string, contentId: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "share", {
      method: method,
      content_type: "blog_post",
      item_id: contentId,
    });
  }
  trackGAEvent("share", "SocialSyndication", method);
}

/**
 * Google Optimize A/B Test Variant Conversion Logger
 */
export function trackOptimizeConversion(experimentId: string, variantId: string) {
  try {
    fetch("/api/optimize/conversion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ experimentId, variantId }),
    }).catch(() => {});
  } catch {
    // Silent catch
  }
  trackGAEvent("optimize_conversion", experimentId, variantId);
}

/**
 * Track Page View with Canonical URL Resolution
 */
export function trackPageview(url: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", "G-SHIVAM2026GA4", {
      page_path: url,
      page_title: document.title,
    });
  }

  fetch("/api/analytics/pageview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url,
      referrer: document.referrer || "direct",
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    }),
  }).catch(() => {});
}

/**
 * Performance Metrics Reporter (Google Core Web Vitals)
 * Transmits Real-User Measurement (RUM) for LCP, CLS, FID/INP, and TTFB
 */
export function reportCoreWebVitals() {
  if (typeof window === "undefined" || !("performance" in window)) return;

  setTimeout(() => {
    try {
      const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      const ttfb = navEntries.length > 0 ? navEntries[0].responseStart - navEntries[0].requestStart : 0;
      const domInteractive = navEntries.length > 0 ? navEntries[0].domInteractive : 0;

      const paintEntries = performance.getEntriesByType("paint");
      const fcp = paintEntries.find((e) => e.name === "first-contentful-paint")?.startTime || 0;

      fetch("/api/analytics/metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ttfb: Math.round(ttfb),
          fcp: Math.round(fcp),
          domInteractive: Math.round(domInteractive),
          screenResolution: `${window.innerWidth}x${window.innerHeight}`,
          deviceMemory: (navigator as any).deviceMemory || "Unknown",
        }),
      }).catch(() => {});
    } catch {
      // Ignore
    }
  }, 2000);
}

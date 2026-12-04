export const ANALYTICS_CONSENT_KEY = "bbm-analytics-consent";

export function hasAnalyticsConsent() {
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

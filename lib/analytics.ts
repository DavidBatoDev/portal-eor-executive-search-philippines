import { SITE_NAME } from "@/lib/seo";

/**
 * The one way this site reports a conversion. Pushes to Google Tag Manager's
 * dataLayer; GTM turns each event into a GA4 event and, for key events, a
 * Google Ads conversion. The event names and their GTM/GA4 setup are listed in
 * docs/tracking.md: add a name there (and in GTM) before using a new one.
 *
 * Never pass personal data (names, emails, phone numbers, company names,
 * message or chat text). With no NEXT_PUBLIC_GTM_ID set, nothing reads the
 * dataLayer and nothing leaves the page.
 */
export type TrackEvent =
  | "generate_lead"
  | "book_meeting"
  | "chat_start"
  | "click_call"
  | "click_email"
  | "click_messenger"
  | "form_error";

export type TrackParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: TrackEvent, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, site_brand: SITE_NAME, ...params });
}

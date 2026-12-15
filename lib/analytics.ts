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

/**
 * Every parameter GTM maps onto a GA4 event. GTM's data layer keeps the last value
 * pushed for each key, so an event that leaves one out would inherit it from the
 * event before (a lead after a failed submit would carry error_type). Each push
 * clears them all first.
 */
const EVENT_PARAMS = ["form_name", "method", "error_type", "job_title", "job_brand", "from_listing", "link_url"] as const;
const CLEARED = Object.fromEntries(EVENT_PARAMS.map((key) => [key, undefined]));

export function track(event: TrackEvent, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, site_brand: SITE_NAME, ...CLEARED, ...params });
}

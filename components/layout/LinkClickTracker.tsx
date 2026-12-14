"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Reports every tel:, mailto: and Messenger (m.me / messenger.com) link click
 * on the site, from one capture-phase listener on the document. Mounted once in
 * the root layout. A new contact link needs nothing more than a plain href; a
 * custom click handler that stops the event would hide it from here.
 */
export function LinkClickTracker() {
  useEffect(() => {
    function onClick(ev: MouseEvent) {
      const target = ev.target as Element | null;
      const link = target?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("click_call", { link_url: href });
      else if (href.startsWith("mailto:"))
        track("click_email", { link_url: href.split("?")[0] });
      else if (/^https?:\/\/(m\.me|(www\.)?messenger\.com)\//.test(href))
        track("click_messenger", { link_url: href });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

import type { Metadata } from "next";
import { LegalSection } from "@/components/sections/legal/LegalSection";
import { Footer } from "@/components/layout/Footer";
import { meta, hero, sections, contactInfo } from "@/lib/content/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/privacy",
});

/**
 * UPDATED 2026-12-14: Google Tag Manager, Google Analytics 4 and Google Ads
 * conversion tracking added for advertising (app/layout.tsx, lib/analytics.ts,
 * docs/tracking.md). Section 8, "Cookies and Analytics" (lib/content/privacy.ts),
 * discloses them, as the Google Analytics and Google Ads terms require. Events
 * never carry form or chat contents. Update this page, and LAST_UPDATED, the
 * day a new tag, event parameter or vendor is added in GTM.
 */
const LAST_UPDATED = "December 14, 2026";

export default function PrivacyPage() {
  return (
    <>
      <main>
        <LegalSection
          hero={hero}
          sections={sections}
          contactInfo={contactInfo}
          updated={LAST_UPDATED}
        />
      </main>
      <Footer />
    </>
  );
}

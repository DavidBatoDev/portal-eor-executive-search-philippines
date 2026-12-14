# Tracking

Google Tag Manager loads in `app/layout.tsx` when `NEXT_PUBLIC_GTM_ID` is set. It is inlined at
build time, so it must be set in the production environment before the build. Leave it unset in
`.env.local` and preview deployments so test traffic never reaches Google Analytics or Google Ads.
GTM sends page views and the events below to Google Analytics 4. The key events are imported into
Google Ads as conversions.

The site code never talks to GA4 or Ads directly. It pushes events to `window.dataLayer` through
`track()` in `lib/analytics.ts`. Tags, triggers and conversions live in GTM.

| Site | GTM container | GA4 property |
|---|---|---|
| www.e-portal.global | `GTM-5BC2KM4X` | `G-XXXXXXXXXX` (fill in) |

## Events

Every event also carries `site_brand` (`SITE_NAME` from `lib/seo.ts`, "Portal Philippines").

| Event | Fired from | Parameters | GA4 key event / Ads conversion |
|---|---|---|---|
| `generate_lead` | `components/sections/contact/ContactSection.tsx` (`/contact`), after `/api/contact` succeeds | `form_name: "contact"`, `service` (the chosen option) | Yes |
| `generate_lead` | `components/sections/shared/InquiryForm.tsx` on submit (see note below) | `form_name: "inquiry"`, `form_id` | Yes |
| `book_meeting` | `components/sections/book-a-meeting/BookingForm.tsx` (`/book-a-meeting`), after `/api/book-a-meeting` succeeds | `form_name: "book_a_meeting"` | Yes |
| `chat_start` | `components/chat/ChatWidget.tsx`, the first message a visitor sends in a browser session | `form_name: "chat"` | Optional |
| `click_call` | any `tel:` link (`components/layout/LinkClickTracker.tsx`) | `link_url` | Yes |
| `click_email` | any `mailto:` link | `link_url` (address only, no subject/body) | No |
| `click_messenger` | any `m.me` / `messenger.com` link (none on the site yet) | `link_url` | No |
| `form_error` | validation failure, network error or failed API reply in the contact and booking forms; a failed chat reply | `form_name`, `error_type: "validation" \| "network" \| "send_failed"`, `status` (HTTP status, send failures only) | No |

**InquiryForm and Worksheet send nothing.** `InquiryForm` (and
`components/sections/manpower-solutions/Worksheet.tsx`) only show a thank-you message: their
contents are not sent anywhere, and neither is mounted on any page today. Before mounting one,
wire it to an API route and fire the event after a successful response, or every click counts as
a lead in Google Ads.

## Rules

- A new form, dialog or conversion step calls `track()` on success with a `form_name`, and fires
  `form_error` on failure. Forms built on `hooks/useFormState.ts` pass `onInvalid` for validation
  failures. `npm run check:tracking` (`scripts/check-tracking.mjs`) fails if a `*Form.tsx` under
  `components/`, or the chat widget, has no `track(` call.
- A new event name goes in `TrackEvent` (`lib/analytics.ts`) and in the table above. It also needs
  a matching Custom Event trigger and GA4 Event tag in GTM. If it is a conversion, mark it as a key
  event in GA4 and import it into Ads. Say so in the PR.
- Never send personal data: no names, emails, phone numbers, company names, messages or chat text.
  Google's terms forbid it.
- Contact links stay plain `tel:` / `mailto:` / `m.me` hrefs. The shared listener catches them.
- New pages need nothing: GTM page views come from the root layout.
- Anything new collected means updating `/privacy` (section 8 in `lib/content/privacy.ts`, and
  `LAST_UPDATED` in `app/privacy/page.tsx`).

## Checking it

1. Put `NEXT_PUBLIC_GTM_ID=GTM-5BC2KM4X` in `.env.local` and run `npm run dev`.
2. In GTM, click Preview, enter the local URL, and send each form, tap a phone link, and so on.
   Each event should appear with its tag fired. Remove the ID from `.env.local` afterwards.
3. GA4 > Admin > DebugView shows the same events arriving.

Without GTM, run `window.dataLayer` in the browser console after an action to see what was pushed.

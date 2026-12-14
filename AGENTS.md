<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Tracking

Google Ads spend depends on this, so a form that is not tracked is a bug. Full details: `docs/tracking.md`.

- **Every new form, dialog or conversion step calls `track()` from `lib/analytics.ts`** on success,
  with a `form_name`, and fires `form_error` on failure (forms on `hooks/useFormState.ts` use
  `onInvalid` for validation). `npm run check:tracking` fails on a `*Form.tsx` under `components/`,
  or the chat widget, with no `track(` call.
- **A new event name** goes in `TrackEvent` and the table in `docs/tracking.md`. It also needs a
  GTM trigger and GA4 tag, plus a GA4 key event and Ads conversion if it is one. List that GTM work
  in the PR: the code alone does nothing.
- **Never put personal data in the dataLayer**: no names, emails, phone numbers, company names,
  messages or chat text.
- **Contact links stay plain `tel:` / `mailto:` / `m.me` hrefs.** `LinkClickTracker` reports them
  from one listener; a handler that stops the click hides it.
- **New pages need nothing**: page views come from GTM in `app/layout.tsx`, which loads only when
  `NEXT_PUBLIC_GTM_ID` is set (production must set `GTM-5BC2KM4X`). Never give a page a second
  root layout, and never hard-code the container ID again.
- **Collect something new, update `/privacy`.** Section 8, "Cookies and Analytics"
  (`lib/content/privacy.ts`), must match what GTM actually loads; bump `LAST_UPDATED` in
  `app/privacy/page.tsx`.

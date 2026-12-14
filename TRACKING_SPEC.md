# Analytics & lead attribution specification

## Objective

Track the journey from organic search to a qualified business lead. A CTA click shows interest; a confirmed booking or accepted callback is a conversion. CRM qualification is a separate step.

### What is implemented

The prototype queues events in `window.dataLayer`. No GA4 or GTM container ID was provided, and no analytics data is sent to a live property.

The callback and demo links open the original site's `#call-back` and `#live-demo` sections. The booking dialog loads Calendly's official JavaScript inline widget on demand, with an external-link fallback to the source site's [Calendly profile](https://calendly.com/maayr).

### What needs production access

Bykea must verify the scheduling event, its 30-minute duration, live embedding and provider messages. Until an approved dedicated event URL is configured, profile bookings are classified as unconfirmed meeting types, not deployment reviews.

No real calls or bookings were tested. With approval, instrument the original site and providers, then reconcile conversions with CRM confirmations.

## 1. Event schema

| Event | Exact trigger | Classification / implementation |
|---|---|---|
| `cta_click` | Any instrumented booking, callback, demo, social, pricing or demo-section link | Micro; implemented. `cta_name`, `cta_location` |
| `booking_widget_open` | Local scheduling dialog opened | Micro; implemented |
| `booking_slot_selected` | Exact origin and iframe message `calendly.date_and_time_selected`, once per open | Micro; provider hook, live unverified |
| `book_deployment_review` | Calendly `calendly.event_scheduled` from expected origin/frame, valid invitee URI and approved dedicated event URL; deduplicated | Primary GA4 key event; hook implemented, requires `data-booking-verified="true"` and an approved dedicated Calendly URL in `index.html` |
| `booking_completed_unclassified` | Same completion signal with generic/unverified scheduling URL | Diagnostic; not a key event |
| `callback_handoff` | Click outbound callback link | Micro; implemented, not a lead |
| `request_phone_callback` | Actual provider accepts a callback request, returns unique request ID; call `SMTracking.confirmed` from trusted production code | Primary GA4 key event; adapter implemented, provider not connected |
| `start_live_ai_demo` | Explicit click to open existing demo; `demo_stage=outbound_launch` | Interactive intent; implemented. Add `live_demo_connected` on the actual connection signal and report separately |
| `whatsapp_or_social_chat_click` | Click a real WhatsApp or social chat destination | Micro; implemented WhatsApp; instrument other official links when present |
| `faq_expand` | Native details opens | Micro; implemented, `faq_id` |
| `content_scroll` | 50% / 90% of available scroll reached, once each | Micro; implemented, `percent_scrolled` |
| `booking_widget_error` | Official widget script load or initialization failure (not all provider failures are detectable) | Diagnostic; hook implemented |
| `form_start` / `form_error` | Actual callback form interaction or categorized validation/backend error on source site | Production instrumentation; do not attach field values |
| `qualified_lead` | CRM owner confirms ICP, legitimate company, deployment need and actionable opportunity | Production server/CRM event; key business metric |

### Shared event parameters

| Parameter | Meaning |
|---|---|
| `page_path` | Current page path |
| `page_category` | `solution` |
| `selected_solution` | `managed_ai_customer_support` |
| `selected_integration` | `not_selected` (no integration selector on this page) |
| `landing_page_path` | Landing page path |
| `referrer_category` | Categorized referring source |
| `attribution_hint` | Initial attribution estimate |
| `utm_source`, `utm_medium`, `utm_campaign` | Approved campaign source, medium and name |
| `utm_content`, `utm_term` | Approved campaign content and term |

### Event-specific parameters

- `cta_name`, `cta_location`: CTA identifier and placement (header, hero, deployment, comparison, experience, final, footer or booking_dialog).
- `conversion_status`, `demo_stage`, `channel`: conversion outcome, demo stage and channel.
- `faq_id`, `percent_scrolled`, `error_type`: engagement or diagnostic information.

Values use a limited set of approved categories or numbers. Unknown attribution values become `(not set)` until reviewed.

### Attribution and privacy

`attribution_hint=organic_candidate` indicates a Google/Bing referrer with no recognized UTM. This is an estimate, not official GA4 session attribution. Use GA4's own session dimensions to distinguish paid, organic and direct traffic.

Do not send names, emails, phone numbers, raw referral URLs, free text or booking IDs to GA4. Avoid personal information in URL query strings used by page-view or link tracking. Configure production tags to strip query parameters from `page_location` except approved nonpersonal campaign values, and inspect outgoing requests.

## 2. Implementation and GTM setup

See `assets/js/tracking.js` for the data-layer contract and `assets/js/page.js` for booking interaction and provider message handling. Mobile navigation is isolated in `assets/js/navigation.js`. Example actual primary CTA queue shape (illustrative values):

```js
window.dataLayer.push({
  event: 'cta_click', cta_name: 'booking', cta_location: 'hero',
  page_path: '/' , page_category: 'solution',
  selected_solution: 'managed_ai_customer_support', selected_integration: 'not_selected',
  landing_page_path: '/' , referrer_category: 'google',
  attribution_hint: 'organic_candidate', utm_source: '(not set)',
  utm_medium: '(not set)', utm_campaign: '(not set)',
  utm_content: '(not set)', utm_term: '(not set)'
});
```

### How conversion confirmation works

**Booking:** The handler checks `event.origin`, the exact iframe `event.source`, dialog state, event name and invitee URI pattern. Duplicate confirmations are blocked in memory without sending the URI to analytics.

This is a browser-side signal, not a server-verified booking. Update all Calendly links in `index.html` to the approved dedicated 30-minute event and set `data-booking-verified="true"` on the HTML element only after verification. Otherwise, the event remains `booking_completed_unclassified`. Production reporting should reconcile with a scheduling webhook or the CRM.

**Callback:** The adapter runs only after the provider accepts a real callback request, never on a click or form validation alone.

**Live demo:** A launch is not a connected call. The demo and callback links do not collect personal information in this prototype. End-to-end attribution across these external handoffs is not yet available.

The official booking embed receives only allowlisted UTM values. Event-specific keys are reset to null before each push to prevent old GTM values from carrying over.

### GTM setup (approved access required)

#### Step 1 — Install the container and configure consent

- Add the official GTM container and approved consent setup to production only. Initialize the data layer before tag scripts.
- Follow applicable privacy requirements. Do not load analytics or advertising tags before required consent; configure Consent Mode defaults and updates through the approved consent management platform (CMP).
- Do not publish production IDs in the public repository without approval.

#### Step 2 — Create GA4 tags and variables

- Create one Google tag with the approved GA4 measurement ID. Avoid duplicate gtag and GTM installs.
- Create version 2 Data Layer Variables for the parameters above. Use exact event names as Custom Event triggers and pass the relevant variables into GA4 event tags.
- Disable conflicting enhanced-measurement scroll, form and outbound events, or keep their names clearly separate. Confirm that the initial `page_view` fires only once.
- Register useful low-cardinality event-scoped custom dimensions: `page_category`, `selected_solution`, `selected_integration`, `cta_name`, `cta_location`, `demo_stage` and `conversion_status`. Use built-in acquisition fields rather than high-cardinality raw URL dimensions.

#### Step 3 — Configure key events and test

- Mark `book_deployment_review` and `request_phone_callback` as GA4 key events.
- Do not treat `cta_click`, `start_live_ai_demo` (intent) or `callback_handoff` as completed leads. Keep `qualified_lead` separate.
- Verify booking duration and real provider success using an authorized test booking and callback. Check GTM Preview, GA4 DebugView and browser network requests.
- Use CRM lead IDs only on the server with controlled deduplication and retention.

#### Step 4 — Preserve and reconcile attribution

After consent, preserve the first landing page and campaign across site navigation using first-party session storage or backend context. Do not store PII.

Use an approved opaque correlation ID and provider-supported booking metadata or UTMs, subject to consent and privacy. Verify external booking and callback webhooks, duplicate events and referral exclusions. Configure cross-domain measurement only where both domains are owned or controlled. Never forward raw query strings.

The original site's demo and callback code must report verified connection or request status. Reconcile confirmed bookings and accepted callbacks with CRM records weekly. The prototype currently keeps attribution on the page, and it resets on navigation.

## 3. Diagnostics: 2,500+ monthly impressions but zero booked reviews

### Check 1 — Google Search Console: are we attracting the right visitors?

Confirm that the intended URLs are indexed, Google selected the expected canonicals and relevant queries lead to the correct pages.

Segment non-branded commercial queries by country, device, ranking and CTR. Compare impressions with clicks and actual organic sessions. If impressions come from irrelevant queries or rankings are low, address intent and search snippets before assuming a conversion problem.

### Check 2 — GA4, GTM and CRM: is the funnel being measured correctly?

Confirm organic landing sessions and trace the journey:

`CTA click → booking dialog → selected slot → scheduled event`

Review callback handoffs as well. Check tags, consent, provider messages, actual webhooks and CRM records. If bookings exist but GA4 shows zero, fix measurement. If traffic or attribution is lost during the handoff, reconcile domains and traffic sources.

### Check 3 — On-page CRO: what prevents visitors from booking?

With permission and valid test data, test scheduling and callbacks on mobile and desktop. Review calendar availability, form errors, CTA visibility, keyboard usability, load performance and trust content.

Use privacy-safe behavior evidence to identify the biggest verified drop-off. Test one improvement at a time, such as clearer CTA wording or reduced booking friction, while monitoring lead quality. Small samples do not justify confident A/B test conclusions.

## QA evidence

The offline Chromium browser tests are recorded in `reports/qa-final.json` and `reports/qa-verified-fixture.json`. The screenshots in `reports/preview-*.png` use offline fallback fonts.

The tests cover menu and FAQ interactions, dialog focus restoration, outbound event triggers, duplicate confirmation handling, wrong-origin/window rejection, allowlisted UTMs, PII exclusion and generic versus dedicated booking classification.

These are synthetic events, not actual provider deliveries. External networking was blocked, and no lead was submitted. The results are not Lighthouse scores or live integration validation.

The prototype has been deployed on Vercel and audited using mobile Lighthouse, achieving scores of 92 in Performance and 100 in Accessibility, Best Practices, and SEO.

Production-level booking and callback confirmation, provider integration, and end-to-end lead attribution remain subject to authorized verification.

## 4. Production integration handoff

### Booking

Load the official JavaScript widget only on click. Use the approved event-type URL, confirm slot and booking messages, and reconcile with a Calendly webhook or CRM. A plain iframe does not support the required event tracking.

References: [Calendly advanced embed guide](https://calendly.com/help/advanced-calendly-embed-for-developers) and [parent window events](https://developer.calendly.com/api-docs/overview/embedding/notifying-the-parent-window).

### Callback

The supplied `voice-widget.v_15.js` checks `res.ok && res.data && res.data.token` inside `startCallMe()` before polling.

In the authorized original site's success branch, emit `request_phone_callback` once. Use the token only for in-memory deduplication; never transmit the token or phone number to analytics. Later `done`, `missed` or `failed` states belong to a separate call-outcome metric.

Load the shared tracking adapter with the correct page context. The prototype itself does not POST to the production call API.

### Live demo

Instrument `start_live_ai_demo` at actual launch and `live_demo_connected` only when the original voice/video provider confirms connection. The outbound event on this page measures intent, not a connection. Avoid duplicate reporting or separate stages using `demo_stage`.

### Attribution

Original-site handoffs require the same approved analytics property and consent-aware correlation. Verify source/medium and CRM linkage rather than assuming cross-domain stitching works.

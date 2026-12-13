# Quality Assurance Report

**Scope:** Pre-deployment checks for the interview prototype.

## 1. Verified locally

The single-page static source was checked in both offline browser test configurations. The original shared CSS and icon renderer are unchanged.

| Check | Result |
|---|---|
| Responsive layout | Both the default preview and dedicated-booking/indexable test fixture passed at 320, 390, 768 and 1440px. |
| Browser stability | No uncaught JavaScript errors, horizontal overflow or broken decoded images in the harness. |
| Layout shift | Observed initial CLS of 0 in the offline test. Not a Lighthouse result. |
| Interactions | Native FAQs, mobile menu, Escape dismissal and booking-dialog focus restoration passed. |
| Lead tracking | Clicks do not emit primary lead events. Synthetic confirmations are deduplicated, reject wrong origins/sources and distinguish generic from dedicated bookings. |
| Attribution and privacy | Approved campaign values reach the mocked scheduler; unapproved values, invitee identifiers and callback dedupe identifiers are excluded from the data layer. |

### Static SEO and accessibility checks

The tests verified:

- One H1, required semantic landmarks, unique IDs and valid fragment links.
- Local assets and image alt text/dimensions.
- Parseable JSON-LD containing all four required types, with visible FAQs matching the schema.
- Matching canonical, Open Graph and sitemap URLs, plus the expected robots mode.

### Test evidence

- [Default preview test results](reports/qa-final.json)
- [Dedicated-booking fixture results](reports/qa-verified-fixture.json)
- [Desktop preview](reports/preview-1440.png) and [mobile preview](reports/preview-390.png)

Reproduce using `python scripts/qa-final.py` (see [README](README.md)).

### Test limitations

Direct file and HTTP browser navigation were blocked by the sandbox policy. Relative asset paths were checked on disk; the browser checks use the offline inline harness. Verify normal browser loading on your own computer before deployment.

The harness uses local assets inlined into an offline browser document and synthetic provider messages. External fonts and live provider responses were not tested. The separate fixture uses a fake scheduling URL purely for testing and is not present in the final preview page.

## 2. Pending live checks

These checks require the candidate or product owner's access. They are not marked as completed.

| Check | Acceptance |
|---|---|
| Live website inspection | Confirm product URLs, canonical coverage, existing sitemap/robots, partner claims and correct scheduling event. Live fetch attempts were unsuccessful. |
| Public deployment | Approved GitHub assets, public URL without login, HTTPS 200 and correct stable canonical. |
| Booking/callback/demo | Approved test booking and callback; real demo connection; verify provider events and cross-domain attribution. Generic scheduling profile is not treated as a specific 30-minute review. |
| GTM/GA4 | Use approved property, consent setup, exact event tags and DebugView; no PII; reconcile leads with CRM. |
| Schema validator | Validate actual deployed JSON-LD; FAQ eligibility is not guaranteed. |
| Mobile Lighthouse | 90+ in Performance, Accessibility, Best Practices, SEO and CLS 0; export real report. No score is claimed. |

## 3. Indexing before deployment

The default page is noindex to protect the company's live website. Configure the real HTTPS URL in the HTML and sitemap before publication. For an authorized indexable assessment, change the robots meta tag to `index, follow` and advertise the sitemap in robots.txt before auditing.

Do not publish a competing indexed duplicate without permission.

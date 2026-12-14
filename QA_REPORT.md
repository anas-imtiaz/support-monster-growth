# Quality Assurance Report

**Scope:** Local testing, public deployment, mobile Lighthouse evaluation, and remaining production verification requirements for the interview prototype.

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

Direct file and HTTP browser navigation were blocked by the sandbox policy. Relative asset paths were checked on disk; the browser checks use the offline inline harness. The prototype is now publicly deployed on Vercel. Local offline test results are separate from live deployment and provider verification.

The harness uses local assets inlined into an offline browser document and synthetic provider messages. External fonts and live provider responses were not tested. The separate fixture uses a fake scheduling URL purely for testing and is not present in the final preview page.

## 2. Deployment and Live Verification

| Check | Status |
|---|---|
| Public GitHub repository | Completed |
| Public Vercel deployment | Completed |
| Canonical and Open Graph URLs | Updated to the deployment URL |
| Robots.txt and sitemap.xml | Configured |
| Structured data | Included; deployed validation as reported in the submission |
| CTA interactions | Tested |
| UTM attribution | Tested |
| Original website inspection | Live access could not be verified during the initial audit |
| Booking and callback confirmation | Requires authorized provider-level verification |
| Production GTM/GA4 | Requires approved account access |
| CRM lead qualification | Requires production integration |

### Mobile Lighthouse Results

| Category | Score |
|---|---:|
| Performance | 92/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

All four categories meet the assignment's minimum Lighthouse score requirement of 90.

The Lighthouse report is provided separately with the case study submission.

## 3. Deployment and Indexing

The prototype is publicly deployed at:

https://support-monster-growth.vercel.app/

The canonical URL, Open Graph metadata, and XML sitemap reference the public deployment URL.

This website is an independent assessment prototype. Search engine indexing and production integration remain subject to Bykea's authorization.

Do not submit a competing prototype to search engines without permission.
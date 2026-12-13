# Support.Monster — Technical Web Growth Engineer Case Study

## Project overview

This project proposes a new commercial service page for Managed AI Customer Support at `/managed-ai-customer-support/`.

The page is based on the supplied website snapshot and Google Search Console (GSC) export. It uses Support.Monster's existing dark theme, logo, navigation, footer and icon renderer, with a page-specific stylesheet and vanilla JavaScript.

The source uses one readable, semantic HTML document with separate CSS, JavaScript and image folders. It is served directly as static HTML; no build step or frontend framework is required. Relevant original-site URLs are retained. The package does not include backend secrets, raw GSC files, font files or production GTM IDs.

This is an independent interview prototype, not an official production release.

## Deliverables

- [Growth plan](GROWTH_PLAN.md) — GSC diagnosis, 90-day SEO roadmap, programmatic SEO and AEO/E-E-A-T strategy.
- [Tracking specification](TRACKING_SPEC.md) — event definitions, implementation, attribution and diagnostic checks.
- [QA report](QA_REPORT.md) — local test results and remaining live verification.

## Preview locally (Windows / macOS)

Open `index.html` directly in Chrome, or use VS Code / Cursor Live Server. For a local HTTP server, open a terminal in this folder and run:

```bash
python -m http.server 8080
```

Open [https://support-monster-growth.vercel.app/](https://support-monster-growth.vercel.app/). No npm installation or build is needed. Internet access is required for Google Fonts and external product experiences. Screenshots are offline previews with fallback fonts.

## Deploy to Vercel

1. Confirm permission to publish the supplied assets, brand and summarized GSC findings. Do not publish raw CSVs or credentials.
2. Push the contents of this folder to a public GitHub repository, then import it into Vercel.
3. Set Framework Preset to **Other**, Root Directory to the repository root, leave Build Command empty, and use `.` as Output Directory (the folder containing index.html). No install command is needed.
4. Once the real public HTTPS URL is known, replace `https://support-monster-growth.vercel.app` in `index.html` and `sitemap.xml` with the deployment origin, commit and redeploy. The assessment page lives at `/`; its proposed production path remains `/managed-ai-customer-support/`.
5. Keep `noindex, follow` by default to avoid a competing indexed prototype. If Bykea authorizes an indexable assessment, change the robots meta tag in `index.html` to `index, follow` and append `Sitemap: https://YOUR-DOMAIN/sitemap.xml` to `robots.txt`, using the real domain. This affects Lighthouse SEO. Do not submit the preview sitemap to search engines without approval.
6. For an approved dedicated 30-minute Calendly event, update all `https://calendly.com/maayr` links in `index.html` to the verified event URL and change `data-booking-verified="false"` to `true` on the HTML element. Otherwise retain the generic classification.

For production integration, update the page URL and schema to `https://support.monster/managed-ai-customer-support/` and merge the sitemap and robots rules into the existing website. Do not overwrite their site-wide files.

## Verification before submission

### Public URL and technical SEO

- Publish the GitHub repository and Vercel deployment; neither has been created in this environment.
- Confirm HTTPS, HTTP 200, canonical, robots.txt, sitemap.xml, Google Fonts and original-site links.
- Validate the deployed schema with Schema Markup Validator and Google Rich Results Test. Not every schema type is eligible for rich results.
- Test keyboard navigation, focus, responsive layout, text zoom and contrast.

### Mobile Lighthouse

The assignment requires 90+ in Performance, Accessibility, Best Practices and SEO, with CLS 0. No Lighthouse score was measured because browser networking and the npm registry were unavailable.

Open the deployed page in Chrome Incognito, then go to **DevTools → Lighthouse → Mobile**. Select all four categories, run the audit, fix any findings and export the HTML or JSON report. If noindex is intentional, agree on the test configuration with the evaluator.

Optional CLI command:

```bash
npx lighthouse "https://YOUR-DOMAIN/" --output=html --output-path=reports/lighthouse-mobile.html
```

### Live conversions and tracking

- Verify the Calendly event, 30-minute availability, embed and actual success messages. A generic profile booking is classified as unclassified, not a deployment review.
- Verify callback and demo anchors, provider integration and end-to-end attribution using authorized test data. Do not send real requests without permission.
- Connect GA4/GTM only with approved access. No production account is currently connected.
- Confirm partner status and product claims before indexing.

Local Chromium tests passed at four viewport widths, with observed initial CLS 0, no uncaught JavaScript errors or page overflow. Menu, FAQ, dialog, intent tracking, synthetic booking confirmation, deduplication and attribution filtering were tested. These are offline checks, not live performance or Lighthouse results.

## Project structure

```text
support-monster-growth/
├── index.html                  # Complete page, metadata and JSON-LD
├── assets/
│   ├── css/                    # Original theme and page styles
│   ├── js/                     # Navigation, booking, analytics and icons
│   └── images/                 # Logos and images
├── robots.txt
├── sitemap.xml
├── scripts/qa-final.py         # Optional offline regression tests
├── reports/                    # Test evidence and screenshots
├── GROWTH_PLAN.md
├── TRACKING_SPEC.md
├── QA_REPORT.md
├── README.md
└── vercel.json
```

### Where to make changes

| Task | File |
|---|---|
| Edit content, metadata and schema | `index.html` |
| Navigation styles | `assets/css/header.css` |
| Page styles and responsive rules | `assets/css/managed.css` |
| Original brand styles | `assets/css/custom.v_7.css`, `assets/css/home.v_30.css` |
| Mobile navigation | `assets/js/navigation.js` |
| Booking behavior | `assets/js/page.js` |
| Analytics and attribution | `assets/js/tracking.js` |
| Image assets | `assets/images/` |

The original brand styles and icon renderer are preserved. The new code is formatted and commented. Keep visible FAQ answers synchronized with the FAQPage JSON-LD in `index.html`.

## AI workflow note (draft)

- Used ChatGPT to inspect the supplied GSC data and website source, identify the commercial content gap and draft the service page and growth plan.
- Used AI-assisted coding to reuse the existing design system and organize the page into semantic HTML sections, scoped CSS, separate JavaScript files and structured data, without a build step.
- Used an offline Chromium test harness to check layout and event behavior. The implementation was refined to correct a missing icon, replace the plain iframe with Calendly's official embed and separate CTA intent from confirmed leads.
- [Add the deployment, live functionality, product-claim verification and Lighthouse checks you personally completed.]

Update this note before submission. Only mention tools you actually used and checks you personally performed.

## Reproduce local QA (optional)

The static website has no package dependencies. To reproduce the offline tests, install Python, `playwright`, `beautifulsoup4` and Chromium. Then run:

```bash
python scripts/qa-final.py
```

Set `CHROMIUM_PATH` to the browser executable if necessary. The tests inline local assets and simulate provider events without contacting production.

A separate fixture used a fake scheduling path to test the dedicated-event code branch. It is not included in the deployed page.

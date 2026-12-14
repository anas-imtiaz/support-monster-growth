
# Support.Monster — Technical Web Growth Engineer Case Study

## Project Overview

This project introduces a dedicated commercial service page for Managed AI Customer Support, with the proposed production URL `/managed-ai-customer-support/`.

The primary objective is to generate qualified business leads through organic search by combining technical SEO, conversion rate optimization (CRO), scalable content strategies, and analytics tracking.

The page is based on the supplied website snapshot and Google Search Console (GSC) export. It maintains Support.Monster's existing branding, dark theme, navigation, footer, visual language, and product positioning.

The website uses semantic HTML, separate CSS and JavaScript files, and a lightweight architecture without requiring a frontend framework or build process.

This is an independent interview prototype, not an official production release.

## Live Website and Repository

- **Live Website:** https://support-monster-growth.vercel.app/
- **GitHub Repository:** https://github.com/anas-imtiaz/support-monster-growth
- **Proposed Production URL:** https://support.monster/managed-ai-customer-support/

## Project Objectives

- Increase visibility for commercially relevant search queries.
- Reduce dependency on homepage-driven organic traffic.
- Attract qualified B2B customers.
- Improve deployment review, callback, and AI demo conversion paths.
- Establish a scalable organic growth strategy.
- Measure visitor interactions and confirmed conversions accurately.

## Deliverables

- [Growth Plan](GROWTH_PLAN.md) — GSC analysis, 90-day SEO roadmap, programmatic SEO, and AEO/E-E-A-T strategy.
- [Tracking Specification](TRACKING_SPEC.md) — GA4/GTM event definitions, data-layer implementation, attribution, and diagnostic checks.
- [QA Report](QA_REPORT.md) — Technical testing, validation results, and production verification requirements.
- Complete landing page source code.
- Technical SEO configuration, including structured data, robots.txt, and sitemap.xml.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript | Interactions and event tracking |
| JSON-LD | Structured data |
| GA4/GTM Data Layer | Analytics and conversion tracking |
| GitHub | Source code and documentation |
| Vercel | Website deployment |

No frontend framework, npm installation, database, or build process is required to run the website.

## Technical SEO

The landing page includes:

- Optimized page title and meta description.
- Canonical URL.
- Open Graph metadata.
- Semantic HTML5 elements.
- Structured heading hierarchy.
- Responsive and mobile-friendly design.
- Descriptive image alternative text.
- XML sitemap.
- Robots.txt configuration.
- Relevant internal and external links.
- Buyer-focused FAQs and comparison content.

### Structured Data

The following Schema.org types are included:

- Organization
- Service
- BreadcrumbList
- FAQPage

Structured data is designed to reflect the visible page content and support search engine understanding.

## Conversion Strategy

The landing page prioritizes three primary customer actions:

1. Book a 30-Minute Deployment Review.
2. Request a Phone Callback.
3. Try the Live AI Agent.

These conversion paths are supported by service explanations, integration capabilities, comparison content, frequently asked questions, and relevant trust signals.

The implementation distinguishes visitor interest from confirmed business conversions to avoid inaccurate lead reporting.

## Organic Growth Strategy

The proposed 90-day strategy focuses on:

- Commercial search intent.
- Optimization of existing high-value pages.
- Development of dedicated service and integration pages.
- Programmatic SEO through verified integration content.
- Answer Engine Optimization (AEO).
- Generative Engine Optimization (GEO).
- E-E-A-T and technical credibility.
- Internal linking and conversion optimization.
- Weekly performance and lead-quality measurement.

The complete strategy, page priorities, implementation timeline, and programmatic SEO blueprint are documented in [GROWTH_PLAN.md](GROWTH_PLAN.md).

## Analytics and Conversion Tracking

The website includes a JavaScript data-layer implementation designed for GA4 and Google Tag Manager.

### Primary Events

| Event | Purpose |
|---|---|
| `book_deployment_review` | Confirmed deployment review booking |
| `request_phone_callback` | Accepted callback request |
| `start_live_ai_demo` | Live AI demo launch intent |
| `whatsapp_or_social_chat_click` | Social or WhatsApp interaction |

### Supporting Events

| Event | Purpose |
|---|---|
| `cta_click` | CTA interaction |
| `booking_widget_open` | Booking dialog interaction |
| `booking_slot_selected` | Scheduling slot selection |
| `booking_completed_unclassified` | Booking through an unverified event type |
| `callback_handoff` | Outbound callback interaction |
| `faq_expand` | FAQ engagement |
| `content_scroll` | Scroll-depth tracking |
| `booking_widget_error` | Booking widget error detection |

The tracking implementation supports:

- Page-level attribution.
- UTM campaign tracking.
- CTA location identification.
- Conversion classification.
- Duplicate confirmation prevention.
- Personal information exclusion from analytics events.

Production GA4/GTM activation and confirmed lead reporting require authorized access to the relevant analytics accounts and service providers.

For implementation details, see [TRACKING_SPEC.md](TRACKING_SPEC.md).

## Mobile Lighthouse Results

The mobile Lighthouse audit returned the following results:

| Category | Score |
|---|---:|
| Performance | 92/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

All four categories meet the assignment's minimum Lighthouse score requirement of 90.

The Lighthouse report is provided separately with the case study submission.

## Quality Assurance

Technical testing covered:

- Responsive layouts across four viewport widths.
- Mobile navigation.
- FAQ interactions.
- Booking dialog functionality.
- Keyboard interaction and focus restoration.
- CTA event tracking.
- UTM attribution and filtering.
- Synthetic booking confirmation.
- Duplicate event prevention.
- Personal information exclusion.
- JavaScript error monitoring.
- Page overflow and layout stability.

Local Chromium testing recorded an initial cumulative layout shift (CLS) of 0.

Local synthetic tests are separate from live provider verification and Lighthouse performance measurements.

Actual booking and callback confirmation requires authorized production testing.

Additional details are available in [QA_REPORT.md](QA_REPORT.md).

## Preview Locally

The website can be previewed using any of the following methods:

### Option 1 — Open Directly

Open `index.html` in a web browser.

### Option 2 — VS Code Live Server

Open the project folder in VS Code and launch `index.html` using the Live Server extension.

### Option 3 — Local HTTP Server

If Python is installed, run the following command from the project directory:

```bash
python -m http.server 8080
```

Open:

```text
http://localhost:8080/
```

No additional packages or build commands are required to preview the website.

Internet access is required for Google Fonts and external product experiences.

## Deployment

The website is deployed on Vercel through the public GitHub repository.

### Deployment Configuration

| Setting | Configuration |
|---|---|
| Hosting Platform | Vercel |
| Framework Preset | Other |
| Root Directory | Repository root |
| Build Command | Not required |
| Install Command | Not required |
| Output Directory | `.` |
| Deployment URL | https://support-monster-growth.vercel.app/ |

The canonical URL and sitemap reference the public Vercel deployment.

The proposed production URL remains:

```text
https://support.monster/managed-ai-customer-support/
```

Production integration should update the canonical URL and relevant structured data, and merge the page into the existing Support.Monster sitemap.

The assessment website should not be submitted for search indexing without appropriate authorization. Its robots configuration should reflect the agreed assessment and indexing requirements.

## Project Structure

```text
support-monster-growth/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
├── scripts/
│   └── qa-final.py
├── reports/
├── robots.txt
├── sitemap.xml
├── GROWTH_PLAN.md
├── TRACKING_SPEC.md
├── QA_REPORT.md
├── README.md
├── .editorconfig
├── .gitignore
└── vercel.json
```

## Source Code Reference

| Component | File |
|---|---|
| Page content, metadata and schema | `index.html` |
| Navigation styles | `assets/css/header.css` |
| Page styles and responsiveness | `assets/css/managed.css` |
| Original brand styles | `assets/css/custom.v_7.css`, `assets/css/home.v_30.css` |
| Mobile navigation | `assets/js/navigation.js` |
| Booking functionality | `assets/js/page.js` |
| Analytics and attribution | `assets/js/tracking.js` |
| Image assets | `assets/images/` |
| SEO crawler configuration | `robots.txt` |
| XML sitemap | `sitemap.xml` |

The original brand styles and icon renderer are preserved. Visible FAQ content should remain synchronized with the FAQPage JSON-LD implementation.

## AI Workflow Note

- Conducted Google Search Console data analysis to identify organic growth opportunities, using ChatGPT to support strategic evaluation and validate the landing page approach.
- Used AI-assisted development to build the page while maintaining Support.Monster's existing branding, visual language, and product positioning.
- Manually refined the code structure, technical SEO, conversion paths, analytics tracking, and documentation.
- Deployed the website, validated structured data, tested CTA interactions and UTM attribution, and verified mobile Lighthouse scores.

## Optional Automated QA

Python and browser-testing libraries are used exclusively for optional local quality assurance. They are not required to run or deploy the website.

The automated testing environment uses:

- Python
- Playwright
- BeautifulSoup4
- Chromium

To reproduce the local regression tests, install the required testing libraries:

```bash
pip install playwright beautifulsoup4
```

Install Chromium:

```bash
python -m playwright install chromium
```

Run the test script:

```bash
python scripts/qa-final.py
```

Set `CHROMIUM_PATH` if a custom browser executable is required.

The tests simulate provider events without contacting production services. Synthetic confirmation tests do not represent actual customer bookings or accepted callback requests.

## Production Integration Requirements

The following items require authorized production access:

- Verification of the dedicated 30-minute Calendly event.
- Booking and callback provider integration.
- Confirmed lead reporting.
- Production GA4 and GTM configuration.
- Cross-domain attribution where applicable.
- CRM lead qualification and reconciliation.
- Verification of product and partner claims.
- Approval of production URLs and indexing configuration.

Until a dedicated scheduling event is verified, generic Calendly bookings remain classified as unconfirmed meeting types.

## Data Privacy

The repository does not include:

- Raw Google Search Console CSV exports.
- Backend credentials.
- API secrets.
- Production analytics account IDs.
- Customer personal information.

Analytics events are designed to exclude personal information such as names, email addresses, phone numbers, and raw booking identifiers.

## Author

**Anas Imtiaz**

Technical Web Growth Engineer Case Study

Submitted for Bykea — Support.Monster.
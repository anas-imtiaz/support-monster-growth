# 90-Day Organic Growth Plan

**Support.Monster | Technical Web Growth Engineer case study**

## Goal

Generate consistent, qualified weekly inbound leads from organic search. The main conversion paths are confirmed deployment reviews, accepted callback requests and meaningful live demo interactions.

A demo or CTA interaction is not automatically a qualified lead. Qualification happens in the customer relationship management (CRM) system. Since no historical conversion data was provided, the first step is to establish a baseline.

## 1. GSC and website diagnosis

### Data reviewed

I used the supplied Google Search Console (GSC) Web export covering 26 October to 22 November 2026 (28 days), along with the supplied website snapshot.

Live website access could not be verified. The findings below are therefore based on the export and snapshot, not a live crawl, index coverage report, keyword-volume study or conversion audit. I would recheck them in the live website and GSC property before implementation. The raw export should not be published.

| Metric | Finding |
|---|---|
| Property clicks / impressions | 28 / 120 (23.33% CTR; impression-weighted position ~6.85) |
| Homepage | 25 clicks / 51 impressions, average position 1.9 |
| Commercial URLs | Financial services 1/18; pricing 1/17; marketing 0/18; retail 0/15; travel 0/14; calling 0/8 |
| Queries | 8 visible queries, 11 clicks / 29 impressions. `support monster` 10 clicks/11 impressions; `monster whatsapp` 0/10; deletion-related 0/3; WATI and Respond.io pricing 1 impression each |
| Devices | Mobile 11/66 (16.67% CTR), desktop 17/53 (32.08%), tablet 0/1 |
| Countries | Pakistan 22/57; USA 0/9; India 1/8; UK 2/4; UAE 2/3 |
| Search appearance | No rows supplied; no rich-result conclusion possible |

### What the data tells us

- **Homepage dependency:** The homepage received 25 of the 28 property-level clicks (approximately 89%). Most commercial pages received zero or one click.
- **Search intent:** The query export shows branded discovery and limited competitor-related visibility. It also contains irrelevant account-deletion searches.
- **Mobile:** Mobile generated 66 impressions and 11 clicks. Its lower CTR deserves investigation, but it does not prove that the mobile experience is poor.
- **Geography:** Pakistan generated most observed clicks. This does not, by itself, define the company's intended sales market.

### Data limitations

The page table totals 29 clicks and 209 impressions, while the property chart totals 28 clicks and 120 impressions. GSC can aggregate data differently across dimensions, so I use the property chart for overall rates rather than adding the page rows.

Only eight queries are visible in the export. Privacy filtering and aggregation mean that the ten clicks from `support monster` do not prove that all traffic is branded. The sample is also too small to establish conversion rates, actual keyword demand or stable rankings.

### Why I selected this page

**Page:** Managed AI Customer Support Services  
**Proposed URL:** `/managed-ai-customer-support/`

The homepage already introduces the managed engineering model and receives most organic clicks. The WhatsApp chatbot, marketing and calling pages serve channel-specific needs, while the pricing page already includes a calculator.

I chose a dedicated managed AI service page because it fills a gap in the supplied website. It gives buyers a clear place to evaluate service ownership, integrations and ongoing operations across channels, with a deployment-review CTA and links to the existing product experiences.

This is a commercial content opportunity, not a claim that the keyword has high search volume. A limited search-result check found dedicated service pages from [Codersarts](https://www.ai.codersarts.com/services/managed-ai-customer-support) and [Nuowa](https://nuowa.media/en/ai/customer-service/). These support the commercial intent hypothesis, but do not establish volume or represent a complete competitor audit.

Attempts to retrieve the live homepage, robots.txt and sitemap.xml were unsuccessful. Before publishing, I would confirm search demand, canonical coverage and existing page overlap. If a similar live page already exists, I would upgrade that page instead of creating a competing URL.

### What I would deprioritize

- Privacy and terms pages, Bykea account-deletion queries and ambiguous `monster whatsapp` searches: they do not clearly support qualified B2B leads.
- Competitor-pricing queries: there is limited evidence of demand, so these should follow the core service pages.
- Homepage redesign: retain its brand and overview role, while separating service, product, integration and industry search intents.

### Website snapshot findings

The homepage and pricing page use dark styling, while other service pages tend to use a light theme. The export includes Open Graph metadata and FAQ schema in places, but canonical, Organization and Service schema coverage is inconsistent.

Robots.txt and sitemap.xml were not supplied in the snapshot. No clear GA4/GTM setup was found in the inspected HTML, although tags may load elsewhere.

Because the downloader can rewrite links, I would verify production HTML, HTTP headers and status codes, crawlability, canonical URLs, sitemap, robots rules, search snippets, structured data and conversion endpoints independently.

## 2. Prioritized 90-day page roadmap

The following ten queries are proposed commercial opportunities, ranked by product fit, proximity to a lead, implementation evidence and risk of overlapping existing pages.

Before building each page, I would validate search results, keyword variants, GSC page/query data, sales objections and technical ownership. These are not verified search-volume or ranking estimates. Existing paths come from the snapshot/export; proposed paths need duplicate checks. Each URL should serve one primary intent.

| Rank | Commercial query | URL | Action / lead rationale | Days |
|---:|---|---|---|---|
| 1 | managed AI customer support services | /managed-ai-customer-support/ | Build service decision page; dedicated engineers and deployment review | 1–15 |
| 2 | WhatsApp AI customer support chatbot | /whatsapp-chatbot | Upgrade existing product page; prevent overlap with service page | 16–30 |
| 3 | AI customer support pricing | /pricing | Upgrade buyer FAQs and cost-ownership clarity; don't invent prices | 16–30 |
| 4 | AI voice agents for contact centers | /ai-voice-agents | Build only if intent distinct from /whatsapp-calling; focus existing telephony | 31–45 |
| 5 | AI customer support for financial services | /financial-services | Upgrade workflows and human escalation; no unsupported compliance claims | 31–45 |
| 6 | WhatsApp AI customer support for ecommerce | /retail | Upgrade order-status/returns use cases and Shopify workflows | 31–45 |
| 7 | Zendesk AI integration services | /integrations/zendesk | Build verified integration pilot, distinct from /vs-zendesk | 46–60 |
| 8 | Salesforce AI customer support integration | /integrations/salesforce | Build integration pilot with records/actions, scope and permissions | 46–60 |
| 9 | Respond.io alternative for managed AI support | /vs-respond-io | Upgrade comparison with sourced, dated differences | 61–75 |
| 10 | WATI alternative for customer support | /vs-wati | Upgrade comparison with neutral verified product facts | 61–75 |

### Execution timeline

| Period | Work to complete |
|---|---|
| Days 1–15 | Verify the baseline and live site. Launch the approved service page, configure primary events and CRM qualification, and link to it from the homepage engineering section, relevant product pages and pricing. |
| Days 16–30 | Improve existing commercial pages, titles, snippets and conversion paths. Monitor which queries lead to each page. |
| Days 31–60 | Publish validated industry and voice changes, plus a small integration pilot. Check quality, indexing and internal links. |
| Days 61–90 | Refine pages using buyer queries, confirmed leads, sales qualification and conversion friction. Expand only verified integrations and comparisons. |

### Weekly measurement

Track non-branded commercial impressions and clicks, organic landing sessions, CTA-to-booking handoffs, completed bookings, accepted callbacks, qualified leads and demo initiation. Review device and source/medium breakdowns.

No uplift is guaranteed. The 2,500-impression scenario in the assignment is a diagnostic assumption, not a forecast.

## 3. Programmatic SEO blueprint — integrations

### URL structure and internal linking

Use `/integrations/{verified-slug}`, for example `/integrations/zendesk` or `/integrations/salesforce`.

- The `/integrations` hub links to every approved integration page.
- Each integration page links back to the hub, managed AI service, relevant use case, pricing and deployment review.
- The homepage integrations section and relevant product pages link to the appropriate integration pages.

Generate static pages from validated structured records. Do not generate indexable pages from query parameters, location permutations or logo lists alone.

### Unique content per integration

Example content contract (illustrative; not a claim about implemented connectors):

```json
{
  "slug": "zendesk", "displayName": "Zendesk",
  "buyerIntent": "customer support AI integration",
  "supportedObjects": [], "readActions": [], "writeActions": [],
  "authenticationAndScopes": [], "prerequisites": [], "workflowExamples": [],
  "humanHandoff": "", "failureAndRetryBehavior": "", "limitations": [],
  "architectureDiagram": "", "verifiedEvidenceUrls": [], "faqs": [],
  "reviewedBy": "", "reviewedAt": "", "status": "draft"
}
```

### Publishing and quality rules

Before publishing, require tested capabilities, supported objects and permissions, unique workflow examples, error and fallback behavior, security boundaries, limitations, sources and an engineer's review date. Review factual uniqueness rather than enforcing an arbitrary word count.

### Canonical and sitemap rules

- Generate a unique title, H1 and description, visible FAQs, and Service/Breadcrumb JSON-LD for every approved page.
- Use a self-referencing canonical on each published clean URL.
- Keep drafts out of internal links and the sitemap. Do not publish thin pages; return HTTP 404 for unknown slugs.
- Redirect renamed slugs with a 301 to their successor, avoid redirect chains and remove retired URLs from the sitemap.
- Generate the XML sitemap from approved, indexable canonical URLs returning HTTP 200. Update `lastmod` only for meaningful verified changes.
- Submit the sitemap after deployment and inspect URLs in GSC.

### Freshness and trust

Review pages quarterly, or sooner when an API, model or price changes. Recheck claims, source dates and integration limitations. Never invent testimonials, security certifications or customer numbers.

## 4. AEO / E-E-A-T execution (Days 1–60)

### 1. Days 1–20 — Make commercial answers easy to find

Give each page a direct definition, clear service boundaries, an accessible HTML comparison and concise buyer FAQs. Align metadata and Organization, Service, Breadcrumb and FAQ structured data with visible claims. Validate the schema and indexability.

FAQ markup is required by the assignment, but it does not guarantee rich results or AI citations.

### 2. Days 15–40 — Demonstrate technical expertise

Add engineer-reviewed deployment diagrams and integration references covering approved actions, permission scopes, handoff and limitations. Cite primary API documentation and include reviewer names and dates only when verified. Label example architectures as illustrative, not audited production diagrams.

### 3. Days 30–60 — Strengthen evidence and credibility

Publish approved customer case evidence, including baseline, scope, methodology, outcomes, dates and limitations. Link to verified partner identity and maintain current pricing and operating-model comparisons.

Monitor commercial query coverage and a repeatable set of answer-engine queries. Record cited URLs and factual accuracy rather than promising citations.

## Launch checklist

- Product owner: verify content and logos.
- SEO: verify the target URL, existing pages and indexing.
- Engineering: verify booking, callback and demo endpoints and permissions.
- Analytics: approve consent and GA4/GTM access.

The interview prototype is publicly deployed for assessment purposes and is not a replacement for the production website. Search engine indexing should remain subject to Bykea's authorization. When integrating into production, merge the new page into the existing sitemap instead of replacing it.
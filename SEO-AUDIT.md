# Tools site SEO and AI-discovery audit

Audit date: 15 December 2026. Site: https://tools.ibrahimwali.com. This document distinguishes production observations from changes prepared locally.

## What the live audit established

A read-only audit of all 371 registered production pages found no HTTP failures, unexpected HTML `noindex` directives, missing static H1 headings, missing structured-data blocks or self-canonical mismatches. The public robots file, sitemap, favicon, OG image and LLM documentation returned HTTP 200. A sampled unknown URL returned a real HTTP 404 and an error page marked `noindex`.

The exact report is generated locally at `.qa/live-seo-audit.json` by `npm run audit:seo:live -- --all`. It does not include private Google Search Console data, crawl logs or verification that requests from Google's/OpenAI's actual published IP ranges pass the CDN firewall. A successful request with a bot-like User-Agent alone does not establish that.

The supplied Search Console counts were:

| Reported reason                   | URLs | Interpretation                                                                                                      |
| --------------------------------- | ---: | ------------------------------------------------------------------------------------------------------------------- |
| Excluded by noindex               |    1 | The exact URL is needed. `/search` intentionally has `noindex`; a useful tool page must not.                        |
| Discovered, currently not indexed |  203 | Google knows the URL but has not indexed it; this status alone does not identify a code defect.                     |
| Crawled, currently not indexed    |   45 | Google fetched the URL but has not included it in the index; technical eligibility is not a guarantee of selection. |

There is no evidence from this audit that a blanket `noindex`, missing prerendering or a broken sitemap is causing all reported exclusions. The old favicon was a valid ICO and the old social image was a valid PNG; their format alone was not a demonstrated indexing cause.

## Changes prepared

| Area                | Concrete change                                                                                                                                                                                                                                                                                                                                |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Social previews     | Every registered page gets a distinct, readable 1200×630 PNG with its title/category. Country cards include the country's flag. The generic image no longer advertises the outdated count of 31 tools.                                                                                                                                         |
| OG and Twitter tags | Canonical absolute image URLs, secure URL, PNG MIME type, actual dimensions, descriptive alt text and matching Twitter large-card images. Article and WebPage structured data use the matching image.                                                                                                                                          |
| Icons               | Explicit ICO/PNG MIME and size declarations, a genuine multi-size ICO, 48/96px PNG favicons, 180px Apple touch icon, 192/512px application icons and a separate maskable icon. The existing brand is preserved.                                                                                                                                |
| Static content      | Public AI prompt templates and utility examples/limitations are visible in initial HTML, not only inside the JavaScript workspace. Expandable templates are available to people as well as crawlers; no cloaking or hidden ranking instructions.                                                                                               |
| Crawl policy        | Explicit access for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User and Applebot. The prior wildcard already allowed crawling; these entries clarify policy rather than proving bots were previously blocked. Existing training-crawler preferences are retained independently. |
| Sitemaps            | Existing `/sitemap.xml` stays stable. Additional section sitemaps and `/sitemap-index.xml` make utilities, prompts, tax, guides and business pages easier to diagnose separately. Only indexable canonical HTML pages are listed.                                                                                                              |
| AI-readable content | `/tools.json` describes all 169 tools, canonical URLs, usage steps, FAQs and applicable country references. Prompt templates also appear in Markdown companions and the existing LLM documentation.                                                                                                                                            |
| Duplicate formats   | HTML remains the search destination. Markdown companions and helper catalogs are crawlable but carry `X-Robots-Tag: noindex, follow` in hosting configuration to avoid competing with the HTML pages. Search/error HTML remains intentionally excluded.                                                                                        |
| Verification        | Google public verification token support is preserved; optional Bing Webmaster Tools verification is added via `BING_SITE_VERIFICATION`. No private tokens were fabricated or added.                                                                                                                                                           |
| Build safeguards    | The build checks every page's robots policy, social card, PNG dimensions, ICO contents, sitemap coverage, prompt documentation and catalog entries.                                                                                                                                                                                            |

Social cards and icons render using a build-only SVG rasterizer and bundled, openly licensed static Manrope font weights. Production builds need neither a Chrome installation nor a remote image/font service. No browser runtime dependency was added for these assets.

## What to do after deployment

1. Publish the prepared changes. This task does not itself push or deploy them.
2. In the Search Console property covering **tools.ibrahimwali.com**, inspect the one `noindex` URL. If it is `/search` or an error/helper page, exclusion is intentional; do not remove that rule just to reduce an exclusion count.
3. Confirm the existing `https://tools.ibrahimwali.com/sitemap.xml` submission succeeds. The optional section index is `https://tools.ibrahimwali.com/sitemap-index.xml`; there is no benefit in repeatedly submitting unchanged sitemaps.
4. Use URL Inspection → Test live URL on the home page, `/category/tax`, `/json-formatter`, a selected AI prompt and one tax calculator. Check crawl access, indexing permission and the Google-selected canonical. Request indexing for these representative, useful pages after the live test succeeds.
5. Compare the next crawl date and updated status. Read the reported reason rather than expecting “Not started” validation labels to disappear immediately. For discovered/crawled-not-indexed URLs, continue improving actual usefulness, original examples and genuine links from relevant pages; metadata changes alone do not require Google to index a page.
6. If URL Inspection reports blocked or failed fetches, check Vercel/CDN firewall logs against verified crawler IP ranges. Do not indiscriminately disable security or trust a User-Agent string as identity.
7. Verify ownership in Bing Webmaster Tools if needed, using the existing domain/DNS method or the optional public verification token. Submit the canonical sitemap there too.
8. Re-run `npm run audit:seo:live -- --all` after deployment and inspect individual previews when a social platform has cached an old image.

## AI visibility: supported actions and limits

Allowing search crawlers, serving useful HTML, linking related tools, providing factual source references and publishing consistent catalogs improves retrieval eligibility. `llms.txt` is a convenience document, not a universal ranking protocol. Training crawlers are not the same as search crawlers; enabling GPTBot or Google-Extended does not force search recommendations. No file, schema or setting can guarantee that ChatGPT, Claude, Perplexity, Google AI features or another provider will suggest this site.

## Verification commands

```sh
npm run lint
npm run check
npm test
npm run build
npm run test:seo:browser
npm run test:browser
npm run audit:seo:live -- --all
```

Build checks validate technical consistency and public content availability. Local Chrome checks do not substitute for Google's private indexing decisions, real-device testing or a full content-quality review.

## Authoritative guidance

- [Google: diagnosing missing pages](https://support.google.com/webmasters/answer/7474347)
- [Google: JavaScript SEO and initial HTML](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: favicon implementation](https://developers.google.com/search/docs/appearance/favicon-in-search)
- [Google: AI search optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [OpenAI: search and other crawlers](https://developers.openai.com/api/docs/bots)
- [Anthropic: crawler roles and controls](https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity: search and user-triggered crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

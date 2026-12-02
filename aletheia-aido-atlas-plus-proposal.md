# Aletheia AIdo & Atlas Plus — proposal 0.1

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence and authority. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — appropriate humour and cognition.

Date: 2026-12-02. Status: owner-approved filing and task prioritisation; implementation pending. Informative research proposal, not a new protocol.

## P1 — AIdo & Atlas Plus
Extend [Atlas 0.1](https://github.com/KarstenEvans/aletheia/blob/main/atlas/Aletheia-Atlas.md), not a competing directory. AIdo means AI Discovery Optimisation: joining the dots, not chasing the clicks. Atlas Plus is a proposed discovery enhancement, not a replacement for geographical Atlas or A2Z. Maintain stable links to source and public renditions, provenance, dates, explicit manifests and human-useful content; reuse existing W3C/community standards where appropriate.

- [ ] Inventory existing Atlas, AIdo, Site Audit, Swindon, RIP-UK and root discovery files; reconcile overlap before new development.
- [ ] Extend Atlas Plus catalogue: public HTML, Markdown, sites.xml, catalogue.json, llms.txt and llms-full.txt; retain original source URLs and alternate public URLs. Do not invent another protocol.
- [ ] Design AIdo Inspector as a portable, read-only test skill; separate recognition, direct retrieval, indexed/cached retrieval, navigation, understanding, citation accuracy and blind discovery. Use fresh sessions, dated unique test markers, a small fixed question set and actual observed status codes only; compare ChatGPT, Gemini, Claude, DeepSeek and optional independent browser. Record provider, mode, date, exact URL, evidence, limitations and failed routes.
- [ ] P2: integrate Business Discovery Profiles with existing Business Brain/business-development workflow; no guaranteed ranking or paid evidence status.
- [ ] P3: Observatory for verified discovery, citations, referrals and broken links; no fabricated measures. Reuse existing review cadence; no new automation.

## P1 — Distributed Hosting & AI Retrieval
Observation (repository read, 2 Dec): root repository contains robots.txt (Allow: /), sitemap.xml, sites.xml, llms.txt, llms-full.txt and catalogue.json. Source existence does not prove live deployment. User supplied Gemini audit: indexed Aletheia homepage recognised, direct retrieval of GitHub root files failed, Swindon doorway exposed related projects. User reports Gemini attributes block to its own browser. No independent HTTP evidence establishes universal host blocking. Google index is not guaranteed to expose complete/current copies.

- [ ] Baseline ordinary browser and AI retrieval of GitHub and Swindon; check Google Search Console live URL inspection and indexing. Verify root and Swindon ownership separately; domain property can cover Swindon subdomains.
- [ ] Compare GitHub Pages custom hostname with Cloudflare Pages Git integration. First pilot only atlas.swindon.org.uk; publish harmless unique dated markers in HTML, MD, TXT, XML and JSON only after explicit deployment/DNS approval. Check unindexed direct retrieval, status, headers, indexing and bot settings. Avoid bypassing restrictions. Record actual results before migration.
- [ ] Consider additional subdomains only after pilot: aletheia, aletheia-app, aletheia-knowledge, aletheia-protocol, thalia, rip-uk and skills under swindon.org.uk. Preserve original routes, audit relative links, canonical URLs, redirects, assets, CORS and rollback. GitHub remains canonical source.
- [ ] Add ordinary crawlable HTML discovery companions and useful Swindon doorway content; maintain sites.xml as custom catalogue, not Google sitemap. Consider separate sitemap-aletheia.xml cross-site submission only with verified ownership and Google requirements; no guarantee of indexing. Each hostname gets appropriate robots/sitemap.
- [ ] Compare cost, maintainability, crawler access and free-tier limits; protect existing launch work. No paid services or DNS changes approved by filing.

## Evidence and links
- [Root source](https://github.com/KarstenEvans/karstenevans.github.io) and [robots](https://github.com/KarstenEvans/karstenevans.github.io/blob/main/robots.txt).
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Search Console](https://search.google.com/search-console).
- [Cloudflare Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/), [limits](https://developers.cloudflare.com/pages/platform/limits/).
- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
- [Browser/Ego Lite proposal](aletheia-browser-egolite.md).

## Decision and resume
Owner approved filing 2 Dec 2026. Prior parked Atlas record retained as history; new P1 tasks are prioritised research/testing plans, not deployment authority. Resume by reading current Atlas and Site Audit source, selecting one small read-only baseline and obtaining separate authority before DNS, hosting or production changes. No live tests or implementation completed by this filing.

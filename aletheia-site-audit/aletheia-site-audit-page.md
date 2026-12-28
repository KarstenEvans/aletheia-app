# Aletheia Site Audit — browser page specification

> **Status:** 0.3 BETA (28 December 2026). Static HTML handoff with optional local Search Console analysis; the executable audit remains portable Markdown run by a capable AI. Original page created 29 September 2026; owner approved 0.3 source publication; live deployment and device checks require separate evidence.
>
> [Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol): evidence, uncertainty and receipts. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md): optional humour, never a replacement for the finding. Every generated Aletheia Markdown result must carry both links near its beginning.

## Files and routes

- Canonical workflow: `aletheia-site-audit.md`.
- Static browser launcher: `aletheia-site-audit.htm`.
- Shareable research/resource page: `affiliate-tools.htm`.
- Canonical Affiliate Tools source notes in `KarstenEvans/aletheia-knowledge/knowledge/aletheia-free-search-intelligence.md`.
- Public paths: `https://karstenevans.github.io/aletheia-app/aletheia-site-audit/aletheia-site-audit.htm` and `.../affiliate-tools.htm`.
- Site Audit homepage card and related README/task references must point to these working paths.
- Aletheia Discover, once built, links to the **same** Affiliate Tools URL as a public tools-directory entry. Do not clone, relabel or auto-include entire file in the Discover implementation.

## GUI / behaviour

Site Audit page: preserve dark sticky header, accessible hamburger menu Site Audit / Affiliate Tools / Portable Markdown / Knowledge / All Apps, existing footer and five static Constellation links. Compact hero, **Prepare an audit** immediately after heading; URL and optional market, unchecked optional Search Intelligence and GEO/AEO Stage 6 toggles, one provider selector (Gemini default, ChatGPT, Claude, DeepSeek, Copilot), primary Audit, preview and portable Markdown links. Optional Search Console details follow, then explanatory stage cards, report explanation, Constellation and footer. Escape closes the menu. Keep top-level width and scroll sensible on mobile, 200% zoom, and zoomed narrow view; table can scroll within its region. Use real labels and polite status.

**Handoff source:** the released HTML includes a generated inert JSON source pack containing byte-exact version 0.3 Markdown, the existing GEO/AEO Skill (blob 9bb57ae9d80031b218d2d1c1e7580abaa09db262) and domain modes (80369691ad138e9335a40c09c61fa390ad8f9d2e) read 26 Dec 2026. Canonical .md remains source; regenerate embedded snapshots when sources change and test equality. No fetch race or live GitHub dependency. Include complete workflow after direct natural language request and JSON parameters. Include Skill and modes only for opt-in Stage 6; clearly report SNAPSHOT USED or other observed receipt, not installed/live-current. If full workflow unavailable, fallback explicit with concise instructions and a link to the canonical 0.3 workflow. Same-click synchronous copy, exactly one selected AI window (desktop max 800×760 bounded by screen, mobile ordinary tab), optional asynchronous copy fallback cannot delay popup. Clipboard or popup failure exposes manual copy and normal provider link; preview never copies or launches; copy-only never opens AI. Clear stale preview when parameters change. Validate public domain URL, reject credentials, IP literals, custom ports and query parameters (avoid private tokens); strip fragments. No cross-origin paste/submit; user pastes and sends. No claim of direct scan, provider execution or account connection.

**Privacy and deployment:** owner approved the Site Audit application remaining free of Awin MasterTag and tracking scripts on 28 December 2026, including the local private Search Console import surface. Keep affiliate tracking and affiliate links separate in the resources/Affiliate Tools pages; those pages and shared assets are unchanged. This page-specific privacy decision takes precedence over the otherwise standard GUI/Dev MasterTag convention. The standalone downloadable review preview retains noindex/nofollow and inlined shared CSS with static navigation; the public HTML retains existing same-origin Constellation CSS/JS/manifest references, its canonical route, and no review-only robots restriction. Verify live deployment independently.

Affiliate Tools page: standalone crawlable static page with SEO title, description, canonical/OG, an accessible hamburger menu and visible jump links. Keyword/trends are the main section; then technical site management, analytics, affiliate networks and original useful affiliate-marketing method. Each tool has a real official destination, purpose, data caveat and free/account/billing/privacy status. Search filter only filters the local tool cards; it never claims to query Google/Bing. Descriptive source and evidence links are excluded from affiliate conversion according to the current site convention.

## Audit report: optional Stage 3A Search Intelligence

- Run Stage 1 first. Stage 3A does not substitute for reachability, nor does a public dashboard reveal private site analytics.
- Use Google Trends (sampled normalised 0–100; trends not exact counts); Bing Webmaster Keyword Research (volume/questions where accessible); verified-property Search Console/Bing impressions/clicks only when user-authorised or voluntarily supplied as CSV; Bing AI Performance citations/grounding groups only if authorised and available.
- For each figure: source, engine, metric type/unit, geo/language/date range, captured-at, public vs account-derived, evidence, coverage limitation, and status.
- Mark `NOT AVAILABLE` rather than invent access or volume. Never sum unlike metrics or represent grounding phrases as exact user prompts.
- Output results under their own report headings: keyword/question findings; source receipts; existing site search visibility; AI citations (if available); relevant FAQ/content gaps; optional affiliate suitability; proposed smallest tests; retest/receipt.
- Do not require Ads billing, tracking, subscriptions, paid API, ad spend, account connections, data-sharing or automation.
- Copyright and trust: original advice, not paid-course replication; affiliate platform/product quality and claimed seller income are distinct from provider statements and actual verification.
- Aletheia/Thalia references required in every downloaded/exported result.

## 0.3 local query analysis and AI visibility

- Search Console optional details: 3/4/5/8 whitespace-delimited terms; default four. RE2 regex exactly `^(?:\S+\s+){3,}\S+$` or corresponding n−1; copy button with selectable fallback. Official link open in separate window.
- One English UTF-8 CSV/TSV/semicolon-delimited export via File input or paste. Required Query/Top queries, Clicks, Impressions; optional Page/URL and Position. Size <=5MB and at most 20,000 data rows. Quoted fields including comma/escaped quote/multiline, BOM, CRLF; no unsupported language/ambiguous numeric guessing. Invalid shape or missing required headers rejects export, invalid individual rows reported with row indices. Nonnegative safe integer counts, clicks <= impressions, CTR computed, zero impressions undefined, position optional. Query max 500 characters; reject query strings in public page URLs. Do not join independent Pages.csv and Queries.csv by row. Page field wins if present; otherwise user may declare exact prior individual-page filter. Unknown pages remain unmapped.
- Default minimum impressions 10; choose sorting by impressions, clicks, or lowest CTR. Display top 50 matching rows, count coverage and rejects; grouped top 10 known pages by click row sums (not property totals), suppress grouping when repeated keys indicate possible overlap. Show actual scope/dimensions and limitations. No automatic new-page recommendation; receiving AI must inspect query intent and actual mapped page before proposing edit, section, new substantive page or skip.
- Data tab-memory only; clear file and text and filter context by Clear. No localStorage, cookies, account connection, analytics requests or automatic data uploads. No raw CSV attached. Generate preview of maximum 20 top matching rows, metadata, mapping basis and limitations; explicit unchecked opt-in to copy sample into handoff; changes to site/import/filter/context revoke opt-in and clear stale prompt. No automatic paste/submission. Query text treated as untrusted data. User can redact source then regenerate, or omit sample. No guaranteed complete data.
- Canonical workflow now separates llms.txt quality from search ranking; includes Google/OpenAI/Anthropic controls, actual crawler logs vs spoofed UA, experimental Lighthouse checks, and a manual AIdo-style blind/direct test protocol. The current audit AI already knows target; blind test must run in independent fresh session. No new Inspector app, automated monitor or AI connector claimed. Search Console evidence not direct recommendation/conversion measure.

## 0.3 competing pages and remaining visibility checks (28 December 2026)

- Stage 4B is part of the ordinary portable audit when comparable pages are accessible; it is read-only and reports under the existing five-part structure. It compares sitemap/internal-link inventory, scope, redirects/canonicals, duplicate main content, distinct user intent and actual query-page overlap. Each candidate has evidence, action (keep, differentiate, merge, redirect, canonicalise or insufficient evidence), preferred destination if justified and retest. No automatic deletion or penalty inference.
- In the optional local Search Console import, add a collapsed **Queries appearing on multiple URLs** disclosure under matching queries/page-group results. Use all valid explicitly mapped rows in this one export (including short queries; positive impressions only), regardless of the word/sort/impression filters used for the existing query table. Deduplicate exact query + URL pairs; show at most 10 query groups, 5 URL strings per group with remaining count, total candidate groups and mapped row coverage. Never sum overlap metrics or infer canonical identity. If no explicit Page/URL column, show NOT TESTED, including a single declared page-filter export. If joined data has no multi-URL groups, report none found in supplied sample, not sitewide certainty. Build cells with textContent; no external calls, new data sharing or changes to the 20-row opt-in AI sample.
- Stage 2 checks existing advertised public catalogues separately from valid XML search sitemaps. Stage 3 explicitly checks publisher/author identity, dates, OG/social preview, real hreflang equivalents, source vs production and meaningful reciprocal cross-site paths; these supplement rather than replace the 0.3 crawler/llms/Lighthouse/AIdo work. Stage 5A may compare existing dated markers; no marker publishing or host migration.
- Keep the original route, provider choices, handoff, tracking-free privacy requirement, existing optional final-pass code and all three app source files synchronized. Test the Markdown snapshot and both preview download links match the exact revised source. Verify every published 0.2 workflow section and navigation target is retained or explicitly replaced by the approved 0.3 approach.

## Optional final GEO/AEO pass (12 October 2026)

- The primary audit form offers an **unchecked-by-default** checkbox: **Include final GEO/AEO content pass**.
- When selected, the copied handoff requests Stage 6 AFTER the ordinary technical/site-quality checks, includes the source-read complete Skill and domain modes snapshots, links to the existing cross-provider `skills/geo-aeo-optimizer/SKILL.md` source and directs the receiving AI to return an audit of page-level extractability, provenance and a draft rather than altering any live site.
- When unselected, the handoff explicitly says **skip the optional final pass**. This is independent of optional Stage 3A search intelligence.
- Record whether a capable AI actually loaded the Skill, had only the in-workflow summary or did not run it. Linked Skills are reusable Markdown instructions, not a guaranteed installed ChatGPT plugin or website scan.
- The report must distinguish source-backed observation from proposed rewrite, and require human review/approval before editing or publication.
- QA: unchecked/checked output texts differ; long site URLs and mobile layout remain usable; original URL validation, clipboard state and menu unaffected; no promises of AI-citation improvements or automated edits.

## Acceptance checks

- Verify provider default/selection, one synchronous popup, 800px desktop width, mobile fallback, full Markdown or URL fallback, checked/unchecked GEO options, invalid URL, failed clipboard and blocked popup. Never claim automatic cross-origin paste or live AI execution.


1. Both HTML pages parse with no missing essential controls, zero duplicate element IDs, JavaScript syntax passes and owner-approved tracking-free Site Audit release; no third-party scripts in Site Audit. Affiliate Tools unchanged.
2. Every card has useful static text and an official working destination; no fake search result.
3. Hamburger toggles `aria-expanded` and visible navigation; local filter/clear works; audit input error/clipboard state reports honestly.
4. External source links retain `data-awinignore` and the page explains affiliate disclosure. No invented affiliate link or programme approval.
5. Check live GitHub Pages direct routes and smartphone/keyboard navigation separately; source commit is not proof of CDN deployment.
6. Human approval required before modifying live website configuration, publishing an audit outcome or enabling optional tracking or paid services.

**Page ownership:** keep the common tools as one resource, link through Site Audit and future Discover; update the current repo master before edits rather than rebuilding working behaviour from this note alone.

## Shared Constellation update (29 September 2026)

Both Site Audit launcher and Affiliate Tools HTML now include the reusable `../shared/link-sprites.css` and `../shared/link-sprites.js`, with five static labelled crosslinks before the footer and the shared `shared/link-sprites.json` dated manifest. The optional witch points to `seasonal/halloween-gifts.htm` between 1 September and 10 November inclusive. A winter icon change is scheduled in the same manifest for 25 November–31 December; no unbuilt Christmas destination is linked. Test date boundaries, manifest success/fallback, small-screen keyboard navigation, reduced motion, unique IDs and no Awin tag in the Site Audit application; existing resource/Affiliate Tools tracking unchanged. No affiliate conversion on editorial crosslinks. The standalone local review uses static fallback links only; candidate keeps shared dependencies.

## Books / Gifts extension (29 September 2026)

Standalone Affiliate Tools has one clearly labelled **Books / Gifts** final hamburger-menu entry, one prominent hero/jump button and a single large original HTML section **at the end of useful tool/method/report content, before the Constellation/footer**. It is a resource shelf, not another app, mandatory purchase path, duplicated resources hub or a purchased-course funnel.

The order is **legitimate free resources first** (especially [Laura Kalbag's freely readable `Accessibility for Everyone`](https://accessibilityforeveryone.site/), the author's 2017 title shared freely since 2025; explain that some listed tools may be outdated), then relevant physical books with real author/publisher references, optional geeky DIY/desk gift ideas (Tux, magnifier, rubber duck, Sherlock), and a modest Hocus Pocus/Practical Magic Halloween card cluster. This section is reachable without JavaScript through static anchors. Additional free technical tool cards: WAVE, WebAIM contrast, W3C Nu, IndexNow, Google Data Studio (renamed April 2026), Google Alerts. These are official launch links, not built-in live scans or connected accounts.

Film/affiliate evidence: official Disney Hocus Pocus and UK Disney+ page; specific Rarewaves Region-2 DVD `5017188882095` and public Awin Rarewaves merchant profile `70042`; public World of Books UK Awin merchant profile `116709`. These are ordinary factual/merchant links and affiliate **research leads only**, never a claim that our Awin membership is approved for those advertisers or that the offer is tracked/currently in stock. No Disney+ approved affiliate route established; ClickBank is not a verified legitimate Disney film source. The remembered name `Trust Partner` remains an open lead, not equated to a different company.

Floating star decorations are bounded, `pointer-events:none`, behind content and disabled by `prefers-reduced-motion`. The actual clickable sprite destinations are the labelled, keyboard-usable, JSON-driven shared Constellation links with normal static fallback. Halloween witch appears only 1 September–10 November inclusive and points to the committed evergreen Halloween page. No full-screen snow or overlays covering buttons.

Test final Books / Gifts nav position, hero action, all section IDs/anchor targets, accessibility free-book exact link, film direct sources, no invented commission link, five ordinary fallback stars, dates, no duplicate IDs, script syntax, live external URLs and narrow mobile layout. Deployment, account merchant acceptance, visitor tracking and a live Google/Bing query must be verified separately.

## 0.3 QA / release gate
Validate exact snapshot equality, source markers, unique IDs, source JS, regex presets, CSV quoted/malformed/BOM/TSV/duplicate/zero-impression cases, page mapping, exact-query multi-URL grouping (short queries, duplicate row deduplication, zero impressions, single-page/unmapped exports, result reset, limit and no extra handoff), no data inclusion without consent and consent revocation, opt-in sample limit, provider switching, one popup, copy-only, clipboard and popup failures, menu keyboard, mobile/reduced motion and no external requests in local standalone review. Source and simulated tests do not establish real browser/device/provider compliance. Test actual selected AI with Stage 6 on/off, actual reports on Swindon.org.uk and owner-confirmed Royal Orchid Thai Massage URL. Owner has approved source publication; these acceptance and retest checks remain outstanding until observed. Source commit, deployment and actual provider outcomes need separate receipts.

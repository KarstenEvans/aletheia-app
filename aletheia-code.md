# Aletheia Code

> **Version:** 0.1 beta
> **Status:** PROPOSED LIBRARY INDEX
> **Purpose:** Small reusable Aletheia procedures that do not belong in the canonical protocol.

## Rule
Keep this library small. A substantial workflow belongs in its own Aletheia app.

## Shared contracts

This file is **not** the full app-development manual.

- `aletheia-GUI.md` owns common interaction, device, popup/window, accessibility and fallback rules.
- `aletheia-dev.md` owns source-of-truth, page-spec, security, agent-budget/resume and test/release rules.
- `AGENTS.md` is only a short entry router.

A reusable procedure belongs here when several apps need the same small operation. Do not duplicate an entire page specification here.


## SITE-REACHABILITY-GATE
1. Test HTTPS/HTTP and www/non-www where meaningful.
2. Test `robots.txt`, `sitemap.xml`, `llms.txt`.
3. Record available DNS/TLS/HTTP/redirect evidence.
4. Distinguish origin responses from an AI provider's fetch/safety refusal.
5. Compare browser and automated retrieval when evidence exists.
6. Return PASS / PARTIAL / FAIL / INCONCLUSIVE.
7. Label findings OBSERVED / SOURCE / INFERENCE / UNVERIFIED.
8. Diagnose blockers before ordinary SEO optimisation.

**Full tool:** `aletheia-site-audit/aletheia-site-audit.md`

## DISCOVERY-FILES-GENERATOR
After a verified inventory, propose `robots.txt`, `sitemap.xml` and `llms.txt`. Inspect existing files first; never invent sitemap URLs; never call generated files live until fetched from production; treat `llms.txt` as supplemental; validate and retest after publication.

## DISCOVERY-CROSS-POLLINATION-GATE
1. Decide whether the target is a public explanatory page/app where discovery matters.
2. If a useful Swindon.org.uk counterpart exists, give it the concise answer-first/public-front-door role.
3. Keep deeper reusable knowledge, evidence and interaction in the Aletheia app/Knowledge layer.
4. Link Swindon.org.uk → deeper Aletheia and Aletheia → matching Swindon.org.uk resource/front-door page.
5. Check primary/secondary/spoken/AI-answer query variants, SEO title, meta description and clean slug.
6. Check descriptive headings, meaningful internal links, related questions and annotated Go Deeper sources.
7. Create a topic hub only when several substantive pages/cards genuinely belong together; do not create thin keyword/tag pages.
8. If two public pages are substantially duplicate, choose one primary/canonical version and link rather than cloning the copy.
9. Measure real impressions/clicks/referrals after publication where possible. Generated metadata is not proof of visibility.

**Orchestrator:** `aletheia-improve/aletheia-improve.md`

## Promotion rule
If a fragment grows into a multi-stage workflow, move it into a dedicated app and leave a pointer here. This prevents Aletheia Code and Aletheia AI Easy becoming bloated.

## SECONDARY-WINDOW-GATE
1. Ask whether leaving the current page would destroy useful task state.
2. If yes, secondary resources/search/external services may open separately.
3. On capable desktop browsers use the project's approximately 900 × 760 resizable/scrollable child-window pattern where useful.
4. On mobile/tablet or when popups are blocked, use ordinary new-tab/new-window fallback.
5. One click opens one destination. Do not attach competing handlers.
6. Exclude downloads, anchors, `mailto:` and `tel:`.
7. Open synchronously from the user's click when browser activation is required.

## TRUST-CHECK (composable Aletheia routine)

**Signature:** `TRUST-CHECK(target, mode="DEEP", jurisdiction="", context="", parent_task="")`.

1. If supplied as an add-on to an existing A2Z, Swindon, Discover or other task, complete that task first; append only the material trust findings, not a second independent search experience.
2. Resolve the exact business/product/app/website/claim identity, real operating jurisdiction and any explicitly supplied user region. Never infer precise physical location or default every visitor to the UK.
3. Apply the **single canonical** workflow at [`aletheia-trust-check/aletheia-trust-check.md`](aletheia-trust-check/aletheia-trust-check.md), including relevant regulator, reviews, accessible social/Reddit/Discord, fake-AI/fake-news and technical-source checks. The `mode` chooses FACTS/QUICK/DEEP/SCAM/TECH/NEWS/HEALTH scope. FACTS uses claim-by-claim verdict, strongest sources and limitations; preserve a separate qualitative trust indication for business/offer checks.
4. Use live sources only if tools actually provide access; record opened URLs/date and report `NOT CHECKED` without speculation when sources are unavailable. A `name + scam` match is a clue, never an automatic fraud conclusion.
5. Return the original useful answer first, then trust indication `reassuring / mixed / caution / insufficient evidence`, confidence, strongest evidence, conflict/gaps and risk-proportionate next steps. Report actual search coverage separately: `Live search completed`, `Live search attempted` or `Not live verified`. In standalone reports put the verdict first, evidence in the middle, and finish with a short standalone bold **Bottom line** and one practical next action; nothing follows. When evidence is insufficient, use a short coverage paragraph rather than empty unchecked sections. For credible scam risk include verified relevant **country-specific** official reporting routes. Never fabricate numerical scores or file a report without approval.
6. A static website invoking this routine may reuse **CTRL-V-AI-HANDOFF** below/above with a self-contained abbreviated contract and a canonical source link. The `.htm` page is merely a user-facing launcher, not a live verifier.

**Canonical app:** `aletheia-trust-check/aletheia-trust-check.md`. **Resources:** `aletheia-trust-check/aletheia-trust-check-rsc.htm`. Reuse it across apps rather than copying and drifting the rules.

## CTRL-V-AI-HANDOFF
1. Build the complete compact AI payload synchronously from already available page state.
2. Put it into an off-screen textarea, select it and attempt synchronous copy while the page still owns the user click.
3. Open exactly one selected AI destination immediately from that same click. Desktop may use the standard approximately 900 × 760 resizable/scrollable child window; mobile uses ordinary new-tab/window behaviour.
4. Keep the Aletheia page underneath and show: **Paste into the AI and send**.
5. Where secure Clipboard API is available, it may reinforce the copy operation, but do not await it before opening the provider.
6. If copy fails, reveal a small manual handoff textarea + Copy control. Never navigate the user to raw Markdown as the fallback.
7. Include the canonical app Markdown URL plus enough embedded instructions that the handoff still works when the receiving AI cannot fetch URLs.
8. Keep provider URLs in one replaceable map/select control. Remember the last provider locally when useful.
9. Label this architecture **HANDOFF**. It is not CONNECTED AI.
10. Test Chrome/Edge desktop, Android Chrome, and Safari/WebKit paste/popup behaviour independently.
11. For AI-first conversational `.md` systems: after the pasted full source, instruct the receiving AI to display **compact HELP followed by the first question in the same response**. For generators such as QI, use explicit RUN-FIRST exception. Never require two Start clicks/messages.
12. Check preloading status before enabling the one-click launch. Keep raw source links and provider URLs ordinary text links, not replacements for the full clipboard payload. No cross-origin auto-paste claim.


## DIRECT-REQUEST-HANDOFF

**Purpose:** Reuse the Trust Check 0.5.3 handoff improvement where a receiving AI fails to recognise a document-embedded research request. This is a HANDOFF, not a live connector.

1. Begin the prepared prompt with the actual concise natural-language request suited to the selected mode (for example, “Please search the web and verify the supplied claims against primary sources.”). Do not require a second RUN/START.
2. Follow with JSON-quoted target, mode, jurisdiction, context and source URL fields as applicable. Refer to long or multiline user text as the supplied target rather than duplicating it inside the request. Append the complete, unchanged canonical Markdown; no unresolved placeholders or competing task block.
3. Reuse CTRL-V-AI-HANDOFF: validated/preloaded source, synchronous copy before one fixed, allowlisted provider destination, ordinary mobile fallback, manual copy/open/save. Preview and save do not open AI. Invalidate the prepared preview when inputs change. Never auto-paste, submit or promise the receiving AI will use live search.
4. Use the receiving tool's actual evidence receipt and distinguish search attempted, completed or not live verified. User-reported Gemini success and Trust Check 0.5.3 simulated tests justify reuse as an experiment; independently retest each provider/device. Keep the canonical app workflow rather than creating a second method.

**Source:** [Trust Check page specification](aletheia-trust-check/aletheia-trust-check-page.md) and [method](aletheia-trust-check/aletheia-trust-check.md).

## OPTIONAL-GRAPHICS-GATE
1. Check that the graphics library loaded.
2. Feature-detect the actual required browser capability.
3. Attempt renderer/context creation inside error handling.
4. Show the rich graphics only after successful initialisation.
5. On failure, show a useful static/CSS fallback plus navigation and a concise error/retry path.
6. Respect reduced motion and cap expensive rendering where appropriate.
7. Diagnose the capability/dependency failure; do not disable graphics merely because the device is Apple, Android or Windows.

## ACCESSIBILITY-LAYER-GATE
1. Start with semantic accessible HTML; the shared component is enhancement, not repair.
2. Reuse `shared/accessibility-layer.css/js` before inventing another text-size/focus/read-aloud toolbar.
3. Mark only non-essential chrome with `data-aletheia-focus-hide`; keep the task, safety messages and exit route visible.
4. Mark one preferred `data-aletheia-read-region` when read-aloud should cover a specific region; selected text takes priority.
5. Feature-detect speech APIs and fail visibly but gently.
6. Do not label AI functions such as OCR, translate or simplify as local unless the page actually implements them.
7. Store only benign local preferences such as text size/focus; never infer or store diagnoses.
8. Test narrow mobile, keyboard, 200% zoom and reduced motion.

## ALETHEIA-CONSTELLATION-LINKS
1. Use the existing `shared/link-sprites.json` curated source of HTTPS destinations and dates rather than inventing per-page star lists.
2. Add contained, mobile-friendly HTML footer anchors (five useful static defaults), shared CSS/JS and visible labels, not decorative flying links over the page.
3. Render `🧙` Halloween special only for browser-local 09-01..11-10 inclusive; use default stars for 11-11..11-24 and January..August, winter icons for 11-25..12-31. Do not show an unverified Christmas destination.
4. No JS, failed manifest or cross-origin fetch must leave the basic five static links usable. Respect reduced motion, hover/focus pause, standard keyboard/touch and ordinary HTTPS editorial destinations with `data-awinignore`.
5. Test the dates and actual deployed routes. See `shared/README.md` and `aletheia-GUI.md` §21 for implementation and approval boundaries.


## BOUNDED-GO-WALKABOUT
1. Finish the user's main task first, unless brainstorming itself is the task.
2. Load `shared/aletheia-go-walkabout.md` for five angles, shortlist at most three meaningful possibilities, verify when able, challenge assumptions and STOP.
3. Separate creative leads from verified current data. For Job Search, only individually checked employer application pages may be labelled currently open.
4. Feed any accepted insight through Improve **once**, not recursively.
5. Preserve privacy and user confirmation on consequential actions.

## CHAT-COMMAND-BUTTONS
1. Show compact, content-width buttons for the app's existing explicit commands when the host genuinely exposes interactive chat actions. One deliberate click submits exactly the corresponding command as a new user turn. Adapt language-specific labels to the selected language.
2. Keep typed commands as the portable fallback. Do not render fake buttons, auto-submit on render, or confuse a chat action with direct audio playback.
3. Native dictation already supports stop-recording, edit, and Send on supported hosts; do not duplicate it with an unnecessary editor.
4. Verify actual clicks in the receiving AI, not just the Markdown instructions. Translator field evidence: a previous editable-card submit action worked; current HELP button behaviour remains to be tested.

**Example source:** [Aletheia Translator](aletheia-translator/aletheia-translator.md).

## ISOLATED-READ-ALOUD
1. Keep the native target sentence, pronunciation guide and source sentence as separate values. Pass only the selected native sentence to actual speech synthesis; choose a matching language voice, feature-detect availability, and never speak the pronunciation guide automatically.
2. For ordinary AI whole-response Read Aloud, emit the target sentence alone if independent sentence playback is unavailable. A separate NOTES user turn may return the saved guide and source without changing translation mode. This target-only + manual NOTES pattern was field-tested by the owner in Norwegian on 4 December 2026.
3. Genuine independent audio components may display notes separately; do not assume Markdown, timing, or visual boxes can change host speech. Automatic second assistant messages require actual host support. A one-click NOTES command remains a user action, not automatic output.
4. For Aletheia-controlled browser speech only, the existing optional visible exclusion convention removes marked text before speech, including multiline blocks and unclosed opening markers:

```javascript
function speechText(text) {
    return String(text).replace(/<\|[\s\S]*?(?:\|>|$)/g, '').trim();
}
```

Apply this only to the string passed to speech synthesis, not the original displayed data. The five filter cases were checked in Translator v0.1.12 (multiline, multiple blocks, unclosed, unmarked and notes-only). This is not a native ChatGPT/Copilot markup feature or a verified LibriVox encoding. Actual speech and matching voices remain device-dependent.

**Implementation:** [Translator HTML](aletheia-translator/aletheia-translator.htm) (`speechText`, `sayField`, `matchingVoices`); reuse existing ACCESSIBILITY-LAYER-GATE for ordinary page read-aloud. Do not duplicate the browser player or change shared accessibility code without approval.

## SUPPORT-ALETHEIA-MENU (optional pattern, proposal 0.1 — 2026-12-12)

**Purpose:** Offer voluntary support for keeping Aletheia free without interrupting its useful work. Owner requested a small coffee-cup support panel at the bottom of the existing burger menu. This is a shared code/design pattern, not an instruction to retrofit or deploy every app.

1. Place the panel after the normal navigation entries, separated by a quiet divider, inside the existing collapsed burger menu only. Opening the menu must not push the main page down: preserve the existing dropdown/overlay, touch, keyboard, focus, close and scroll behaviour. Do not add an always-visible donation banner, modal, floating button, sound or automatic prompt.
2. Suggested copy: **Support Aletheia** — “Help keep Aletheia's tools and knowledge freely available.” Use a small coffee-cup icon (decorative with accessible text). Suggested optional amounts are £3, £5 and £10; these are examples, not required payments, subscriptions or promises of benefits.
3. KISS: prefer one ordinary link to a centrally maintained, owner-approved Support Aletheia destination. That destination may offer one-off support through an approved provider and other approved support methods. Keep payment destinations and amount options central, rather than duplicating provider-specific links across apps. Do not invent a URL, account, payment preset or local checkout. Until a real destination is approved and verified, omit the live panel (a labelled design preview may be shown for review).
4. If a later implementation displays amount links in the menu, each must lead to a verified provider-supported amount or clearly open the support page for the visitor to choose an amount. Never imply that a payment has been made. Use the standard SECONDARY-WINDOW-GATE where needed to preserve current app state; one click, one destination. Explicitly exclude donation/payment links from Awin conversion (documented `data-awinignore` exception).
5. No payment fields, tracking scripts, new mandatory service, forced sign-in, automatic opening, or effect on free functionality. A missing or failed optional support link must not break navigation or the app. Keep payment handling with the approved external provider; do not describe contributions as charitable or tax deductible without verified legal status.
6. Reuse existing menu styles, no new icon library. A compact responsive panel may show a single link (“Support Aletheia”) or, where genuinely useful and verified, the three suggested amounts. All interactive targets must be keyboard accessible, with visible focus and comfortable touch sizes; check narrow screens and 200% zoom. No animation or promotional emphasis.
7. Before adoption, verify the chosen provider/recipient and live destination; test menu closed/open, no page displacement, keyboard/Escape, mobile scrolling, amount/currency accuracy if applicable, link isolation and the absence of any automatic transaction. Record source, deployment and browser verification separately.

### Minimal HTML pattern (illustrative build template; not a working payment link)

Insert within the existing dropdown, after ordinary menu items. Resolve the placeholder at build time only with an approved HTTPS destination; omit this section otherwise.

```html
<section class="menu-support" aria-label="Support Aletheia">
  <hr>
  <a href="{{verified_support_url}}" data-awinignore>
    <span aria-hidden="true">☕</span> Support Aletheia
  </a>
  <p>Help keep Aletheia's tools and knowledge freely available.</p>
</section>
```

Optional £3 / £5 / £10 choices belong on the central support page by default. Reuse the app's existing small-text and menu styling rather than introducing another global CSS or JavaScript dependency.

**Status:** Proposed reusable design; payment destination, provider, exact amounts and rollout remain subject to owner approval. No app implementation or payment integration authorised by this entry.

## AFFILIATE-REGISTER-UPDATE (0.1)

**Purpose:** Maintain reusable, low-maintenance affiliate routes for free Aletheia resources without making affiliate relationships a condition of access, factual advice, rankings or trust scores. Apps and courses remain free, with no client-service or course-sales model. Relevant affiliate referrals may support the project. Do not promise income.

**Canonical estate-specific register:** [shared/affiliate-register.json](shared/affiliate-register.json). This is a single editable data asset, not a new app, account, or runtime dependency. The network-neutral [Resource Builder skill](https://github.com/KarstenEvans/11-aletheia-enabled-workflow-skills/blob/main/skills/aletheia-resource-builder/SKILL.md) owns resource construction; its generic defaults remain unchanged.

1. Read the current site/property settings, existing resource page and register. Use stable IDs for programmes, merchant offers, book collections and free/non-commercial discovery resources. Keep market/property, programme status, canonical ordinary URL, approved tracked URL or converter rule, source URL/date, public link checked date, attribution checked date and notes separate. Resource identity is not seller offer or tracking route.
2. Discover only relevant offers and qualifying affiliate programmes; distinguish existing/approved routes, candidates, pending and unknown. Check official commission terms (one-off versus recurring; eligibility, duration, exclusions), source dates and actual account attribution separately. Never invent account approval, commission rate or earnings, expose tokens/private account data, or make applications without permission.
3. Audit stale or missing checks and propose only changed/new rows. Preserve absent records and existing independently tracked links; use ordinary direct links where attribution is unresolved. Mark unverified links and expired offers for review. A programme's existence or a MasterTag is not proof of acceptance or conversion.
4. Keep current owner-confirmed Bookshop UK direct route and existing widgets separate from Awin. The published GUI/Dev specify the current Awin MasterTag but Bookshop page notes conflicting publisher IDs: hold converter changes until property/account confirmation. Follow current GUI/Dev exactly-once placement and scoped exclusions; do not apply blanket ignore attributes to unrelated links. No silent converter conflicts, redirect chains or affiliate ranking.
5. Render approved routes at **build time** with Resource Builder; the public page must keep useful ordinary HTML if the registry, widget or network is unavailable. Add visible disclosure before commercial engagement. Do not mass-edit existing resource pages or replace direct library/publisher/source links. A central register change does not update generated static HTML until the selected pages are rebuilt, reviewed and deployed.
6. Default maintenance: a bounded periodic review (monthly proposed, or existing task review). Check changed programme terms, links and authorised aggregate referral results; produce a short exception list and propose corrections. No unattended publication, account action, spend or mandatory subscription. Only authorised sites/files are regenerated; existing file updates require owner approval.

**Optional offline build-time helper:** [affiliate-register.mjs](shared/resource-builder/affiliate-register.mjs) (Node 18+, no dependencies/network, no automatic file writes). From repository root:

```sh
node shared/resource-builder/affiliate-register.mjs self-test
node shared/resource-builder/affiliate-register.mjs audit shared/affiliate-register.json 2026-12-21
node shared/resource-builder/affiliate-register.mjs plan shared/affiliate-register.json proposed-upserts.json
```

A proposal is JSON with an explicit `as_of` date and `upserts` object containing arrays for `programmes`, `collections`, `resources` or `offers`. Existing records are merged by stable ID; absent records are retained; unknown groups and duplicate IDs are rejected. The command prints a draft change receipt and candidate register, never updates the original. Review all changes and obtain approval before replacing the canonical file. Audit is local metadata/freshness review only, not a network checker.

## BOOK-RESOURCE-LINKS (0.1)

1. Research a specific edition/format with a valid ISBN-13, original description, primary publisher/catalogue evidence, checked date, and independent edition verification. Keep retailer availability, library holdings and affiliate attribution distinct. Do not export invented ISBNs or present a search link as a confirmed edition holding.
2. Maintain the canonical subject book list, then prepare the import/export from those same records. Reuse existing lists across relevant apps rather than cloning them. Store independent library discovery (WorldCat or local public/academic library, preferably verified title/edition locator) and publisher/free resource separately from a purchase route. Public resources may show **Buy at Bookshop.org** if the exact approved destination is known, **Find in a library**, and **Publisher / source** as independent choices; ordinary free links must not be swallowed by advertising.
3. For UK Bookshop curated lists, preserve the confirmed storefront and direct affiliate links, original description, region and correct collection slug. Only use the existing owner-confirmed widget pattern (`https://uk.bookshop.org/widgets.js`, `data-type=list`, `data-list-slug` from the verified collection). Keep the ordinary collection anchor as a no-JavaScript fallback. The affiliate register records currently documented collections, not stock, rendering, sales or attribution. New widgets/lists require actual owner-owned destination confirmation.
4. The optional helper accepts an array or `{"books":[...]}` of JSON book records with `isbn13`, `description`, `edition_verified: true`, `source_url`, and `checked_at`. It validates ISBN-13 checksums, source/date fields, deduplicates matching editions, rejects conflicts/formula-like descriptions, and properly escapes commas/quotes. Retain full research provenance in the canonical list, not the importer.
5. Export the owner's two-column review CSV (`ISBN-13,description`) and, when the Bookshop interface requests only ISBNs, a headerless one-ISBN-per-line import file. Confirm current account importer format before upload; no account upload or widget creation is performed by the helper.

```sh
node shared/resource-builder/affiliate-register.mjs bookshop-csv books.json > books-review.csv
node shared/resource-builder/affiliate-register.mjs isbn-list books.json > books-import.csv
```

**Evidence:** [Bookshop page specification](aletheia-bookshop-page.md), [Bookshop task](tasks.md#bookshop-001--aletheia-bookshop--original-curation-and-discovery--7-december-2026), [Resource Builder card contract](https://github.com/KarstenEvans/11-aletheia-enabled-workflow-skills/blob/main/skills/aletheia-resource-builder/references/resource-card-contract.md), [WorldCat](https://search.worldcat.org/). Initial register source-read 21 December 2026; local helper syntax, 14 fixture assertions and actual seed-register audit passed. No live widget, purchase, retailer importer, account, attribution or device test performed.

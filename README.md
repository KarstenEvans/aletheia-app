# Aletheia Apps

Portable Markdown and HTML applications using the [Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) for evidence-aware AI tasks, with explicit provenance, honest capability limits and optional companion protocols.

Each app lives in its own lowercase folder. The portable Markdown file is the application; an HTML interface is added only when it provides a genuine benefit.

## Aletheia What's On

- [Open worldwide What's On](https://karstenevans.github.io/aletheia-app/aletheia-whatson/aletheia-whatson.htm) — location-first, worldwide, provider-neutral discovery of films, shows, fairs, attractions, history, art, walks, food and local tourism directories. Static AI handoff, not an embedded live events API.
- [Canonical Markdown](aletheia-whatson/aletheia-whatson.md) · [Travel books and resources](aletheia-whatson/aletheia-whatson-rsc.htm) · [Page spec](aletheia-whatson/aletheia-whatson-page.md). Export or manually import private `settings.md`.

## Scholarly research in Aletheia

For new and existing AI-facing apps where scientific, medical or scholarly evidence materially matters, load the single canonical [Aletheia Research Sources](https://raw.githubusercontent.com/KarstenEvans/aletheia-knowledge/main/knowledge/aletheia-research-sources.md) on demand. Apply relevant source coverage, provenance, preprint/publication distinction and deduplication; do not replace official domain sources, force irrelevant searches or require a paid API. Include this dependency in the portable workflow and any revised research handoff. Follow the Safe Bootstrap for permissions and verification.

## Start here for app work

- `AGENTS.md` — short router for coding/agent tools.
- `aletheia-GUI.md` — shared interaction, mobile, browser, link/window, accessibility and fallback rules.
- `aletheia-dev.md` — source-of-truth, page-spec, resumability, permissions, testing and reconstruction rules.
- `aletheia-code.md` — small reusable named procedures only.
- `tasks.md` — current implementation and verification work.
- `ideas.md` — ideas that have not yet been promoted into implementation.

For substantial HTML work, read the target app's current files and create/reconcile its `*-page.md` build specification. Do not rely on an old chat as the missing specification.


## Aletheia Trust Check

**Worldwide, source-led checking of pasted posts, facts, businesses, scams, fake AI and fake news.** A small browser launcher builds one evidence-checking prompt and opens the visitor's chosen AI; it does not itself search the live web. Swindon A2Z and other apps use the same portable routine as an optional add-on, never as a duplicate local engine.

- [Open Trust Check](https://karstenevans.github.io/aletheia-app/aletheia-trust-check/aletheia-trust-check.htm) (proposed GitHub Pages route; live deployment not verified)
- [Canonical Markdown routine](aletheia-trust-check/aletheia-trust-check.md) · [Free scam-reporting and fake-AI resources, books & gifts](aletheia-trust-check/aletheia-trust-check-rsc.htm) · [Page build spec](aletheia-trust-check/aletheia-trust-check-page.md)
- **Optional extra system/app fairing:** [Installable Skill or plugin packages](https://karstenevans.github.io/aletheia-app/integrations/aletheia-trust-check/index.htm) for supported ChatGPT/Codex, Claude, Gemini and Copilot-style hosts. This companion leaves the original Trust Check canonical method and browser launcher intact. Package files are GitHub-published; separate provider installation/testing is still pending.
- [Original unchanged source snapshot](aletheia-trust-check/aletheia-trust-check-original-2026-10-10.md) · [Reusable `TRUST-CHECK` primitive](aletheia-code.md#trust-check-composable-aletheia-routine) · [App tasks](aletheia-trust-check/tasks.md).

## Aletheia Job Search

- [Open Aletheia Job Search](https://karstenevans.github.io/aletheia-app/aletheia-job-search/aletheia-job-search.htm) — worldwide provider-neutral job search, verified-vacancy methodology, CV and LinkedIn gap checks, interview practice, portable private memory and scheduled-search prompt guidance. This is a static **HANDOFF** launcher, not a connected job database or active scheduled search.
- [Canonical AI system](aletheia-job-search/aletheia-job-search.md) · [Browser page specification](aletheia-job-search/aletheia-job-search-page.md) · [Private memory template](aletheia-job-search/aletheia-job-search-memory.md) · [Resources](aletheia-job-search/aletheia-job-search-rsc.htm).
- [Swindon live original](https://swindon.org.uk/apps/aletheia-job-search/aletheia-job-search.htm). The SwindonOrgUK GitHub mirror is **not yet reconciled** with the production source and has not been replaced.

## Aletheia Calisthenics

- [Open Aletheia Calisthenics Story Workouts](https://karstenevans.github.io/aletheia-app/Aletheia-calistenics/Aleteheia-calistenics.htm) — mobile-first guided bodyweight workouts with exercise zooms, calm browser narration, timed countdowns/rests, rotating rest facts, generated Zen/Tao music and the Calisthenics with Cats starter session.
- [Resources, free courses and Books & Gifts](Aletheia-calistenics/Aleteheia-calistenics-rsc.htm) · [Canonical app Markdown](Aletheia-calistenics/Aleteheia-calistenics.md) · [Browser page specification](Aletheia-calistenics/Aleteheia-calistenics-page.md).


## Apps

### Aletheia Shopping (Shop Price)

- [Open Aletheia Shopping](https://karstenevans.github.io/aletheia-app/aletheia-shop-price-app/aletheia-shop-price-app.htm) — local-first editable Grocery/DIY/Cars & Sports/Books & Gifts or Blank shopping lists, original AI barcode-photo handoff, sourced per-item/complete basket comparisons, and optional private \`shopping-list.md\` history chart. The HTML does not itself retrieve or certify live retailer prices.
- [Canonical instructions](aletheia-shop-price-app/aletheia-shop-price-app.md) · [Reconstruction specification](aletheia-shop-price-app/aletheia-shop-price-app-page.md) · [Current test status](aletheia-shop-price-app/tasks.md) · [Resources](aletheia-shop-price-app/aletheia-shop-price-app-rsc.htm).

### Aletheia Rice Intelligence

- [Open the rice-market research app](https://karstenevans.github.io/aletheia-app/aletheia-rice-intelligence/aletheia-rice-intelligence.htm) — on-demand source selection, evidence-first briefing handoff or optional authenticated Cloudflare Worker, and portable private Markdown settings/data with reviewed-only price history.
- [Specification, sources and deployment instructions](aletheia-rice-intelligence/README.md). The GitHub Data.md is an empty public starter, not anyone's private broker history.

### Aletheia Government Intelligence (introduction-only)

- [Open Government Intelligence](https://karstenevans.github.io/aletheia-app/aletheia-government-intelligence/aletheia-government-intelligence.htm) — separate low-capital, **on-demand UK public procurement and world sourcing research** derived from Rice Intelligence's methods. Start with NHS/school catering and named UK food distributors; identify potential legitimate lead referrals, **never automatically bid, trade, contact, import or purchase goods**.
- [Research instructions](aletheia-government-intelligence/aletheia-government-intelligence.md) · [Official source catalogue](aletheia-government-intelligence/aletheia-government-intelligence-sources.json) · [Settings](aletheia-government-intelligence/aletheia-government-intelligence-settings.md) · [Resources](aletheia-government-intelligence/aletheia-government-intelligence-rsc.htm).
- **Status:** source committed and inline-JS/static checks passed 21 Oct 2026; LIVE GitHub Pages/mobile/device checking pending. Broker/employer authorisation and disclosed commission agreements are required before any commercial introductions. Original Rice Intelligence unchanged.

### Aletheia Site Audit and Affiliate Tools

- [Site Audit browser launcher](https://karstenevans.github.io/aletheia-app/aletheia-site-audit/aletheia-site-audit.htm) — a static handoff page; actual evidence-based audit runs through the [portable Markdown workflow](aletheia-site-audit/aletheia-site-audit.md) in a capable AI.
- [Affiliate Tools](https://karstenevans.github.io/aletheia-app/aletheia-site-audit/affiliate-tools.htm) — one source-backed, shareable, free-first directory of official Google/Bing keyword and website tools, analytics, affiliate networks and practical ethical affiliate-marketing methods. No account is connected or paid search run by the directory.
- [Reconstruction and acceptance specification](aletheia-site-audit/aletheia-site-audit-page.md). Optional Search Intelligence is added to the site-audit results when actual source access is available. Aletheia Discover will link to the same resource when implemented, rather than duplicating it.


### Aletheia Learn

Learn by doing rather than letting AI quietly do the learning task for you. Aletheia Learn turns a real goal into a short attempt, coaching, retry, transfer and independent-check loop, while keeping accessibility support available.

- **Version:** 0.1.2
- **Status:** Working Markdown core + Ctrl-V browser doorway
- **Primary protocol:** Aletheia
- **Core rule:** remove access barriers without automatically removing the thinking that builds the skill
- [Open Aletheia Learn](https://karstenevans.github.io/aletheia-app/aletheia-learn/aletheia-learn.htm) — start a goal, choose a mode/provider, then use the one-click copy/open Ctrl-V handoff.
- [Resources, books, AI setup and phone-first learning kit](https://karstenevans.github.io/aletheia-app/aletheia-learn/aletheia-learn-rsc.htm)
- [Read the app](aletheia-learn/aletheia-learn.md)
- [Run/read the AI Fluency guided course](aletheia-learn/aletheia-learn-ai-fluency.md) — source-traced, provider-neutral AI learning using TOCC, FIT, verification and a real-work capstone.
- [Open the raw Markdown](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/aletheia-learn/aletheia-learn.md)

It distinguishes assisted task performance from evidence of independent learning and uses the H0–H5 **Hint Ladder**. Phone-friendly commands include `LEA`, `HI`, `PRA`, `TES`, `REC`, `REM`, `VIS`, `MAT`, `DRA`, `TBA`, `ANS`, `PRO` and `SAV`. The public HTML is deliberately a **HANDOFF** doorway: one Start click prepares/copies the learning contract and opens one selected AI; it does not claim a connected backend.


### Aletheia Language Learn

Learn the language you actually need today from real subjects such as cooking, work, travel, repairs and family life.

- **Version:** 0.2.0
- **Status:** Working Markdown core + Ctrl-V browser doorway
- **Primary protocol:** Aletheia
- **Optional companion:** [Thalia](https://github.com/KarstenEvans/thalia-protocol)
- **Languages:** Thai, Norwegian, German, French, English and other languages supported reliably by the host AI
- **Thai:** first-class script, tone/vowel-length, classifier/particle and active-pattern profile
- [Open Aletheia Language Learn](https://karstenevans.github.io/aletheia-app/aletheia-language-learn/aletheia-language-learn.htm)
- [Thai and language-learning resources](https://karstenevans.github.io/aletheia-app/aletheia-language-learn/aletheia-language-learn-rsc.htm)
- [Read the app](aletheia-language-learn/aletheia-language-learn.md)
- [Open the raw Markdown](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/aletheia-language-learn/aletheia-language-learn.md)

The browser doorway is now the simplest route: choose a language, real-life goal, mode and AI, then press **Start Language Learn**. It copies the compact specialist contract and opens the selected AI for paste-and-run. The raw Markdown remains the portable source of truth.

Language Learn inherits the general Hint Ladder, retrieval/transfer and active visual/matching/drawing patterns while preserving language-specific pronunciation, register and dialect rules. The app remains useful without voice, persistent memory, Astra, Odysseus, Codex, an avatar, Worker or web access.


### Aletheia News

A direct-first, evidence-aware news reader that discovers current reporting, groups coverage, traces reporting lineage, surfaces primary sources and supports independent research passes without copying full publisher articles.

- **Version:** 0.3
- **Status:** Working prototype / video-check HANDOFF (browser QA pending)
- **Primary protocol:** Aletheia
- **Infrastructure:** Direct browser discovery; optional personal BBC RSS Worker; provider-neutral video-verification prompt
- [Read the app](aletheia-news/aletheia-news.md)
- [Open the browser interface](https://karstenevans.github.io/aletheia-app/aletheia-news/aletheia-news.htm)
- [Open the resources page](https://karstenevans.github.io/aletheia-app/aletheia-news/aletheia-news-rsc.htm)
- [View source register](aletheia-news/aletheia-news-sources.json)
- [CHECK THIS VIDEO page specification](aletheia-news/aletheia-news-page.md)


### Aletheia Improve

A repository-aware maintenance launcher. Enter an Aletheia app/project or new idea; Improve refreshes current GitHub routes, searches for existing overlapping work, loads the relevant project rules and builds a provider-neutral improvement pack.

- **Version:** 0.1
- **Status:** Source build complete / live browser verification pending
- [Open Aletheia Improve](https://karstenevans.github.io/aletheia-app/aletheia-improve/aletheia-improve.htm)
- [Read the Improve workflow](aletheia-improve/aletheia-improve.md)
- [Repository memory/registry](aletheia-improve/aletheia-improve-memory.md)
- [Resources](https://karstenevans.github.io/aletheia-app/aletheia-improve/aletheia-improve-rsc.htm)

It prefers extending/reusing existing apps, Skills and knowledge collections over creating near-duplicates, and includes a canonical-name/spelling gate for speech-to-text ambiguities.

### Aletheia Windows Debloat Tool

A safe Windows rescue/debloat planner with an optional PowerShell companion for read-only diagnosis and narrowly scoped, exact-confirmation changes.

- [Open Aletheia Windows Debloat](https://karstenevans.github.io/aletheia-app/aletheia-windows-debloat/aletheia-windows-debloat.htm)
- [Canonical workflow](aletheia-windows-debloat/aletheia-windows-debloat.md)
- [Reconstruction specification](aletheia-windows-debloat/aletheia-windows-debloat-page.md)
- PowerShell companion: `aletheia-windows-debloat/windows-rescue-tool.ps1`
- Linked evidence/knowledge: Aletheia Secret Windows in `KarstenEvans/aletheia-knowledge`

The 1 October 2026 Aletheia Improve pass repaired the previously truncated PowerShell companion and added a read-only free-space snapshot for hibernation, pagefile use, Delivery Optimization cache/status and VSS shadow storage. **Windows 10/11 execution testing is still pending**, so this is a source candidate rather than a claim of fully verified device behaviour.

### Aletheia Legal Check (local draft, testing pending)

A source-led UK legal-research workflow is being prepared under the canonical name **Aletheia Legal Check**, with proposed application filename `aletheia-legal-check.md` (version stored inside the file). It will require actual official-source lookup and an honest source-by-source receipt, or a visible `NOT LIVE VERIFIED` fallback where the chosen AI has no retrieval tools. Its separate technical reference is `aletheia-uk-legal-sources.md`.

**Not yet a published app:** the v0.4 Markdown, HTML page specification, knowledge cards, resources and optional Storyteller story are local review drafts pending imported-AI and browser/API tests. See [ideas.md](ideas.md) and [tasks.md](tasks.md) for scope and release gates. Do not confuse a static resources page with a functioning CHECK search tool.

### Aletheia Storyteller

An illustrated, narratable browser reader for portable Markdown adventures and character biographies. It uses named image hotspots for smooth pan and zoom, a searchable story/BIO index and optional `[bio-Filename.md]` inclusion.

- **[Open the Storyteller app](https://karstenevans.github.io/aletheia-app/aletheia-storyteller.htm)** (public GitHub Pages website, not a raw source file).
- [Current story index](stories/stories.json), including *ToomorrowMan and the Missing Yesterday* and five separate character biographies.
- [Story format, camera commands, image inventory and biography includes](aletheia-storyteller.md).
- [Canonical page build/QA specification](aletheia-storyteller-page.md).
- [Resources, narrated biographies and TooMorrowMan channel](https://karstenevans.github.io/aletheia-app/aletheia-storyteller-rsc.htm).

Published stories are explicitly listed in `stories/stories.json`; a static web page does not automatically enumerate all GitHub files. Some original first-story image references currently have no corresponding image in GitHub; recover those assets before claiming the visual story is fully illustrated.

## Repository structure

```text
aletheia-app/
├── aletheia-learn/
│   └── aletheia-learn.md
├── aletheia-language-learn/
│   └── aletheia-language-learn.md
└── aletheia-news/
    ├── aletheia-news.md
    ├── aletheia-news.htm
    ├── aletheia-news-rsc.htm
    ├── aletheia-news-worker.js
    └── aletheia-news-sources.json
```

More Aletheia apps can be added as separate folders following the same portable, reconstructable and human-editable pattern.

## Licence

No licence has been selected yet. Public visibility alone does not grant permission to copy, modify or redistribute the contents.

## Aletheia Writing Vibe

- [Public Writers library](Writers/README.md), starting with [Terry Pratchett](Writers/aletheia-terry-pratchett.md), [his resources](Writers/aletheia-terry-pratchett-rsc.md), [41 Discworld + 23 selected other works CSV](Writers/terry-pratchett.csv) and [explicit writers.json manifest](Writers/writers.json). The static browser page now offers reviewable three-file downloads; publishing to GitHub remains an authorised separate action.


- [Open Writing Vibe](https://karstenevans.github.io/aletheia-app/aletheia-writing-vibe/aletheia-writing-vibe.htm) — paste/upload text and clean Facebook UI noise locally; prepare an explicit external-AI research pack. This static page does not scrape, browse or itself create a verified AI-written profile.
- [Canonical workflow](aletheia-writing-vibe/aletheia-writing-vibe.md) · [Page specification](aletheia-writing-vibe/aletheia-writing-vibe-page.md) · [Resources](aletheia-writing-vibe/aletheia-writing-vibe-rsc.htm).


## Aletheia Humour — Sketches

Original interactive AI sketches, using the user's selected AI and optional real browser AI, with portable Markdown and Humour Keys.

- [Open Sketches](https://karstenevans.github.io/aletheia-app/aletheia-humour/sketches/index.htm)
- [Argument Room](https://karstenevans.github.io/aletheia-app/aletheia-humour/sketches/argument-room/aletheia-argument-room.htm)
- [Bridge Guardian](https://karstenevans.github.io/aletheia-app/aletheia-humour/sketches/bridge-guardian/aletheia-bridge-guardian.htm)
- [Instructions and source](aletheia-humour/sketches/README.md)

Source installed at the owner's requested location; real-device/model/voice checks remain pending.


## Aletheia Voice Studio (2026-10-23)

- [Open Voice Studio](aletheia-voice-studio/index.htm): original voice descriptions, consent-based local recording, WAV export, and links to Qwen3-TTS.
- [VoiceVibe library](aletheia-voice-studio/voice-vibes/index.htm): explicit JSON manifest, descriptive Markdown and provisional spoken transcripts. **Public WAV examples not yet uploaded**; available in the separate complete downloadable prototype ZIP. Reuse existing Mini-AI-Me, Writing Vibe, Humour, Avatar and Storyteller apps rather than duplicating them.

### Aletheia AI for Seniors and Course Vibe

- [AI for Seniors](aletheia-learn/aletheia-ai-for-seniors.md) — eight original, teacher-first everyday AI lessons; portable Markdown pilot, free-first, no assumed ability based on age.
- [Course Vibe](aletheia-writing-vibe/aletheia-course-vibe.md) — general-purpose instructional design skill; includes the Open Possibility Principle independently of Go Walkabout.
- Pilot and cross-provider testing pending; no dedicated HTML route claimed.

## Aletheia Check

[Portable specification and run instructions](aletheia-check/aletheia-check.md) — v0.1 offline developer validator for required files, JSON syntax, selected static local HTML links and literal regression assertions. No AI or npm dependencies; Node.js 18+. PASS / FAIL / NOT_TESTED receipts, no automatic edits. Companion to Aletheia Improve; Storyteller preflight remains unchanged. [Source](aletheia-check/check.mjs) · [Tests](aletheia-check/test.mjs).

**Aletheia Check 0.2 — live Swindon:** [instructions](aletheia-check/aletheia-check.md#live-swindonorguk--02) · [live checker](aletheia-check/live.mjs) · [production profile](aletheia-check/swindon-live.json). Production site is current; mirror is historical. Actual network run pending; nine local Node fixture tests passed.

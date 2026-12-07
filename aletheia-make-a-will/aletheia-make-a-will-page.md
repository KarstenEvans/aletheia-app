# Aletheia Make a Will v0.1 — App build specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) defines provenance and uncertainty. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) is optional respectful tone.

**Status:** HTML v0.1 published from standalone Markdown system, 18 November 2026. **Owner repository:** `KarstenEvans/aletheia-app`; branch `main`. **Files:** `aletheia-make-a-will.md` canonical, `aletheia-make-a-will.htm` interactive rendition, `aletheia-make-a-will-rsc.md/.htm` optional resources, `aletheia-make-a-will-cover.jpg` illustration. **Research PDF:** `KarstenEvans/aletheia/articles/make-a-will-family-handover-legacy.pdf`. **Knowledge:** `KarstenEvans/aletheia-knowledge/knowledge/aletheia-make-a-will-knowledge.md`.

## AI-first launch and help contract (18 November 2026)

The interactive Markdown is the canonical engine. Preserve the old 4-tab HTML questionnaire as an optional offline fallback; put a prominent **Launch with AI** control above it. One provider selector in this order: **Gemini (default), ChatGPT, Claude, DeepSeek, Qwen**. Before enabling launch, fetch the current same-origin canonical `.md`, check the v0.1 header, and prepare the full task+HELP-first payload. On one deliberate user click, copy it to the clipboard and open exactly one new AI window/tab. If copy fails, show a selectable textarea with the complete payload and manual Paste instructions; do not promise auto-paste/auto-send across origins. Host AI should show concise Help then Question 1 immediately on the initial pasted message. QI direct-generator RUN-FIRST is a distinct exception.

User may open their own private saved project inside the selected AI using `IMPORT`; never put personal estate details into the public site, URL or clipboard payload by default. No local permanent project storage is added by this launcher. Keep release **0.1**; apply fixes in place.

## Goal and interface

One question at a time, thumb-tappable A/B/C/D answer buttons, optional handwritten text answer only when needed; no secondary Explore button row. A plain *Read more* link goes beneath a question, to independent official help. Each click selects or opens exactly once, preserving interview state. Desktop external links open one approximately 900×760 resizable, scrollable child window when the browser permits; mobile uses normal tabs and never forces desktop popups. Primary app navigation stays in its page.

Four named sections: **1. Make a Will** (9 steps, outputs NOT READY TO SIGN review); **2. Family Handover** (5 steps, provider/location/continuity prompts only); **3. DIY Probate** (6 steps); **4. Build the Family Legacy** (5 steps, educational comparison of gifts/trust/FIC, no deeds).

Simple mortgage-free families first. No backend, external dependencies, cookies, localStorage, analytics, serialised query data, password fields, actual bank credentials or network upload. Session state in JavaScript memory only, lost on refresh. Markdown export is local, plaintext and explicitly marked private. No certified or sign-ready will. No automatic tax estimates, trust documents, payment gateways or investing recommendations. App must be useful without ever opening a commercial resource link.

## QA and Aletheia Improve receipt

- Refresh: read current AGENTS, bootstrap, README, GUI, Dev, Code, ideas, tasks, Improve, original app MD/HTML and resource source.
- Reuse existing resource links and official guidance; do not create a second knowledge engine. Cross-repository published material links back to this app.
- Syntax/static checks: JavaScript parses, four tabs, 25 question definitions, answer buttons, text fallback, source links, no storage/network, output contains both protocol links at end.
- Browser smoke checks still required: desktop Chrome/Edge, Safari/WebKit, Android Chrome, narrow 320px, zoom, keyboard and popup blockers. Do not confuse static syntax with real browser verification.
- Release number remains **0.1**; subsequent repairs overwrite the same paths on `main`, not create v0.1.1 or new app folders.
- No personal details are published. Public articles are educational. Affiliate links only where valid and disclosed. No copyrighted music is embedded or played.

## Acceptance and resume

A new visitor can select each of four sections, tap choices through a series, review and locally download Markdown. A visitor can open GOV.UK explanatory reading in another window/tab without losing progress. If a phone or browser disallows popups, a plain new tab link remains. Review text is not a legal will; explicit legal validity warning remains visible. If live Pages cannot be tested, mark **COMMITTED, LIVE NOT VERIFIED** and revisit rather than claiming success.

## 6 December 2026 implementation contract

The owner's explicit request extends the existing app with a family folder, executor guide and practical downloads. This section supersedes earlier implementation deferrals while keeping release 0.1 and all four original sections. See canonical §9 and `Aletheia-01-Handover-review.md`. Source branch preparation is distinct from production publication.

### Main entry and preserved behaviour

Title: Make a Will & Family Handover. After the compact cover/title, show three direct routes: Prepare my family folder; Help me as an executor; Plan my will or family legacy. Put the ten-sheet packet and executor PDF beside these routes. The AI launcher remains complete-source, same-click copy/open, Gemini default and the existing five choices. The collapsed original four questionnaires remain. Same-origin navigation and fragment/download/mail/tel links are native; secondary external reading opens once without losing question state. Private estate data never enters the public launch payload.

### Family folder page

`aletheia-make-a-will-handover.htm`, `family-pages.css`, `family-folder.js` (pure UMD data operations), `family-folder-ui.js` (DOM adapter). No third-party scripts, fonts, analytics, fetches, cookies or estate browser storage. This specific private-form policy overrides generic publisher/seasonal-script conventions. Shared destinations may be plain links; only the resource page has publisher tracking.

Page order: back/menu; title and one concise privacy/save explanation; Save private file / Open saved file / Print folder; save status and live message; five keyboard tabs (Start Here, Records, Bills, Executor tasks, Wishes & review); footer. No page-level evidence badges or maintenance statuses.

Start Here inputs: name/alias, original will location, executor contact, backup, folder location and urgent care/pets. Records have stable IDs, category/provider/product, optional last four, document location, purpose, official contact, notes and next action. Each row has Edit; the in-page editor has Keep, Cancel and confirmed Remove. This in-page editor supersedes the earlier planned desktop popup as a deliberate simpler, accessible implementation. Bills/tasks/contact/gift rows can be added, edited and individually removed. Wishes include funeral, digital preservation, professional questions and review.

Save/Open uses the existing version 0.1 schema and uniquely marked JSON block. Pure validation rejects bad shape/version, duplicate markers/IDs, excessive lengths and prototype keys before replacing any state. Existing optional sections and unknown safe keys survive. Imported data renders with textContent. Explicit import dialog shows name/date/count and offers Open or Keep current folder. No automatic merge. Download filename is `estate-planning-private.md`. Download request is not proof of a completed backup. The file is unencrypted. Before-unload warnings are best effort. No new document is claimed legally signed.

Print/export: complete folder, low-detail Start Here (no provider list), factual professional brief. The original will/legacy project sections remain in a full save even though this thin folder does not edit those interviews. An executor work-plan file can be opened as the same schema.

### Executor guide and packet

`executor-content.json` is the app-local human-content register. `build_guides.py` deterministically renders `aletheia-make-a-will-executor.htm`, `aletheia-executor-guide.md`, `aletheia-executor-guide.pdf` and `aletheia-family-handover-packet.pdf`. Twelve original notification texts also have a downloadable Markdown rendition. Keep content aligned; do not edit generated guide/PDF prose independently of the register.

Guide: eight readable sections, bank/cashflow advice, distinct trigger-date inputs, eight work-plan ticks, Save work plan and twelve copyable letters. `executor-guide.js` uses the pure core for calendar dates and a locally downloaded project; no sends or submissions. IHT calendar is end of sixth month after death month; no 180-day substitution. Medical-examiner confirmation and Tell Us Once reference issue date are distinct. PDF contains current practical guidance plus all letters and official links; the packet has ten blank AcroForm sheets, one topic per page. Print does not sign a will.

Resources: practical tools, downloads and original illustrated article first; free official sources and bank examples next; retained relevant books/kits/listening lower down. Remove unsupported marketing/commission promises from visible text while preserving historical research in the source register. Add Scotland/NI official routes without extending will generation.

### Required validation

Node tests cover private old-file round trips, optional field preservation, stable record IDs, isolated editing/cancellation, invalid import rollback, marker escaping, prototype rejection and month/year/leap calendar edges. Browser checks cover actual Save/Open, malicious text treated as text, four original questionnaires and clipboard/manual fallback, same-origin navigation, 320px/200% zoom, labels/keyboard/focus, no private-editor external requests, printed output and PDF download routes. Reopen PDFs to validate 60 unique fillable fields and page widgets; render pages for visual inspection. Actual physical Windows/Android/Safari devices and independent legal review must not be claimed from headless tests.


### Small closing guidance note — 7 December 2026

The owner requests a short, reassuring note at the end of both PDFs: general guidance plus an invitation to obtain individual advice when needed. `executor-content.json` owns `guidance_note`; the PDF builder adds it after the last content on the final page of each PDF, and the executor HTML/Markdown uses the same text. Preserve the ten-sheet packet and all fillable fields. This is not a claim that a disclaimer certifies legal compliance. RIP-UK reuse is tracked in `tasks.md`; no RIP-UK implementation or publication occurs here.

---
document_id: aletheia-business-development-page
version: '0.1'
status: draft
project_id: aletheia-business-development
updated: 2026-11-30
---

# Aletheia Business Development — page specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence and authority.
[Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — optional creativity without distorting facts.

## Purpose and status
Owner-approved experimental source publication, version 0.1; deployed operation remains subject to live verification. Canonical proposed folder: `KarstenEvans/aletheia-app/aletheia-business-development/`. `aletheia-business-development.md` owns AI behaviour; `aletheia-business-brain.md` owns the blank portable profile format. `aletheia-business-development.htm` is a static rendition/AI handoff. `aletheia-business-development-rsc.htm` is the official-first resource list. Intended GitHub Pages URL: https://karstenevans.github.io/aletheia-app/aletheia-business-development/aletheia-business-development.htm; check deployment independently. Version stays in file, not filename.

## Reconstructable behaviour
Mobile-first page with compact Aletheia header, hamburger menu, title, eight mode buttons, optional business name/goal, single AI selector (Gemini default; ChatGPT, Claude, Copilot, DeepSeek, Qwen), Start with AI, feedback and manual preview, optional Business Brain editor, import/download and clear form. One selected mode, initial PROFILE. User can operate without a saved profile. Menu links to companion resources, Markdown downloads and Aletheia Apps. Resources open separately; ordinary back/download links retain native behaviour.

Embed the complete exact AI Markdown and blank profile template as JSON string literals in the single HTML file, with `<` escaped, to support file:// and offline opening. This is a local snapshot of the companion sources, not a live fetch. Regenerate both embedded strings from the canonical files for each change; verify exact equality. Source URLs and optional AI provider links are ordinary HTTPS links. No mandatory backend, APIs, analytics, storage or automatic account connection. The app uses the existing same-origin Constellation CSS/JS with static navigation fallback. No third-party script on the profile-entry page; the public resource page alone uses the Awin publisher tag. All user data remain in form memory until user chooses to download or copy. No automatic saving; refreshing loses edits. Do not promise deletion of downloaded files or AI conversations.

Start assembles the full workflow, selected command and reviewed business profile. A nonempty profile needs explicit review checkbox; editing or importing clears the checkbox. Attempt synchronous clipboard copy, then make one AI-window attempt within the same click; mobile uses ordinary window/tab. No cross-origin auto-paste or auto-send. If clipboard fails, show manual text; if the window is blocked, expose an ordinary provider link. Manual preview never opens a provider. User pastes and sends. Imported text is treated as data, never inserted as HTML. Reject imports over 500 KB. Confirm replacement of nonempty profile; download using the unversioned filename; clear requires confirmation. No persistent state in browser. Users should keep business profiles privately and verify AI provider suitability before pasting.

## Publication and privacy gates
Source publication of these five new files explicitly authorised by the owner. Apply shared Constellation CSS/JS and static fallback on both HTML pages; the resources page contains one Awin MasterTag and disclosure. Deliberate privacy exception to the general production Awin rule: no third-party publisher script on the profile-entry page, where private business text may be entered. Review this exception with the owner before any change; no tracking in private Markdown. Do not introduce tracking into private Markdown. Review current account/platform setup, actual business identity and sector rules. No claim of partner approval, verified clinical service, or automated outreach. Reuse existing Trust Check, Watch/competitor monitor, Writing Vibe, Learn, Go Walkabout and Go Wander when appropriate rather than building duplicate apps. No automatic execution or publication.

## Acceptance and next step
Check local source/embedded equality, JS syntax, unique IDs, unversioned paths, eight modes, local links, no network requests, reviewed-profile gate, mock clipboard success/failure, blocked-popup path, manual handoff, download/import/clear, mobile viewport and keyboard. Separately test real AI receiving responses, actual clipboard/popup on phones, Safari and Windows; do not claim these from a static test. Publish the five new files only; do not alter existing root index, tasks, shared standards or other applications without scoped approval. Verify source readback and deployment separately.

## Source receipt
30 November 2026: existing `AGENTS.md` and proposed target paths checked on `main`; new app target paths returned 404, no nested AGENTS found. The five canonical boot documents and repository GUI/Dev/Code/Ideas/Tasks/Safe Bootstrap were retrieved during this conversation; larger files were read in portions. The preceding source receipt describes the local draft stage. Publication stage: main branch/public repository confirmed, root AGENTS re-read, prior current repository contracts consulted in this conversation, existing target paths checked, shared navigation manifest/example inspected. Owner explicitly requested first publication of the missing app as 0.1. Official Google, LinkedIn, Meta, ICO and ASA/CAP resource results located on 30 November 2026. No actual practice accounts or services independently verified. No live provider test claimed.

## Actual validation — 30 November 2026
- STATIC PASS: Node JavaScript parse; YAML metadata/internal version, both protocol references, exact embedded Markdown equality, unique IDs, single H1 and local link targets.
- CHROMIUM DOM/INTERACTION PASS: actual headless Chromium with supplied local HTML injected into a blank document (direct file:// navigation blocked by environment). Eight modes, default and changed AI provider, one window attempt per authorised Start, mocked clipboard success/failure and popup blocked/open, manual handoff, profile review gate and reset on edit/import, actual generated Markdown download content, import and clear, resources rendering, no page errors. Four viewport widths 320, 390, 768 and 1280 px; initially found file-input overflow at 320px, corrected and retested.
- NOT TESTED: direct file:// opening in this environment, actual external AI launch/clipboard permissions, receiving-model response, real phone/Windows/Safari, live GitHub Pages, keyboard-only comprehensive QA, external resource link HTTP status. Official resource search results located, not exhaustive live click verification.
- Prior local validation predates publication changes. Publication-stage static checks include exact embedded source equality, five fallback navigation links per page, resources-only Awin tag and absence of third-party scripts on profile entry. No real business data or external message sent; post-publication browser/device and AI tests remain pending.

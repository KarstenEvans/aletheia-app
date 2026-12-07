# Make a Will: family handover implementation

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) records sources, changes and validation. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) supports considerate tone.

Version 0.1. 6 December 2026. Source review candidate; not production-published.

## Result

Extended the original four-section app with a local family folder, executor guide, twelve original notification letters, ten-sheet fillable PDF packet, executor/letters PDF, distinct-trigger date planner and updated resources. Preserved the full canonical Markdown, five-provider AI launch, manual fallback, original 25-question offline questionnaire, cover, family-legacy material and existing illustrated article.

The earlier attachment-only comparison was not an inventory of the deployed project. The repository already specified handover, cashflow, executor help and a resumable private project. The implementation fills that browser gap rather than claiming those concepts are new.

## What changed

- Family folder: Start Here, provider/document records, bills, tasks, contact log, gift notes, wishes, digital preservation and professional brief; separate records for multiple pensions at one provider.
- Actual Add/Edit/Keep/Cancel/confirmed Remove, stable record IDs, explicit local file Save/Open, reviewed import replacement and preserved old v0.1 project sections/optional fields.
- Unfinished entries must be kept/cancelled before saving or printing. Invalid imports leave current work intact. Removing a list entry cancels a pending edit rather than shifting its target.
- A low-detail Start Here sheet omits the provider inventory. Full folder and professional brief print as readable headings/cards, not raw Markdown tables.
- Bank/cashflow advice covers a trusted adult child as a possible joint holder, withdrawal/overdraft/ownership implications, bank-specific checks and alternatives. Mandates/attorney appointments remain distinct; no promise that a bank can never restrict an account.
- Executor guide covers accepting/declining the role, first actions, banks, essential payments, property, notifications, valuation/probate, debts, distribution and digital preservation. Original letters require human completion and sending through official channels.
- The packet has ten A4 pages and 60 actual fillable fields. The executor PDF has 21 pages: eight practical sections, twelve letter pages, one official-links page. PDF outline entries make sections/letters individually findable. Existing illustrated article URL was checked and returned a PDF.
- Resource page now begins with actual tools and downloads. Retained official help and relevant books/kits/listening. Previously unsupported future-product/retailer and commission claims stay in the source history rather than visible advice. Scotland/NI have official routes only.
- Canonical §9, page specification and resource Markdown describe the actual implementation, privacy exception, schema, dependencies and acceptance tests. No shared GUI/Dev/Code or other repository was edited.

## Validation actually performed

1. Fourteen Node data/calendar acceptance tests passed: older-file/optional-field round trips, multiple pensions, isolated edits, no ID reuse after deletion, failed edits, duplicate IDs, invalid category, duplicate/missing data markers, marker-like user text, text injection, prototype keys, unsupported schema, overlong input, low-detail export and leap/month/year boundaries.
2. Local real Chromium checks passed: fictional Save/download/reload/Open; isolated Edit/Cancel; corrupt-import preservation; imported HTML remains text; bills records; no external request from private folder; separate Start Here print; 320px layout and enlarged-root-text check; keyboard tabs; all four original modules; full-source AI launch; exactly one AI window call; blocked-window/manual fallback; three independent date triggers; work-plan download and twelve letters.
3. Additional browser regression checks cover unfinished edit/save gating and deletion during an edited bill list. Results are recorded in the task entry once the final run passes.
4. Static checks: unique IDs, label targets, local resource/download paths and inline/external JavaScript syntax. `git diff --check` passed.
5. PDF checks: reopened files; exactly ten packet pages, 60 unique fields and 60 widgets with appearance streams; fictional fill saved/reopened with matching canonical/widget values; generated page images and contact sheets inspected. An initial unembedded-font spacing issue was corrected with embedded Liberation Sans; final blank/fill sample is readable with no clipped labels or fields.
6. Source/link checks: original article PDF 200; Scotland route 200; an obsolete Northern Ireland URL returned 404 and was replaced using the current official directory; current Bookshop product/storefront and Lawpack links returned 200. MoneyHelper and Ryman did not permit the command-line fetch; their established links were retained without claiming price/availability or actual browser access. Public-site features were examined, not paid competitor downloads.

## Limits and remaining review

- Chromium was a local automated test environment, not physical Windows/Android/iPhone or Safari/WebKit. The cloud preview could not connect to the local server; no cloud-preview success is claimed. The initial system browser wrapper and Playwright browser download were unavailable; a separate temporary testing-only Chromium package enabled local checks and is not a runtime dependency of the app.
- No receiving-AI conversation was submitted. Tests verify payload preparation/one window/manual fallback, not provider interpretation.
- No independent solicitor/tax-adviser signoff. The app remains a planning/organisation tool, with no final signable will, trust deed, tax verdict or legal certification.
- No private real records used, uploaded or committed. Sample test records are fictional. No third-party code on private form pages; resource-page publisher script and shared navigation are separate.
- IHT payment and filing are distinct. The public guide directs users to current HMRC instructions; no automated IHT400 filing-date calculation is supplied. Official public guidance and manual wording on filing time limits differ in precision, so no extra precise filing clock was invented.
- Review branch only. No merge, main-branch deployment, new reminder, banking change, account login, email or spending.

## Reproduce and resume

Owning folder: `KarstenEvans/aletheia-app/aletheia-make-a-will/`. Branch: `improve/make-a-will-handover`. Run `node tests/family-folder.test.js` from this folder. The browser test starts its own local HTTP server and uses Python Playwright; optionally set `ALETHEIA_TEST_CHROMIUM` to a local Chromium executable. `build_guides.py` uses Python ReportLab and Linux Liberation Sans TTF files; it makes no network requests. PDFs remain ready to use without rebuilding.

Next smallest step: human review of the app pages/PDFs and bank wording, then explicitly authorised publication and a live-page check. Do not repeat the source inventory or re-create the original documents. Preserve all existing user project fields when extending the editor.

## Closing guidance note — 7 December 2026

Added the owner's short, friendly professional-advice note to the end of both PDFs and the executor web/Markdown guide. Wording lives in `executor-content.json`; the generator keeps each format aligned. The executor source-list spacing was adjusted to retain 21 pages. The packet retains ten pages and all 60 fields. Final pages were rendered and inspected; strict PDF parsing, page counts, field/widget appearance checks and saved-copy readback passed. RIP-UK reuse is recorded in `tasks.md`, with one canonical guide and a source review before implementation. No legal certification or publication is claimed.

## PDF publication — 7 December 2026

Owner explicitly requested publication of both rebuilt PDFs. Main already contained PR #8's original PDFs; this update applies the closing-note changes and matching sources onto the current main branch, preserving later Bookshop/merchandise tasks. Root instructions, bootstrap, README, GUI, Dev, Code and ideas match the sources read for the implementation; current tasks and app/source changes were inspected. Strict parsing confirms ten packet pages/60 fields and 21 executor pages, with the note on each final page. Live-download verification follows the publication commit.

Publication verified: commit `9fecc4e2312d98f004241e06817ef59ded3571cf`; GitHub Pages run `47796807303` build/deploy/report all succeeded. Both ordinary public PDF URLs returned HTTP 200 and application/pdf, and their bytes match the committed Git blob hashes. Strict parsing of the live responses confirms the final note, ten packet pages with 60 fields, and 21 executor pages.

---
document_id: aletheia-sandbox-page
version: '0.2'
status: development-prototype
updated: 2026-12-09
---

# Aletheia Sandbox — browser build specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence and authority · [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — communication and creative exploration.

Owner approval 9 December 2026: settle name Aletheia Sandbox, build first prototype, improve ClipPipe, publish development work to GitHub. Not a 1.0 public release or approval for unrelated access/automation.

## Canonical sources

[Research/design](aletheia-sandbox.md), [tasks](tasks.md), [HTML](aletheia-sandbox.htm), shared [ClipPipe core](../aletheia-clippipe/clippipe-core.js), [UI](../aletheia-clippipe/clippipe-simple.js), [simple ClipPipe](../aletheia-clippipe/clippipe.htm). Original Operator [index.html](../aletheia-clippipe/index.html) preserved. Browser Pages candidate: https://karstenevans.github.io/aletheia-app/aletheia-sandbox/aletheia-sandbox.htm — deployment and real-browser checks pending.

## KISS interaction

Header/title + hamburger details: packet destination Agent A/B, export/restore, advanced Operator, resources, privacy/terms note. Main: status and STOP/resume, select dedicated folder in read mode, list up to 250 root entries and show safe text names, explicitly read a selected text file into visible task, prepare one UUID task, inspect outgoing packet, copy and manually open selected AI, paste reply, strict validation or explicitly wrap plain text as user-selected result, preview exact Markdown and generated filename, approve save or download. Receipt/Recovery collapsed. Responsive native controls, labels, keyboard, no animation. One task in memory; new task prompts before discarding. Export checkpoint JSON and import to resume; no automatic storage, background tasks or transfer. No subscription inquiry.

## Data and permission contract

ALETHEIA/1 existing types and addresses manager, agent-a, agent-b. Strict packet ID, TASK, FROM, TO, TYPE, SEQ, REPLY match. Simple profile requires unique UUID and exact reply reference; SEQ=1. Full code-fenced text and CRLF accepted. 85,000 char packet cap; 60,000 task, 65,000 result. No AI-generated path/command. Output file name result-<task UUID>.md. Incoming body text only, never executed. No HTML preview, eval or automatic upload. Browser picker grants directory handle; request readwrite only on explicit approved Save. File existence check, never knowingly overwrite differing content; same file/content is idempotent recovery. Write then read back; ACK distinguishes RECEIVED_NOT_SAVED, FILE_VERIFIED, FILE_ALREADY_VERIFIED. If STOP while writing before close, abort when possible; an empty new file may remain. No transactional filesystem or universal atomic no-clobber guarantee; a concurrent external writer could race checks, especially where exclusive mode is unsupported. Single writer, dedicated new test folder, no private files until device/security tests. Browser may reject sensitive paths; do not infer OS security certification. Disconnect drops in-memory handle but not browser permission; revoke in browser settings if needed. No direct OS paths, directory traversal, update/delete, shell, desktop control, cross-origin DOM or extraction. Unsupported browsers use native file import/download and manual copy fallback. Download requested is not verified save. STOP blocks new actions and disconnects; cannot recall sent provider requests or committed writes. Existing terms remain between user/provider; browser capability and service permissions separate. Use available authorised capabilities; manual mode is fallback, not permanent product restriction.

## Security and publishing

Private workspace development UI, no external trackers, analytics, CDN, fonts or API calls. CSP blocks connections and non-self scripts; user-clicked external links only. No Awin tag or shared script on this private-tool prototype; explicit privacy exception to public production page standards, not a change to shared rules. Noindex; public source remains visible. No third-party input sent without user action. Same-origin scripts and host/browser compromise remain risks; review dedicated origin/offline packaging before release. No claims of complete security. No account secrets, private data or actual user workspace committed.

## Two bounded Walkabouts, two Dream Walks

1. Communication: inspected old parser and task/ACK code, Kermit-inspired sequence/retry and acknowledgement, browser clipboard. Return: strict matching, idempotent delivery, explicit receipt. Objection: pasted sender text is not authenticated. STOP.
2. Containment: MDN picker/createWritable + OWASP path guidance, compared native service versus no-install browser. Return: one dedicated folder, root-only text files, app-generated names. Objection: no portable atomic no-clobber guarantee; isolate real-device tests. STOP.
Dream A (generated): post office -> registered letter -> receipt. Result: delivery status separate from work completion.
Dream B (generated): watertight compartment -> bulkhead door -> single key. Result: limit v0.1 to one explicitly selected directory, not a general filesystem command language. Two transformations per dream; no additional research disguised as dreaming. STOP.
Sources checked: https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker ; https://developer.mozilla.org/en-US/docs/Web/API/FileSystemFileHandle/createWritable ; https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API ; https://cheatsheetseries.owasp.org/cheatsheets/Path_Traversal_Prevention_Cheat_Sheet.html ; https://openai.com/policies/eu-terms-of-use/ . Kermit analogy from prior research and known packet/ACK pattern. No claim of implementing Kermit.

## Validation receipt

28 core tests executed in JavaScript isolate before publishing exact function source: encode/parse, CRLF/fence, embedded EOM, legacy missing SEQ, invalid/duplicate/unknown headers, invalid SEQ, wrong task/agent/recipient/reply/ID/type, missing terminator, oversized/empty result, checkpoint restore, receipt, filenames/traversal, mocked directory write/readback, duplicate retry, collision refusal and STOP. 9 UI checks executed on GitHub-retrieved JS with synthetic DOM/clipboard/folder: initial state, task preparation, copy, receive, receipt not saved, save disabled without folder, selected folder, STOP, resume. HTML literal ID references checked against both pages, no duplicates. Source readback verified available; core blob b26aa581, UI e6b01705, ClipPipe HTML 86f98575, Sandbox HTML 5df69628. No real Windows/browser, real filesystem, actual AI, permission revocation, malicious junction/race, mobile, download, provider or real network test. Pages URLs attempted via web and container curl; inaccessible in this environment, no HTTP result from curl. Do not call deployment verified. Actual extension/native backend/ClipBridge not found by indexed search; no modifications. Full inventory remains pending.

Source governance retrieved 9 December: main Aletheia GUI 98e26626; Apps GUI 35b5292a; Swindon GUI cce9e4e2; Protocol 5c2442d2; Thalia fedb964d; Apps AGENTS 93538cc3; bootstrap 1d305eda; README d70ee8f0; Dev 9e5edaec; Code 062d5cc0; ideas 2e0b09a8; tasks 51b72414; shared Walkabout e8c29fcd, Wander df424a30, Metaphor 3119244b, original engine 14e47a50, shared README 4cd02221, manifest 1bd90b2e; prior Sandbox spec 107b3da3 and tasks 1d61f80b; ClipPipe README 966f5be3, index 79c7038a, Lite design df436ea8. Nested AGENTS absent at targets (404). Long documents retrieved and relevant sections inspected, not exhaustive line-by-line audit. New target paths checked absent. Main writes user-authorised, only project source/docs/tracker; rollback using Git history.

## Manual acceptance checklist (next)

1. Windows Chrome or Edge: create empty C:\Aletheia\Sandbox test folder yourself; choose it. Cancel/deny also tested separately.
2. Put example.md with synthetic text inside; list/select/read and verify visible draft. Do not choose whole drive.
3. Example task -> Prepare -> Copy -> open AI -> paste/send -> copy packet -> Validate. Compare exact result. Reject intentionally wrong task/SEQ/REPLY and path-like content; body remains inert.
4. Approve save -> verify actual file in Explorer, receipt FILE_VERIFIED; repeat same save -> FILE_ALREADY_VERIFIED, one file; change existing file manually then retry -> refusal.
5. Export checkpoint, close page, reopen, restore, choose same folder, repeat save; verify no overwrite. STOP/disconnect and browser revocation.
6. Firefox/Safari/mobile: file picker/download and copy fallback, keyboard, zoom, narrow view; CSP/no unsolicited network. Verify old Operator unchanged, exchange with Agent A/B manually.
7. Security tests for link/reparse and concurrent writer, real file system errors; only after success allow normal non-sensitive use.
8. Two AI chats/device transport and optional provider-supported handoffs are later phases.

RESUME: verify Pages + real device round trip, then fix observed defects before broader integration. No 100% reliability or security claim. STOP.


## v0.2 shared ClipPipe supplement — 9 December 2026

See [capability guide](../aletheia-clippipe/clippipe-capabilities.md) for implemented optional T, Recovery, Connect, Relay and ClipBridge, new limits and verified source/mock tests. Sandbox folder name is arbitrary, lowercase valid; use dedicated synthetic folder. Advanced capabilities collapsed, no auto-send. Actual filesystem, network and provider tests remain pending. Existing v0.1 plan below/above is historical where superseded.


## v0.2 maintenance correction — 9 December 2026

Owner's live screenshots confirm GitHub Pages v0.2, browser folder selection and root enumeration on Windows. Two defects: header details expanded in normal flow, displacing workspace; overly restrictive ASCII/no-spaces filename validator hid 3 of 5 .txt files. Fixed Sandbox, simple ClipPipe and ClipBridge with a top-right native details burger containing a positioned, bounded, scrollable dropdown; keyboard Escape/outside click dismiss, focus restored on Escape. No expansion of the header. Advanced link opens its section. Shared menu JS is local, no external tracking. Shared text basename validation now permits spaces, Unicode and ordinary punctuation, multiple dots and case-insensitive .md/.txt; retains path separator, control, Windows forbidden character/device-name and extension checks, 255-character limit. Generated output names and user-selected folder permissions unchanged. Folder listing sorted, retains selected filename on refresh, reports skipped directories/unsupported types and 250-entry scan cap. Existing workflow and original Operator preserved. 62 regression assertions passed in JS isolate, including the five owner-observed names and unsafe-name refusal; simulated enumeration lists all five and reports two synthetic excluded entries. Local Chromium test of reproduced header markup and exact CSS/menu behavior passed desktop 1280x800 and 360x640/320x568: no workspace position shift; panel within viewport; Escape focus restoration and Advanced link. Patched GitHub live deployment and real Windows enumeration still need owner retest; environment DNS unavailable. Version stays 0.2 (bugfix). Owner should export any active checkpoint, reload with Ctrl+F5, reselect folder, refresh; do not rename files. Actual writing/AI round trip remain pending.

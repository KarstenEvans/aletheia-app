---
document_id: aletheia-clippipe-simple-page
version: '0.2'
status: development-prototype
updated: 2026-12-09
---
# Aletheia ClipPipe — simple interface

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence and authority · [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — communication and creative exploration.

[Simple ClipPipe](clippipe.htm) · [Advanced Operator](index.html) · [Core](clippipe-core.js) · [Shared UI](clippipe-simple.js) · [Sandbox build contract and tests](../aletheia-sandbox/aletheia-sandbox-page.md).

Owner requested a KISS first working implementation and preservation of advanced capabilities. Simple ClipPipe is the same shared task/packet/receipt/checkpoint flow as Sandbox without directory controls. User chooses existing AI without subscription detection. No automatic sending/capture, no account login by Aletheia, no desktop control. Manual copy/paste and file import/download work without installed extension; actual device testing pending. One task at a time, Agent A/B addresses compatible with existing Operator; no claim of fully integrating the Operator queue or authenticated multi-device network. Existing index.html, v0.1 snapshot, quick-launch design, and extension/backend untouched. Menu links advanced Operator, Sandbox, docs and resources. Source publication and simulated tests only; actual provider round-trip, browser download/clipboard and real device verification pending. Expected Pages URL https://karstenevans.github.io/aletheia-app/aletheia-clippipe/clippipe.htm (not live verified). Reuse shared engine rather than fork. No tracker on private development interface. See Sandbox page spec for security limitations, acceptance tests, governance and Walkabout/Wander record.

RESUME: manual real-browser verification, then inventory extension/backend/ClipBridge and integrate only capabilities legitimately available; retain manual fallback and old Operator. No automatic extraction or bypass; no blanket restriction on authorised assisted transfer. STOP.


## v0.2 implementation supplement — 9 December 2026

[Capability guide and verification receipt](clippipe-capabilities.md) supersedes the v0.1-only interaction description: shared workflow core, copy/open and explicit paste, legacy private adapter, T checkpoint, recovery preview/adopt, direct experimental WebRTC Relay and recovered ClipBridge. Optional advanced controls remain collapsed. No real-device test claimed. Old Operator/extension executable code unchanged.


## v0.2 maintenance correction — 9 December 2026

Owner's live screenshots confirm GitHub Pages v0.2, browser folder selection and root enumeration on Windows. Two defects: header details expanded in normal flow, displacing workspace; overly restrictive ASCII/no-spaces filename validator hid 3 of 5 .txt files. Fixed Sandbox, simple ClipPipe and ClipBridge with a top-right native details burger containing a positioned, bounded, scrollable dropdown; keyboard Escape/outside click dismiss, focus restored on Escape. No expansion of the header. Advanced link opens its section. Shared menu JS is local, no external tracking. Shared text basename validation now permits spaces, Unicode and ordinary punctuation, multiple dots and case-insensitive .md/.txt; retains path separator, control, Windows forbidden character/device-name and extension checks, 255-character limit. Generated output names and user-selected folder permissions unchanged. Folder listing sorted, retains selected filename on refresh, reports skipped directories/unsupported types and 250-entry scan cap. Existing workflow and original Operator preserved. 62 regression assertions passed in JS isolate, including the five owner-observed names and unsafe-name refusal; simulated enumeration lists all five and reports two synthetic excluded entries. Local Chromium test of reproduced header markup and exact CSS/menu behavior passed desktop 1280x800 and 360x640/320x568: no workspace position shift; panel within viewport; Escape focus restoration and Advanced link. Patched GitHub live deployment and real Windows enumeration still need owner retest; environment DNS unavailable. Version stays 0.2 (bugfix). Owner should export any active checkpoint, reload with Ctrl+F5, reselect folder, refresh; do not rename files. Actual writing/AI round trip remain pending.

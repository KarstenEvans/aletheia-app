---
title: Aletheia AIxpert browser launcher
version: 0.1.0
status: source-release-launcher
date: 2026-12-08
---
# AIxpert browser launcher — page specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence, provenance and human authority.
[Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — optional humour, not evidence.

## Scope
Owner request 2026-12-08: make sure the existing AIxpert Markdown course is published with a browser launcher. Preserve the existing v0.1.0 course byte-for-byte. New `aletheia-aixpert-course.htm` is a static rendition/handoff, not a connected AI or qualification. No paid dependencies or automatic messages. Parent Learn HTML/specification changes and a new dedicated resource register remain separately scoped.

## Behaviour
- Present title, free-first status, prerequisites, course map X00–X12, provider selector (ChatGPT default, Gemini, DeepSeek, Claude, Qwen, Copilot), optional selected lesson, and Start Course. Preserve the existing shared Learn resource page and AI 101/AI Fluency navigation.
- Fetch the canonical case-sensitive `Aletheia-AIxpert-course.md` same-directory with no-store; verify minimum length, tutor init/end markers, all thirteen heading identifiers and both protocol URLs. Do not enable Start on failure; retain direct Markdown, retry and direct AI links.
- Construct a complete handoff containing the source unchanged, with a user-authorised RUN instruction and selected lesson request only if chosen. Default first response follows source welcome and START/MAP/HELP/RESUME; selected lesson begins with explanation/example, not quiz. Do not truncate source.
- On explicit click, copy synchronously, open exactly one provider, and show paste-and-send instruction. If copy or popup blocked expose manual textarea/direct link. Copy again does not open another window. No cross-origin auto-send. Optional local provider preference only, no learner data retained.
- Keyboard-labelled controls, responsive CSS, native menu (burger), status announcements, ordinary links, reduced motion and shared Constellation/accessibility assets. Course source remains readable if JS fails. Link existing Learn resources; dedicated AIxpert resources are not represented as published.
- Large payload: attach the original Markdown if provider cannot accept the paste; select lesson in chat. Never claim tutor compliance.

## Verification and rollback
Static check exact headings, URLs, source size, payload path and script syntax; read back new files after commit. Separate deployment HTTP check from desktop/mobile Safari/Chromium clipboard and live tutor testing. Rollback by owner-approved revert of new file commits; original course unchanged. No deletion, settings changes or other repository writes authorised.

## Source-read receipt
2026-12-08, KarstenEvans/aletheia-app main: root AGENTS, SAFE BOOTSTRAP, README, GUI, Dev, Code, Ideas, Tasks, Learn Markdown/page/HTML, AI Fluency launcher/spec, AIxpert source (cc9a74634527c415e6be79cab4faa8e8894e0f63) and publication receipt, Course Vibe, shared README, sprites catalogue and accessibility assets retrieved. Five cross-project bootstrap files and agentic profile retrieved. No nested Learn AGENTS found at exact path; proposed new files absent. Read receipts are not full conformance claims. Source deployment, clipboard/device and tutor tests remain to be recorded.

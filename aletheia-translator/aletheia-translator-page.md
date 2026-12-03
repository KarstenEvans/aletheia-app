# Aletheia Translator — browser build specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) · [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md)

Version 0.1.2 — 2026-12-03. Canonical interpreter: [aletheia-translator.md](aletheia-translator.md). HANDOFF, not connected AI.

## Reconstruction
Mobile-first semantic HTML, single Start button, default English/Thai, editable other language, one mode selector (Interpreter default, Translate & Learn optional), one provider selector (exactly six choices: ChatGPT explicitly selected on fresh load, then Google Gemini, DeepSeek, Claude, Qwen, Microsoft Copilot last; disable selector autocomplete and initialize ChatGPT in script). Embed full canonical Markdown at build time (update together); append session language, mode and START. Copy synchronously and open one provider from same click; manual textarea, copy and direct link if blocked. No cross-origin auto-paste, no device microphone controls, no backend or storage. Direct Markdown download, resources link, accessible status, keyboard focus, dark mode and reduced motion. Shared constellation CSS/JS and five fallback links; no advertising in this pilot. Resources page free-first. Related learning app unchanged.

Thai native script + English meaning + tone-aware phonetics by default. Learning mode reuses the Language Learn micro-coaching loop in the canonical Markdown; no forced correction of other speakers. Voice and acoustic assessment depend on actual host capabilities.

## Acceptance / resume
Confirm exactly six provider options in the specified order, ChatGPT selected in markup and initialized on load; manual open link also defaults to ChatGPT.
Verify embedded source equals canonical file, JS syntax, provider URLs and relative links, copy/open failure paths, narrow mobile rendering, keyboard, live Pages and receiving-host voice. Test Thai/English both directions, two successive same-language turns, repeat and stop, prices, allergies and ambiguity. Also test mode selection, pronunciation coaching/skip, transcript-only honesty and no unsolicited coaching of native replies. Source equality and inspection only until actual tests recorded. No live voice or device claim. Owner authorised new translator folder; no shared standards or other apps modified. Rollback: revert new-file commits only.

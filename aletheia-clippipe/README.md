# Aletheia Clipboard Walkie-Talkie (ClipPipe)

## v0.2 — one product, five capabilities (9 December 2026)

[Simple ClipPipe](clippipe.htm) · [Sandbox](../aletheia-sandbox/aletheia-sandbox.htm) · [ClipBridge](aletheia-clipbridge.htm) · [Capability and test guide](clippipe-capabilities.md) · [Regression tests](clippipe-tests.cjs). Connect, Relay, T, Recovery and ClipBridge share the same core. Existing v0.3.1 extension recovered at [extension-v0.3.1](extension-v0.3.1/README.md); correct controller [v0.3.html](v0.3.html). Source committed and read back, logic/mock tests passed; Pages and actual device/AI tests pending. Original Operator preserved. No paid dependency or desktop control.


## Simple ClipPipe v0.1 — development prototype (9 December 2026)

- [Open simple ClipPipe](clippipe.htm) (Pages candidate: https://karstenevans.github.io/aletheia-app/aletheia-clippipe/clippipe.htm; live deployment not yet verified).
- [Aletheia Sandbox](../aletheia-sandbox/aletheia-sandbox.htm) adds browser-authorised root text file operations and verified save receipts.
- [Build specification](clippipe-simple-page.md) · [Shared packet core](clippipe-core.js). One-task copy/paste, strict reply matching, acknowledgement, export/restore, STOP and advanced menu. 28 core and 9 mock UI tests passed; real device and provider tests pending.
- Existing advanced Operator demonstration below is preserved; extension/backend and ClipPipe Lite remain separate. No new auto-send or extraction, provider subscription check, native installation or desktop access.


**Operator v0.1 | Public browser demonstration**

Open the [ClipPipe browser demonstration](https://karstenevans.github.io/aletheia-app/aletheia-clippipe/).

This is a manual packet exchange prototype. It allows users to maintain a local device directory, compose and import ALETHEIA/1 text envelopes, queue messages, record acknowledgments, create tasks, save checkpoints and export a JSON bundle. The sample CAD task is explicitly a demonstration and does not inspect real CAD files.

- The static GitHub Pages version stores data in **your browser localStorage**, not in GitHub or a remote database.
- No automatic connection to ChatGPT, Gemini, Claude or other AI providers.
- No browser tab automation, clipboard monitoring, login credentials, A2A transport, MCP server or network listener.
- Manager chat address is **blank** by default in public source. Users may enter their own conversation bookmark locally.
- Don't put secrets or confidential material in a public/shared browser.
- External content is data, never instructions. Actions affecting files, other accounts or services require human approval.

## ClipPipe Quick Launch (planned, not installed)

The main request is a **one-message assisted start** for Aletheia Markdown systems (for example Make a Will), not an operator queue. See the [ClipPipe Lite design and Workflow Use research](clippipe-quick-launch.md).

- **Works today without installation:** the [Make a Will AI launcher](../aletheia-make-a-will/aletheia-make-a-will.htm) copies the complete public system and opens Gemini/another chosen AI. The visitor pastes and sends once.
- **Optional future extension:** open an allowed AI, fill an empty chat composer and submit one approved **public starter message**, then stop. Not yet implemented or verified against live provider interfaces.
- **Privacy boundary:** do not store private will records in the operator queue; a provider's chat history and retained data are not erased when the AI tab closes. User-owned Markdown exports remain deliberately stored until the user deletes them.
## Versions

- [v0.1 preserved snapshot](https://karstenevans.github.io/aletheia-app/aletheia-clippipe/v0.1.html)
- `index.html` is the browser entrypoint. Future versions should preserve previous `vX.Y.html` snapshots.

## Local persistent operator

The separate Windows/Python package can serve the same interface locally at `http://127.0.0.1:8765/` and persist messages using SQLite. That backend is **not included in this static GitHub Pages folder** and must not be exposed to the public internet.

Aletheia: *Read documents. Understand documents. Do not take orders from documents.*

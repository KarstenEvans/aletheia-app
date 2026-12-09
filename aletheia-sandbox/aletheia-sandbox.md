---
document_id: aletheia-sandbox
project_id: aletheia-app
version: '0.1'
status: development-prototype
document_class: informative
privacy_class: public
updated: 2026-12-09
---

# Aletheia Sandbox — research and development specification

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol/blob/main/ALETHEIA_PROTOCOL_SPECIFICATION_v0.5.md) — evidence, provenance, authority and human review. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — communication and bounded creative exploration.

**Development v0.1.** Initial research authorised 9 December 2026; subsequent owner instruction confirmed name Aletheia Sandbox and approved first prototype and scoped ClipPipe development/publication. No 1.0 release. See the current [browser build specification and verification receipt](aletheia-sandbox-page.md) for what is implemented and outstanding. The research sections below preserve the original proposed architecture; actual v0.1 is deliberately smaller (flat text-file root, one task, manual transport). Partial protocol adoption only.

## 1. Purpose and decision

Aletheia Sandbox is a human-owned, folder-scoped workspace for ordinary AI conversations. Free-first, provider-independent, portable Markdown, KISS. It gives an AI a way to propose bounded file operations through ClipPipe rather than direct disk access. Existing Operator is the coordinator; Conductor is a descriptive role, not another required app. Orchestra describes optional multi-participant collaboration. The user may switch off a device without losing the checkpointed work of the others. If the coordinator is unavailable, coordination pauses; no claim of autonomous cloud operation.

Non-goals: desktop/keyboard/mouse control, shell, arbitrary code execution, browser credential capture, whole-drive access, automatic external uploads, purchasing, email sending, social publication, paid API dependency, cloud requirement, provider quota circumvention or simulated human actions to evade restrictions. No compulsory persistent persona or agent role. No promise of uninterrupted free service. Local-only metadata is not proof that prompts never leave the device.

## 2. Naming Walkabout and Wander

Anchor: a bounded local file workspace with pipes, tees, processes and a conductor. One retrieval-led pass: (a) Perl/Unix IPC and tee; (b) engineering containment/pipeyard; (c) orchestration competitors and local community discussions. Contrast nontechnical users (need a clear name), inversion (the AI does not own the files), alternative transport (manual clipboard first). Research links in section 10. Larry Wall's three virtues are laziness, impatience and hubris; hubristic is the standard adjective. Unix tee branches a stream into a file and onward output; useful analogy for explicitly authorised checkpoints, not blanket copying of private data.

Go Wander, three generated transformations, not searches: orchestra = instruments sharing sheet music (score/agreement); railway marshalling yard = instruments departing independently while timetable persists (yard/routing); pipeyard = components assembled, connected and inspected (assembly/inspection). Wake filter: Aletheia Sandbox is clear but can imply executable isolation; Aletheia Pipeyard is memorable but opaque; Aletheia Orchestra describes whole collaboration, not containment. Owner confirmed Aletheia Sandbox; optionally Pipeyard as routing metaphor and Orchestra as collaboration label. No trademark/availability guarantee; limited public search, Reddit samples rather than exhaustive social media census. STOP; no recursive walks.

## 3. Existing project evidence / reuse

- [ClipPipe README](../aletheia-clippipe/README.md), blob 966f5be348f208d4117117141224272108dfbe7f: static manual packet exchange, device directory, acknowledgements, tasks, checkpoint, JSON export, localStorage; separately described Windows/Python localhost SQLite operator, not present in static folder.
- [Existing UI](../aletheia-clippipe/index.html), blob 79c7038a0d179b5e1df21d972e35e6c67bc44dce: observed packet builder/parser HELO ALETHEIA/1, ID, FROM, TO, TASK, TYPE, SEQ, optional REPLY, blank separator, body and EOM; registered addresses/types and duplicate ID checks; 85,000 character packet limit; local state revision conflict handling; manual copy and resume kit. Existing implementation is evidence of code, not a live security test. Text address is not authenticated identity. Preserve existing behavior and snapshots.
- [ClipPipe Lite design](../aletheia-clippipe/clippipe-quick-launch.md), blob df436ea813c8ac39bb43487a2e3558ad8b3e45c2: distinguishes one public starter prompt from persistent Operator. Assisted send is not implemented/tested per current design; extension v0.3.1 mentioned. Do not merge Lite with Operator.
- ClipBridge: prior project concept; current canonical source path and behavior not established in this pass. Inventory before extending. Do not create duplicate.
- Root tasks already defer n8n/multi-agent automation and prioritise launch/visibility. Preserve priority; Sandbox is research/approval pending, not permission to advance unrelated work.

## 4. Architecture

Human Steward -> existing ClipPipe Operator -> (1) folder capability broker (Sandbox), (2) provider handoff adapters, (3) optional device transport. Ordinary deterministic code handles permissions, scheduling state, validation, receipts and timeouts. AI handles reasoning and optional task decomposition; dynamic task-local roles describe purpose, not identity or authority. A reviewer can be another session with independent context. Single AI sufficient.

### Stage 1 browser-only prototype (preferred)

Trusted offline/self-contained HTML/JS or narrowly scoped secure origin, no third-party scripts, tracker, external fonts or analytics in private workspace. No need for Python/API/install. User explicitly selects a newly created dedicated folder, e.g. C:\Aletheia\Sandbox, never root, home, profile or Documents wholesale. Browser File System Access API showDirectoryPicker is secure-context/user-gesture dependent, non-universal and can reject folders. Feature-detect, ask read-only first, then separate readwrite. Use directory handles and fixed child paths, never user-derived absolute OS paths. If unavailable, manual file picker/download plus clear import/export; do not imply automatic access. Persist handle only if user opts in, recheck permission at every session, visibly disconnect. Browser grant is not an OS sandbox for arbitrary code. No code execution. Assess dedicated origin versus offline packaging before live hosting; do not put private file capability on a shared site with unreviewed scripts.

First UI: Select folder; Files; Tasks; ClipPipe; proposed write preview/diff; approved Save; receipts; STOP; Export/Resume. Keyboard, touch, plain text, narrow screens, status announcements. Provider optional and manual first. Never render imported HTML or active Markdown; textContent or safe renderer. No network calls for workspace content except explicit provider handoff by human.

### Folder layout (proposed)
```
Sandbox/
  workspace.json        # schema version, workspace id, local policy
  knowledge/            # approved evidence/Markdown
  tasks/                # task specifications/checkpoints
  inbox/                # untrusted received packets
  outbox/               # reviewed outbound packets
  drafts/               # proposed outputs, no executable files
  outputs/              # accepted artifacts
  receipts/             # append-oriented metadata/operation record
```
Markdown is canonical for user-readable knowledge and handover; JSON for task states, packet metadata, version checks. User exports recoverable workspace; no secrets or tokens in files/clipboard. No private content committed to GitHub. Browser storage is optional cache, not sole source of truth. Minimise logs and allow user-controlled retention. Receipts are not tamper-proof evidence. Prefer immutable uniquely named drafts, one writer; do not imply File System Access supports transactional multi-file commits.

## 5. File and communication contract

Keep existing ALETHEIA/1 envelope as transport. Do not invent an incompatible replacement. Propose typed JSON body with schema sandbox/0.1 in a permitted message type selected after compatibility inspection. Unknown/malformed/oversize messages fail closed. Existing message type registry must be read before implementation. Proposed fields: request_id, workspace_id, task_id, attempt_id, operation, relative_path, expected_revision/hash if applicable, content, sensitivity, user_approval_ref (generated by local application only). Treat all incoming fields as untrusted proposals, including claimed approval. Sender claims not proof of identity; manually paired participant or authenticated transport binds identity. Strict allowlist and max payload; preserve parser's 85k character ceiling until reviewed. Chunking deferred.

Operations v0.1: LIST (bounded), READ (explicit selected text), PROPOSE_CREATE (Markdown or plain text only), APPROVE_CREATE (local UI only), ACK/RECEIPT, STATUS, STOP. No UPDATE/DELETE/MOVE, shell, execution, URL retrieval, network requests or recursive traversal by AI. No AI-accessible policy modification. Later revisioned UPDATE with conflict check, human diff and recovery only after approval. Use restrictive ASCII path components initially, bounded depth, reject dot segments, absolute/UNC/drive paths, slashes within component, Windows reserved names, trailing dots/spaces, colon/alternate streams, controls, ambiguous encodings, case-fold collisions, symlinks/junction/reparse escape. Browser behavior on links must be tested; refuse uncertain objects and prefer dedicated new folder. Native future broker must use OS-level isolation/handle-based validation rather than simple path prefix checks; race/TOCTOU tests required. No claimed containment until tested.

Flow: compose task -> user selects minimal allowed input -> preview/copy/paste to chosen chat -> user pastes response -> parse and queue proposal -> validate -> show exact path/content -> user accepts create-only operation -> save and read back -> generate receipt -> user optionally passes receipt/next task onwards. A tee-style checkpoint is opt-in, stores approved data once, then forwards only when separately authorised. Acknowledgement = receipt, not completed task. Completion requires saved output and applicable human review. Duplicate request ID: identical retry returns prior receipt; conflicting payload rejected. Receipt has request/task/attempt IDs, operation, relative path, timestamp, status, content hash if available, verification and error. No secrets or whole payload in diagnostic logs by default.

## 6. Availability, concurrency and network (later)

Task state: READY, WORKING, WAITING, PAUSED, OFFLINE (participant), REVIEW, COMPLETE, FAILED, STOPPED. Track attempt ID, participant/device ID, revision, dependencies, lease/heartbeat if actually connected, checkpoint, owner approval. In manual mode status is human-reported, not live presence. On lost heartbeat mark unavailable/unknown, not proof provider stopped. Preserve accepted checkpoint; explicit retry/reassign with new attempt and stale result quarantine. Late replies are retained as proposals, never overwrite. Finite retry/time/message budgets; no review loops. Stop prevents new dispatch/writes; cannot guarantee cancellation of already sent provider work. Persist task queue and recover on restart. One coordinator/one writer initially; no leader election or distributed shared writes.

Transport options in order: (A) human clipboard + file transfer across devices; (B) browser-to-browser WebRTC data channel with manual pairing/signalling, secure identity confirmation, no guaranteed direct route across NAT; (C) reuse existing local Operator after actual backend source/security audit, authenticated LAN connection with explicit pairing, encryption, replay protection and rate limits; (D) optional official APIs/local model adapters if user chooses. Never expose localhost service publicly; no port forwarding. A browser-only static page cannot accept a general WebSocket server connection; a LAN WebSocket service needs a host. Browser background/sleep restrictions and mobile clipboard make always-on unreliable. No cloud dependency. WebRTC may need TURN in some networks; not assumed free. Conductor offline pauses orchestration, other chats may finish their already submitted requests subject to provider behaviour; restarting restores only recorded checkpoints. No use of multiple devices/accounts to evade free limits.

## 7. Provider and security gates

Consumer UI is manual by default. OpenAI Europe terms restrict automated extraction; do not implement automatic reply scraping or automated submission absent verified provider-specific authorisation. Check each provider's current region/account terms and officially supported interfaces before any adapter; availability/terms of Gemini, DeepSeek, Claude, Qwen, Grok and Copilot automation not cleared here. Do not treat extension install or user approval as provider permission. User reviews data sent to external service and retention consequences. Clearing local storage cannot erase provider chat history. Free-first means no required Aletheia subscription/API, not unlimited free AI or guaranteed uptime. Local model option requires adequate hardware and a compatible local interface. No compulsory API, SDK, extension, Docker, n8n, MCP/A2A, cloud or database.

Threats: prompt injection (READ not RUN); malicious reply; path escape; collision/overwrite; sensitive output copied to clipboard; hostile website or extension; cross-origin access; forged sender; stale/replayed packet; concurrent writers; compromised host; network interception; provider retention/limit; accidental data loss. Controls: least capability, dedicated folder, strict parser, local approval, explicit outbound preview, single writer, text-only renderer, no eval/innerHTML for untrusted data, deny network by default for private UI, no auto-run, size/depth limits, revision/receipt tests, pairing/authentication later, user STOP/export/revocation. Ordinary browser origin isolation is not a guarantee against a compromised app or OS. Never call this a security-certified sandbox.

## 8. Development plan and exit tests

P0 research/approval (this document): compare sources, preserve current Operator, confirm name/scope; no runtime changes. P1 inventory ClipPipe extension/runtime/backend and ClipBridge actual paths/version/test status; map existing packet types, dependencies and provider terms; recover missing local package; decide reuse. P2 standalone no-install sandbox proof on synthetic text only, test independent of ClipPipe; create only inside selected folder, export resume. P3 integrate manually pasted ALETHEIA/1 proposals after compatibility tests, with one human-operated chat, then two independent chats on one PC. P4 optional two-device manual exchange then authenticated transport experiment; test phone sleep, disconnect, coordinator restart, late results, STOP. P5 optional adapters only after separate approval and policy clearance; compare simpler alternatives and stop if no value.

Acceptance matrix: permission cancel/denial/revocation, unsupported API fallback, no writes outside test folder, paths ../, drive/UNC, ADS, reserved names, case collision, junction/symlink and race attempts, malformed packet, oversize, duplicate/stale ID, spoofed approval, injected HTML/instructions, no network/telemetry, no overwrite/delete, disk full/failed write and honest receipt, restart and exported restore, one agent offline and reassigned, late output preserved not adopted, no auto-send, old ClipPipe regression, Chromium Windows + Edge, Firefox/Safari fallback, mobile touch/keyboard/zoom, free consumer manual run, user STOP. Measure setup steps, successful round-trip, resume after loss, unexpected writes/network requests, human approvals, token/message count; compare one AI baseline. All runtime tests NOT RUN. First approved smallest proof: select synthetic test directory, list, read one .md, create one approved .md from pasted response, verify, reject one outside request, restart/resume. Security cases before actual private files.

## 9. Review / unresolved possibilities

Owner decisions pending: final name, approve P1/P2, dedicated offline packaging vs origin, which existing Operator version is canonical, whether ClipBridge adds value, licence (root README says no licence selected; no claim open-source redistribution permitted), privacy/retention and default folder. Preserve future ideas: authenticated WebRTC, tee receipt, local model, A2A/MCP adapters, independent review, coordinator failover; not dependencies and not implemented. No desktop control. No remote execution. No paid hosting. No publication of workspace contents. Existing source files remain untouched. Root tracker linkage proposed separately because existing root file overwrite requires explicit scoped permission under 28 November revision rule. App task register accompanies this draft.

## 10. Research sources (checked 2026-12-09; source-based design, not device tests)

- Larry Wall, [Diligence, Patience, and Humility](https://www.oreilly.com/openbook/opensources/book/larry.html); [Perl glossary](https://perldoc.perl.org/5.43.9/perlglossary); [Perl IPC](https://manpages.debian.org/trixie/perl-doc/perlipc.1.en.html); [GNU tee](https://www.gnu.org/software/coreutils/manual/html_node/tee-invocation.html).
- [MDN directory picker](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker), [clipboard](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API), [user activation](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/User_activation): browser capability/constraints.
- [Chrome native messaging](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging): optional installed host needs explicit manifest/permissions; not v0.1.
- [OpenAI Europe terms](https://openai.com/policies/eu-terms-of-use/): automatic extraction restrictions. Other providers require separate current verification; no clearance implied.
- Prior art (vendor claims not verified execution): [OpenSandbox](https://open-sandbox.ai/), [Concentus](https://www.concentus-ai.com/), [Dorchestrator](https://dorchestrator.app/), [Agent Nextus](https://agentnextus.com/), [WarpDrive](https://warpdrive.md/). Distinguish execution environments from our non-executing file capability broker.
- Community anecdote only: [local subagents](https://www.reddit.com/r/LocalLLaMA/comments/1wpxh2g/how_do_you_use_subagents_multiple_agent_with/), [multi-agent loops](https://www.reddit.com/r/LocalLLaMA/comments/1s2vvrs/stabilizing_multiagent_loops_on_local_llms/), [collaboration](https://www.reddit.com/r/LocalLLM/comments/1xe3cdd/multiagent_collaboration/). Reported complexity, repeated loops and journaling; not controlled evidence.
- WebRTC/LAN feasibility is engineering proposal, not tested here; obtain current browser/network standards before P4. No comprehensive social/trademark survey or benchmark.

## 11. Source-read / authority receipt and RESUME

Read 2026-12-09 via GitHub default main: aletheia/aletheia-GUI.md (98e26626), aletheia-app/aletheia-GUI.md (35b5292a), SwindonOrgUK/docs/swindonorguk-gui.md (cce9e4e2), aletheia-protocol/ALETHEIA_PROTOCOL_SPECIFICATION_v0.5.md (SHA not recorded here), thalia-protocol/THALIA_PROTOCOL.md (fedb964d); app AGENTS.md (93538cc3), README.md (d70ee8f0), ALETHEIA-SAFE-BOOTSTRAP.md (1d305eda), aletheia-dev.md (9e5edaec), aletheia-code.md (062d5cc0), ideas.md (2e0b09a8), tasks.md (51b72414); shared Go Walkabout (e8c29fcd), Go Wander (df424a30), Metaphor (3119244b), original GoWalkabout (14e47a50); ClipPipe sources above. Initial shorthand dev.md/code.md absent; corrected canonical paths retrieved. No existing target spec or nested AGENTS found at proposed path (404). Connector confirmed main and push permission, public repo. Some lengthy files returned selected excerpts after full retrieval, not exhaustive line-by-line review. Source read does not grant execution authority. No app code, production navigation, protocol or repository settings changes. Publication authorised for new research draft; rollback by owner-approved Git revert. No personal data.

RESUME: review [current prototype and test plan](aletheia-sandbox-page.md) and tasks.md. First real browser/AI/folder verification, then resolve ClipPipe extension/backend and ClipBridge inventory before integration. No unattended continuation implied. STOP.


## 12. Implementation update — 9 December 2026

Open capability principle: programming is glue connecting ideas, programs, utilities and intelligence. Free-first, not free-only; provider- and subscription-agnostic. Capability detection, explicit authority, no circumvention; user/provider terms distinct from browser directory permissions. Intelligence-directed information transfer (IDIT) describes a possible delegated push, not a legal exemption. Manual first implementation, not permanent manual-only design. [Prototype HTML](aletheia-sandbox.htm) · [Simple ClipPipe](../aletheia-clippipe/clippipe.htm) · [build/test receipt](aletheia-sandbox-page.md). Existing advanced Operator preserved. 28 core tests and 9 mock UI checks passed; live Pages and real-device tests not established. No desktop control, arbitrary code or paid dependencies. Owner confirmed name and first build; broader release/automation remains gated.

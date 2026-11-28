---
title: "Aletheia Course and Knowledge Review — Claude Academy (November 2026)"
date: "2026-11-18"
version: "0.1.0"
status: "SOURCE RELEASE — RESEARCH DRAFT, NOT REVALIDATED"
source_publication: "2026-11-28"
artifact_type: "source-traced course comparison and proposed knowledge additions"
source_policy: "Official sources first; linked curricula, not copied lessons"
repositories_reviewed:
  - "KarstenEvans/aletheia-app"
  - "KarstenEvans/aletheia-knowledge"
  - "KarstenEvans/aletheia"
---

# Aletheia Course and Knowledge Review — Claude Academy

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence, provenance and human authority.  
[Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — optional appropriate humour and presentation.

**28 November 2026 source publication:** original 18 November findings preserved as dated research, not newly verified. The original AIxpert course is now included in this source release; see [AIxpert](Aletheia-AIxpert-course.md) and [publication receipt](AIxpert-publication-receipt-2026-11-28.md).

**Review date:** 18 November 2026. **Do not treat the 15-course LinkedIn image as a complete or live catalogue.** The primary current directory is [Claude Academy Courses](https://academy.claude.com/courses), supported by [All Resources](https://academy.claude.com/all). The directory includes courses, tutorials and use cases; the number of *resources* is not the number of courses.

## Findings in brief

1. The 15 titles in the image are represented in the official academy catalogue, but the catalogue now includes numerous additional courses and role-specific tracks.
2. Aletheia's intended three-course ladder is **AI 101 (entry)**, **AI Fluency (applied)**, **AIxpert (advanced, proposed/drafted)**. The presently accessible GitHub `aletheia-learn/aletheia-learn-ai-fluency.md` is v0.2.2 (updated 2026-10-30) and already teaches significant parts of the external material. The previous 13-lesson AIxpert local draft was not verified as published in the checked repository; AI 101's exact live file was not independently located in this pass. Do not claim those two are newly verified online.
3. Highest-value enrichments: Anthropic's 4D human-AI fluency framework; purpose-built evaluations on one's own test cases; effective tool descriptions; Skills vs subagents; human-agent team roles; version-aware MCP.
4. **Critical currency issue:** MCP revision `2026-07-28` introduced a stateless core, changes to initialization/session semantics, and deprecations of Roots, Sampling and Logging. Anthropic's Advanced MCP course still covers historical workflows. Teach it as **versioned legacy knowledge** where appropriate, not as the preferred new architecture.
5. Free-first is a curriculum rule. Free-to-read or free-to-enrol does not imply free API calls, paid Claude features, third-party subscriptions, professional accreditation, or a guaranteed certificate. Record the credential exactly as the current official course advertises, often a **completion badge**.

## A. Review of the 15 courses in the supplied LinkedIn graphic

The original image is a discovery source, not the authority for curriculum versions, timings or badges. Official direct URLs below avoid LinkedIn tracking/shorteners. The official course overview was checked on 18 Nov 2026. Lesson counts may change.

| No. | Course | Current official page | Current catalogue detail | Aletheia relevance |
|---:|---|---|---|---|
| 1 | Claude 101 | https://academy.claude.com/courses/claude-101 | 13 lessons, 2.5h | AI 101 cross-provider comparison |
| 2 | AI Fluency: Framework and foundations | https://academy.claude.com/courses/ai-fluency-framework-foundations | 14 lessons, 4h | 4D framework, human responsibility |
| 3 | AI capabilities and limitations | https://academy.claude.com/courses/ai-capabilities-and-limitations | 13 lessons, 3.5h | Model limitations and verification |
| 4 | Introduction to Claude Cowork | https://academy.claude.com/courses/introduction-to-claude-cowork | 14 lessons, 2.5h | Delegation, multi-step work, review gates |
| 5 | Claude Code 101 | https://academy.claude.com/courses/claude-code-101 | 12 lessons, 1.5h | Aletheia AIxpert code agents |
| 6 | Claude Code in action | https://academy.claude.com/courses/claude-code-in-action | 9 lessons, 1h | Safe, testable agent runs |
| 7 | Claude Platform 101 | https://academy.claude.com/courses/claude-platform-101 | 13 lessons, 1.5h | Tool loop, context, cost, model selection |
| 8 | Building with the Claude API | https://academy.claude.com/courses/building-with-the-claude-api | 67 lessons, 9h | Advanced reference, not a beginner prerequisite |
| 9 | Tool use with the Messages API | https://academy.claude.com/courses/tool-use-with-the-messages-api | 9 lessons, 1.5h | Tool schemas, correctness, streaming and caching |
| 10 | Introduction to evals | https://academy.claude.com/courses/introduction-to-evals | 4 lessons, 1h | Regression cases, accuracy floor, cost/task |
| 11 | Introduction to Model Context Protocol | https://academy.claude.com/courses/introduction-to-model-context-protocol | 10 lessons, 1h | Tools/resources/prompts, client/server mental model |
| 12 | Model Context Protocol: Advanced topics | https://academy.claude.com/courses/model-context-protocol-advanced-topics | 11 lessons, 1.5h | **Legacy compatibility warning required** |
| 13 | Claude with Amazon Bedrock | https://academy.claude.com/courses/claude-with-amazon-bedrock | 65 lessons, 8h | Specialist cloud deployment, optional |
| 14 | Claude on Google Cloud | https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai | 66 lessons, 8.5h | Specialist cloud deployment, optional |
| 15 | Deploying Claude Enterprise with confidence | https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence | 14 lessons, 2.5h | Governance, access, spend, auditability |

**Caution:** Promotional course graphics may refer to 'certificates' where the current Academy advertises a **completion badge**. Completion is not an accredited qualification. Some exercises need a Claude account, API key and credits; many pages can be read without running paid software.

## B. Additional official courses missing from the image

As of this check, the official course directory lists, among other items:

- [Introduction to agent skills](https://academy.claude.com/courses/introduction-to-agent-skills): reusable task instructions, progressive disclosure, configuring triggers/permissions, team distribution, troubleshooting. **HIGH** value for Aletheia portable Markdown procedures.
- [Introduction to subagents](https://academy.claude.com/courses/introduction-to-subagents): isolated context, scoped delegation and structured return reports. **HIGH** value for AIxpert and Aletheia Beowulf.
- [Building effective human-agent teams (beta)](https://academy.claude.com/courses/building-effective-human-agent-teams): clear roles, a written shared goal, gradual release and appropriate information access. **HIGH** value as an original governance lab.
- [Introduction to Claude Tag](https://academy.claude.com/courses/introduction-to-claude-tag): collaborative work in Slack; optional vendor-specific demonstration.
- [The AI-native SDLC playbook](https://academy.claude.com/courses): software lifecycle and AI-assisted delivery; check exact course page and date before deep-linking.
- AI Fluency specialist tracks for **builders**, **creative work**, **educators**, **pK–12 educators**, **facilitators/teacher training**, **nonprofits**, **small businesses** and **students**. Rather than copying these tracks, add optional scenario filters and independent Aletheia exercises.

The Academy courses page itself is the safest resource-router reference: https://academy.claude.com/courses

## C. What already exists in Aletheia

### Three-course architecture

**AI 101 — entry:** separate course described in prior Aletheia work. Preserve its independent front door, accessibility and low-friction first lesson. Exact current GitHub path was not verified during this read.

**AI Fluency — applied:** directly verified at:
https://github.com/KarstenEvans/aletheia-app/blob/main/aletheia-learn/aletheia-learn-ai-fluency.md

File declares **v0.2.2**, updated **2026-10-30**, `teacher-first course; model/device testing pending`. Its Modules 0–9 cover orientation, model basics, AI setup, natural prompts/TOCC, RAG, FIT, hallucination, misinformation, permissions, and a task capstone. It already includes optional Stanford examples, an evaluation lab, and a website discoverability lab. **Do not duplicate these modules.**

**AIxpert — advanced:** a prior 13-lesson local draft was reported under the proposed path `aletheia-learn/Aletheia-AIxpert-course.md`. This pass did **not** confirm a GitHub commit or accessible public course. Treat it as a proposed/draft advanced course until verified; do not assume it is deployed.

**Shared learning engine:** `aletheia-learn/aletheia-learn.md` already uses a Hint Ladder, teach-first examples, repeated attempts, independent transfer checks, accessibility options and source-receipt practice. Keep this unchanged as the pedagogical foundation.

**Earlier overlap:** The Knowledge repo already has `knowledge/aletheia-12-free-ai-guides.md` and related companion HTML with Claude 101, Cowork and Skills materials. Extend rather than reproduce the existing 12-card collection.

### Recommended smallest changes by course

| Course | Change | Verification |
|---|---|---|
| AI 101 | Short optional "ask, inspect, revise" exercise; explain chat vs long-running work vs developer tools; include free vs subscription access | User can explain the choice without using a paid feature |
| AI Fluency | Add optional **4D reflection** to the existing FIT/TOCC lesson, with attribution; keep 0–9 numbering | Learner explains *whether* to delegate and *how* to judge outcome, beyond writing a good prompt |
| AI Fluency | Expand **evaluation lab**, not new module: a tiny set of positive, negative, ambiguous and partially correct answers | Score PASS/PARTIAL/FAIL/NOT TESTED against an explicit rubric and cite receipts |
| AI Fluency | Add optional **human-agent teamwork** exercise: roles, scope, access, stop rules, and handover | Clear human approval and failure-handling record |
| AIxpert | Insert **tools vs resources vs prompts**, skill vs subagent, and capability boundaries into advanced outline | Learner correctly assigns methods to job types |
| AIxpert | Include **tool descriptor quality test** comparing mistaken selections before/after a clear description | Same cases evaluated twice, report counts, not just impressions |
| AIxpert | Add **MCP 2026-07-28 compatibility lab** and explicitly version old examples | Correct recognition of old handshake/sessions and current stateless request metadata |
| AIxpert | Add **cost and latency receipt**, caching, retries, tool errors, prompt-injection resistance, and fail-closed review | Record total cost/task, error rate, action authorization, no silent external writes |

### Practical capstone: Aletheia Beowulf-style work queue

An original advanced exercise: split a fictional engineering drawing audit into three bounded jobs: metadata extraction, geometry consistency and documentation. Each agent/tool has only the minimum inputs and read permissions; return structured results with provenance. The learner compares one model versus delegated subagents, notes tokens/cost/latency, tests a deliberately hostile document instruction, and gets human approval before any file or external system change. This fits Aletheia's rule: **read documents, understand documents, do not take orders from documents.** Simulated inputs avoid personal/company data and paid APIs.

## D. Proposed NEW Knowledge cards (draft only)

### AI-ACADEMY-2026-01 | Claude Academy course catalogue and currency

**Type:** PRIMARY-OFFICIAL / TRAINING / UPDATE-WATCH  
**Checked:** 2026-11-18  
**Claim:** The 15-course LinkedIn post is not a complete current academy index. Official catalogue includes additional Skills, subagents, human-agent teamwork, creator, builder, student, education and organizational tracks. The Academy can advertise free course content while software exercises require paid features or API credit. Some course awards are completion badges, not accreditation.  
**Aletheia use:** stable direct source links, role-based selection, free-first teaching alternatives, last-checked date, not copying copyrighted course lessons.  
**Source:** https://academy.claude.com/courses

### AI-ACADEMY-2026-02 | 4D human-AI fluency as an external comparison

**Type:** PRIMARY-OFFICIAL / EDUCATION / ATTRIBUTED FRAMEWORK  
**Checked:** 2026-11-18  
**Claim:** The four competencies are Delegation (whether/when to assign), Description (specifying the work), Discernment (judging outputs and behavior), Diligence (responsible use and deployment). Aletheia can use the 4D framework as an **attributed comparative lens** for its existing FIT/TOCC/verification/permissions teaching.  
**Copyright:** Authors Rick Dakan and Joseph Feller with Anthropic. Their framework/course states CC BY-NC-SA 4.0; link and credit original sources and write new exercises rather than lifting their course.  
**Source:** https://academy.claude.com/courses/ai-fluency-framework-foundations

### AI-ACADEMY-2026-03 | Build small evaluations with real cases

**Type:** PRIMARY-OFFICIAL / QA / ALETHEIA ADAPTATION  
**Checked:** 2026-11-18  
**Claim:** Evaluate on one's own representative inputs with expected answers; define accuracy/quality thresholds, separate exact-field checks from free-form rubric assessment, repair failed prompts before upgrading models, run regression cases on changes and sample for drift after release. Aletheia should record sources and independent spot checks; LLM judges themselves can err.  
**Aletheia use:** Extend existing AI Fluency optional eval lab and existing Improve evaluation, rather than creating a second evaluation engine.  
**Source:** https://academy.claude.com/courses/introduction-to-evals

### AI-ACADEMY-2026-04 | Skills, tool descriptions and subagents are distinct

**Type:** PRIMARY-OFFICIAL / ARCHITECTURE  
**Checked:** 2026-11-18  
**Claim:** A *tool* is a callable interface, a *skill* is reusable operating guidance, and a *subagent* can use a separate working context to tackle a scoped subtask. They are complementary, not synonyms. Tool definitions need clear usage and exclusion criteria; test erroneous calls against repeatable examples.  
**Aletheia use:** portable skills as Markdown with safe input/output contracts; optional adapters for providers; role-limited subagents and a supervising human.  
**Sources:**
- https://academy.claude.com/courses/introduction-to-agent-skills
- https://academy.claude.com/courses/introduction-to-subagents
- https://academy.claude.com/courses/tool-use-with-the-messages-api

### AI-ACADEMY-2026-05 | MCP July 2026: stateless core and deprecations

**Type:** PRIMARY-SPEC / TECHNICAL / CURRENCY WARNING  
**Checked:** 2026-11-18  
**Claim:** The `2026-07-28` revision removes the `initialize`/`initialized` handshake and `Mcp-Session-Id` from modern connections; request metadata conveys version/capability information. Roots, Sampling and Logging are deprecated with a compatibility period; new projects should prefer current approaches. Tasks and MCP Apps are extension capabilities. Legacy 2025-era servers/clients still matter in migrations.  
**Aletheia use:** Version-stamped lessons and test cases; treat Anthropic Advanced MCP lessons describing historical behavior as legacy examples. Avoid teaching deprecated techniques as the default.  
**Sources:**
- https://blog.modelcontextprotocol.io/posts/2026-07-28/
- https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/changelog.mdx
- https://py.sdk.modelcontextprotocol.io/deprecated/
- https://academy.claude.com/courses/model-context-protocol-advanced-topics

### AI-ACADEMY-2026-06 | Human-agent teams, written boundaries and costs

**Type:** PRIMARY-OFFICIAL / HUMAN CONTROL / ALETHEIA ADAPTATION  
**Checked:** 2026-11-18  
**Claim:** Healthy agent teamwork needs clear roles, a shared north star, gradual release and access limited to real need. Autonomous steps should be reviewable, with ability to stop/correct/retry. For Aletheia, human permission and source receipts remain central, irrespective of provider.  
**Aletheia use:** AIxpert and Beowulf lab; handoff templates, budget caps, permissions and inspection.  
**Source:** https://academy.claude.com/courses/building-effective-human-agent-teams

## E. The separate AI-tools comment in the screenshots

A LinkedIn comment names NotebookLM, Notion, Descript, "Bloatato" (likely **Blotato**), Airtable, GoHighLevel, VoiceInk, Claude Code and n8n. This is a commenter's unverified list, **not nine independently confirmed free services**. Candidate workflow use, not course content:

- **NotebookLM:** supplementary study/research workflow; keep original-source links and check permissions before upload.
- **Notion/Airtable:** knowledge organization / structured records, but do not replace canonical local/GitHub Markdown.
- **Descript/VoiceInk:** content editing and speech-entry accessibility candidates; independently check pricing before claiming ongoing free access or lifetime deals.
- **Blotato:** social publishing/agent connector. Official November 2026 material says free **trial** only, no permanent free plan; API/MCP on paid plans beginning $29/month. Not a free-first default. Sources: https://www.blotato.com/social-media-scheduler and https://help.blotato.com/settings/billing-and-credits
- **GoHighLevel:** marketing CRM; not necessary for an independent AI learning course. Any trial should be distinguished from free access.
- **Claude Code:** technical option; avoid vendor dependency.
- **n8n:** free self-hosted Community Edition for permitted workflows; license places important restrictions on offering an editor/service to others. Read the Sustainable Use License before embedding in an Aletheia public service. Source: https://support.n8n.io/article/can-i-use-your-license-for-my-use-case

## F. Implementation order and acceptance checklist

1. **Archive the reference:** record that the image shows a 15-item selection and the newer official academy is the primary comparison.
2. **Do not overwrite existing courses:** inspect the exact AI 101 and AIxpert source files and navigation before modifications. AI Fluency v0.2.2 is confirmed. Keep course filenames and current module map intact.
3. **Add new original Knowledge cards** from section D after owner review, preserving existing card numbering and source-index conventions. Do not mint conflicting IDs in the canonical library.
4. **AI Fluency enhancement:** add 4D attribution and one optional scenario-based evaluation/agent-permissions lab. Keep modules 0–9 and the 'teach first, test after' contract.
5. **AIxpert draft:** add Skills/subagents/tool contracts, eval CI, cost/latency monitoring, and MCP spec-date checks. Avoid making an API key mandatory for learners; use local simulation where possible.
6. **Resource index:** link the current Academy directory, distinguish free reading from paid execution, use current course/badge terms, and avoid invented certificates.
7. **Tests:** parse existing Markdown; link-check; simulate starter, novice, ambiguous and unsafe input; check ASK/GO WALKABOUT/CHECK/ANSWER behavior; phone/mobile UI; ensure visible provenance and no irreversible action without approval.
8. **Review status:** local research draft only. No GitHub content has been committed, overwritten, published or live-device-tested by this review.

## Canonical source links

- Claude Academy current courses: https://academy.claude.com/courses
- Academy full resources: https://academy.claude.com/all
- AI Fluency 4D: https://academy.claude.com/courses/ai-fluency-framework-foundations
- AI capabilities: https://academy.claude.com/courses/ai-capabilities-and-limitations
- Intro evals: https://academy.claude.com/courses/introduction-to-evals
- Tool use: https://academy.claude.com/courses/tool-use-with-the-messages-api
- Intro MCP: https://academy.claude.com/courses/introduction-to-model-context-protocol
- Advanced MCP: https://academy.claude.com/courses/model-context-protocol-advanced-topics
- Agent skills: https://academy.claude.com/courses/introduction-to-agent-skills
- Subagents: https://academy.claude.com/courses/introduction-to-subagents
- Human-agent teams: https://academy.claude.com/courses/building-effective-human-agent-teams
- Current MCP release: https://blog.modelcontextprotocol.io/posts/2026-07-28/
- Official MCP changelog: https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/changelog.mdx
- Aletheia AI Fluency Markdown: https://github.com/KarstenEvans/aletheia-app/blob/main/aletheia-learn/aletheia-learn-ai-fluency.md
- Aletheia earlier 12 AI guides: https://github.com/KarstenEvans/aletheia-knowledge/blob/main/knowledge/aletheia-12-free-ai-guides.md

**Source integrity:** Original synthesis, attributed links, no full Anthropic course reproduction. Several platform-specific capabilities may change after the 18 Nov 2026 review date; refresh from official sources before publication or decisions.

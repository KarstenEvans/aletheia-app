# Course knowledge review and integration backlog

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence, provenance and human authority.  
[Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — optional appropriate humour and presentation.

**Version 0.1.0 — source publication 28 November 2026.** Original 24 November review retained; proposed integrations are not implemented or independently revalidated. See [AIxpert](Aletheia-AIxpert-course.md).

2026-11-24 | Targeted fact-check; not exhaustive certification.

| Source | Topic | Decision | Destination |
|---|---|---|---|
| Transcript / M1 | Relevant context; trustworthy search; research vs lookup | Retain; verify claim-to-source support and access | AI Fluency / Trust Check |
| M1 pp20,30–31 | Frozen pretraining, two-model web search | Qualify: parameters vs retrieval/memory; architecture varies | AI 101 |
| M2 pp4–13 | Brainstorming and iteration | Retain; separate exploration from selection | Go Walkabout / AI Fluency |
| M2 pp15–27 | Context windows, desktop files | Retain; relevance, truncation, privacy, least privilege | AI Fluency / Secure Development |
| M2 pp29–41 | Reasoning, sycophancy | Qualify: not guaranteed; neutral framing and external checks | AI Fluency |
| M2 pp46–59 | Outlining, rubric, cross-model review | Retain; models can share errors | Writer's Vibe / AIxpert |
| M3 pp5–26 | Multimodal capability, image errors | Retain; availability varies; diffusion not universal | AI Fluency |
| M3 pp28–39 | Apps and analysis | Retain; test code, check data and calculations | AIxpert |
| W1 pp4–8 | A→B and next-word prediction | Clarify next-token and self-supervised pretraining; posttraining can use supervised/reinforcement methods | AI 101 |
| W1 pp1–4; W4 pp1–3 | AGI distant, risk predictions | Treat as opinions; no established timetable; distinguish operational and speculative risks | AI 101 |
| W2 pp24–26 | Accuracy and datasets | Separate train/validation/test; use precision/recall and cost-sensitive measures where relevant | AIxpert |
| W3 pp1–4 | Pipelines | Retain; modern architectures vary | AIxpert |
| W4 pp2–12 | Explainability, fairness, attacks | Retain; heatmaps not proof of reasoning; add prompt injection and excessive agency | All |

## Proposed original lab backlog
1. Prompt comparison: choose any available free model; compare baseline and context-rich prompt, keep task constant; score evidence, usefulness and uncertainty.
2. Source challenge: compare official source and outdated secondary source; identify unsupported claims and dates.
3. Bias challenge: contrast leading and neutral prompts using a fictional proposal; evaluate with rubric; repeat and record variance.
4. Context lab: compare irrelevant context versus concise relevant context using synthetic documents.
5. Build a small local HTML calculator; test known cases, invalid input and accessibility; inspect code and avoid external dependencies.
6. Capstone: solve a real multi-step task, demonstrate iterations and provide a final artefact plus verification and reflection. Use synthetic/public data, no paid requirement.

## Verification sources
Official course structure: https://www.deeplearning.ai/courses/ai-prompting-for-everyone
OpenAI documented sycophancy incident: https://openai.com/index/sycophancy-in-gpt-4o/
Google ML glossary: https://developers.google.com/machine-learning/glossary
Dataset splitting: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets
NIST generative AI risk profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
OWASP prompt injection: https://genai.owasp.org/llm2026/llm012026-prompt-injection/

No paid code accessed, no provider benchmarks independently reproduced, no exhaustive claim-by-claim validation or testing of proposed labs. Current Aletheia course repository contents not audited. Course mapping is a proposal, not a confirmed list of missing lessons.

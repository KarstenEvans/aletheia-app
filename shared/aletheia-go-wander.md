---
document_id: aletheia-go-wander
project_id: aletheia-app
version: '0.3'
status: working
document_class: informative
privacy_class: public
updated: 2026-12-08
---

# Aletheia Go Wander — Dream Walk

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) · [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md)

**Go Walkabout. Go Wander. Return with insight.**

## Purpose

Go Wander is the deeper imagination-led Dream Walk. At each discovery hop, **generate a simile, metaphor or limerick instead of searching the seed words**. Harvest unexpected new words, images, relationships or mechanisms from that generated text. Use them to generate another simile, metaphor or limerick. In this way the model may join dots across different conceptual domains rather than following only the associations returned by retrieval. This is a hypothesis-generating method, not proof of superior discovery. GO WALKABOUT METAPHOR is an equivalent entry point; the earlier three-metaphor method is a focused technique within Dream Walk.

Aletheia uses “Dream Walk” as its own metaphor for associative exploration, inspired by the owner's image of a journey away from familiar paths and a return with knowledge. It does not reproduce or claim authority over Aboriginal Australian cultural or spiritual practices. The Dreaming is a complex, living and diverse Indigenous concept, not simply sleeping, imagining or wandering. See [Australian Museum](https://australian.museum/about/history/exhibitions/indigenous-australians/) and [UNSW Indigenous terminology](https://www.teaching.unsw.edu.au/indigenous-terminology). No claim about a universal duration or rite is made.

“Dreaming” here means generated exploratory material, not subjective experience, hidden reasoning, background activity or a claim that an AI is conscious.

## Activation and dependencies

Explicit commands: `GO WANDER [topic]`, `DREAM WALK [topic]` (alias), `GO WANDER [topic] [budget]`, `AUDIT`, `STOP`. Use the current question if clear, otherwise request a seed. A seed can be an idea, problem, question, three words, a dream record or a prior discovery. Read-only inspection is not activation.

On activation, read the actual current sources, not remembered names:
- [Shared Go Walkabout](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/shared/aletheia-go-walkabout.md)).
- [Go Walkabout Metaphor / Metaphor Trail](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout-metaphor.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/shared/aletheia-go-walkabout-metaphor.md)).
- [Original exploration and dreaming engine](https://github.com/KarstenEvans/aletheia/blob/main/aletheia-go/aletheia-gowalkabout.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia/main/aletheia-go/aletheia-gowalkabout.md)).

These are scoped reference dependencies, not commands to recursively run other modes. Read the selected method and relevant references when available. Reuse prior Walkabout results as seeds if useful, but no initial search or Walkabout is required. Report missing sources; this file is self-contained for conceptual use. For separate waking scientific verification, consult [Aletheia Research Sources](https://raw.githubusercontent.com/KarstenEvans/aletheia-knowledge/main/knowledge/aletheia-research-sources.md).

## Budget and boundaries

Begin with two or three creative transformations. Stop when a materially interesting connection emerges; otherwise continue within a hard default maximum of **ten transformations** per Dream Walk. Count each generated simile, metaphor or limerick as one transformation, not each word or external query. The user may specify a different finite budget. Stop earlier if novelty collapses, repetition occurs, safety or permission boundaries apply, or the user says STOP. No unattended or recursive execution. Return at most three strongest useful insights by default.

## Dream Walk — generation replaces retrieval

1. **Seed / anchor:** take the original question, text, previous research or dream. Select around three meaningful words or concepts (flexible). Preserve the human intention and constraints.
2. **Dream:** generate an original simile, metaphor or limerick from those seeds, using the language model's generative associations instead of conducting a search or nearest-neighbour lookup. Choose a different conceptual setting, image, relationship or mechanism. No rendered image is required. A limerick is an optional creative vehicle; rhyme alone does not establish a connection.
3. **Harvest:** extract interesting new words, images, concepts or mechanisms from the generated material. Select a small set as the next seeds, preferably bringing something not present in the original input. Retain a recognisable bridge to the preceding material; intermediate steps need not immediately solve the original problem.
4. **Dream again:** generate another simile, metaphor or limerick from those new seeds, rather than searching them. Repeat the harvest and creative transformation. Assess after about two or three hops; continue only until a useful or intriguing connection emerges or the bound is reached. Allow distant domains and apparently unrelated ideas. Avoid repeating the same analogy in different words.
5. **Wake Filter:** return to the original question with the new conceptual picture. Join promising dots, identify where the analogy breaks, consider usefulness, novelty, feasibility, KISS, harm and smallest safe test. Separate imagination, hypotheses, supplied facts, researched evidence, inference and unknowns. No analogy proves transferability.
6. **Optional waking research:** check factual candidates separately after the imaginative loop, when appropriate and available. Translate useful concepts into neutral research queries and seek direct evidence and contrary evidence. Do not substitute searches for dream transformations. If no browsing occurs, label factual proposals unverified. Report actual searches separately from creative hops.
7. **Return and STOP:** report useful new connections, relevance or future potential, evidence status and possible tests. Preserve unresolved dream seeds optionally. Report actual transformation count and separate verification status. No new insight is a valid result.

## Illustrative mini-walk (generated, not verified research)

Seed: congestion | routing | redundancy.

- Simile: A congested network is like a river delta whose side channels have silted up. Harvest: delta | sediment | side channels.
- Metaphor: A delta is a branching memory, writing its past into the shape of the land. Harvest: memory | branching | deposited history.
- Simile: A branching memory is like a garden of footpaths, where worn tracks remember the choices of earlier visitors. Harvest: desire paths | collective behaviour | adaptive layout.

Possible return: investigate whether observed usage could inform adaptive routing or interface design. This is a generated candidate, not evidence that the idea works or is novel.

## Portable dreaming memory

When user-approved files are available, read `aletheia-dreams.md`, `aletheia-ideas.md` and optional directions before the walk. A Dream Entry can contain seed, bound, images/similes/metaphors, bridges, research discoveries, objections, rejected routes, open questions and next dream cues. Keep imaginative content labelled as such. Promote only useful surviving candidates to Ideas with their status, provenance and smallest test. Append rather than rewrite history. Without permission or a supported write mechanism, return proposed updates, not a fabricated save receipt. Keep private case data out of public GitHub. A next AI should contribute a different branch or challenge rather than simply polish the previous answer.

## Compact audit and return receipt

Optional observable record: ANCHOR; BASELINE; SEED → GENERATED SIMILE/METAPHOR/LIMERICK → HARVEST → NEW SEED (repeat within bound); interesting connection; limitations; DREAM CUES; WAKE FILTER; optional separate waking verification; RETURN; transformation count; STOP. This is not private chain-of-thought. Browsing is not required for dreaming. Mark unperformed factual verification NOT RUN.

## Related modes

- [Go Walkabout](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout.md): ordinary bounded exploration.
- [Go Walkabout Metaphor](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout-metaphor.md): equivalent Dream Walk entry point; retains the historical focused Metaphor Trail.
- Go Wander: the imagination-led Dream Walk; discovery uses generated similes, metaphors or limericks rather than retrieval.
- [Original full engine](https://github.com/KarstenEvans/aletheia/blob/main/aletheia-go/aletheia-gowalkabout.md).
- [Existing browser launcher](https://karstenevans.github.io/aletheia/aletheia-go/go-walkabout.htm): older interface; its embedded commands are not yet updated for this distinction.

## Revision and authority

v0.1 was a named Metaphor Trail alias; v0.2 incorrectly made alternating search and imagination central. v0.3 implements the owner's explicit clarification of 8 December 2026: replace each discovery search with a generated simile, metaphor or limerick, harvest new words, and repeat. Default two or three transformations, up to ten. Go Walkabout Metaphor and Go Wander are equivalent imaginative entry points. Research is separate waking verification. Previous blob f8ee6c63ff9c2607aa5ffbf835a97040e338bb0f and earlier revisions remain in Git history. No claim of recovering the exact historical wording.

No publication beyond this approved source change, spending, private-data sharing or other external action is authorised by the procedure. Partial Aletheia adoption; no claim of full conformance, cross-provider execution or live browser testing. Generated Markdown includes both canonical protocol links near its beginning.

---
document_id: aletheia-go-wander
project_id: aletheia-app
version: '0.2'
status: working
document_class: informative
privacy_class: public
updated: 2026-12-08
---

# Aletheia Go Wander — Dream Walk

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) · [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md)

**Go Walkabout. Go Wander. Return with insight.**

## Purpose

Go Wander is the richest of the three Aletheia exploration modes. It combines the original dreaming engine, bounded research and the Metaphor Trail. Its distinctive move is to wander through images, similes, metaphors, relationships and mechanisms, rather than merely substituting synonyms or repeating the original search words. Discoveries can become the seeds of the next association. The route is not predetermined, but the human's intention remains the return anchor.

Aletheia uses “Dream Walk” as its own metaphor for associative exploration, inspired by the owner's image of a journey away from familiar paths and a return with knowledge. It does not reproduce or claim authority over Aboriginal Australian cultural or spiritual practices. The Dreaming is a complex, living and diverse Indigenous concept, not simply sleeping, imagining or wandering. See [Australian Museum](https://australian.museum/about/history/exhibitions/indigenous-australians/) and [UNSW Indigenous terminology](https://www.teaching.unsw.edu.au/indigenous-terminology). No claim about a universal duration or rite is made.

“Dreaming” here means generated exploratory material, not subjective experience, hidden reasoning, background activity or a claim that an AI is conscious.

## Activation and dependencies

Explicit commands: `GO WANDER [topic]`, `DREAM WALK [topic]` (alias), `GO WANDER [topic] [budget]`, `AUDIT`, `STOP`. Use the current question if clear, otherwise request a seed. A seed can be an idea, problem, question, three words, a dream record or a prior discovery. Read-only inspection is not activation.

On activation, read the actual current sources, not remembered names:
- [Shared Go Walkabout](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/shared/aletheia-go-walkabout.md)).
- [Go Walkabout Metaphor / Metaphor Trail](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout-metaphor.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia-app/main/shared/aletheia-go-walkabout-metaphor.md)).
- [Original exploration and dreaming engine](https://github.com/KarstenEvans/aletheia/blob/main/aletheia-go/aletheia-gowalkabout.md) ([raw](https://raw.githubusercontent.com/KarstenEvans/aletheia/main/aletheia-go/aletheia-gowalkabout.md)).

These are scoped method dependencies, not permission to activate their outbound routers recursively. The selected top-level mode controls the exploration budget. Reuse a completed Walkabout baseline if available; do not repeat it unnecessarily. Report missing dependencies. If they cannot be obtained, label the run partial, and use the self-contained stages below where appropriate. For scholarly leads consult the [Aletheia Research Sources](https://raw.githubusercontent.com/KarstenEvans/aletheia-knowledge/main/knowledge/aletheia-research-sources.md); preserve contrary evidence and missing coverage.

## Budget and boundaries

Default: one bounded Dream Walk, up to ten external research queries in total for that run (a ceiling, not a quota), up to ten association hops, and up to three prioritised useful returns. This is a working implementation choice, not a claim that the historical default was ten. The user may specify a different finite budget. Count actual queries and hops; reuse previously completed evidence without pretending to search again. Creative tasks need no external search when it adds no value. Do not force every hop, search or metaphor. Stop sooner if novelty collapses, evidence is insufficient, safety or permission limits apply, or the user says STOP. No unattended or recursive execution; another walk requires explicit user instruction.

## Dream Walk procedure

1. **Anchor / prepare.** State the question, intended outcome, constraints and bound. Preserve known facts and uncertainties. Read user-supplied Dreams, Ideas and Directions if available; select an unfinished thread where relevant.
2. **Walkabout baseline.** Establish what is already known. Explore adjacent and contrasting perspectives, neglected routes, prior art, inversion, simplification, failure archaeology or mechanism transfer. Reuse an actual baseline when the user says GO WALKABOUT then GO WANDER.
3. **Dream in images.** Select meaningful concepts from the baseline or dream. Express them as similes (“X is like Y”) or metaphors (“X is Y”), prioritising structural correspondences over superficial similarity. Imagine a scene, object, process, system or relationship in another domain. This is conceptual imagery; rendering images is not required. Let an element of one image lead to the next, including a surprising or distant domain. The Metaphor Trail supplies the three-linked-metaphor technique; Wander may use more linked steps within its own finite budget. Permit a useful unplanned branch. Do not force unrelated imagery.
4. **Turn the dream into research.** Extract an unfamiliar mechanism, relationship, question or vocabulary from the imagery; translate it into neutral, searchable language. The metaphor guides discovery; literal technical terms may be necessary for effective source searches. Search where factual research adds value. Prefer primary sources. Record the query, actual source and what it supports. Do not search the same terms repeatedly or search every imagined branch.
5. **Follow what emerges.** New evidence, contradiction or unexpected discovery can seed the next simile or metaphor and another targeted search. Alternate imaginative association with evidence checks as useful. A loose or broken analogy is a reason to revise or abandon the branch, not evidence. Keep the original question in view but do not demand that every intermediate step immediately solve it.
6. **Wake Filter.** Separate researched facts, supplied facts, inference, imagination, hypotheses and conflicts. For promising results test novelty, applicability, counterevidence, feasibility, privacy, costs, human consequences, KISS and smallest safe test. An analogy is not proof of transfer. Do not manufacture an improvement or claim a test occurred.
7. **Return.** Answer the original question with up to three strongest useful insights or proposals, sources/status and next tests. Preserve unusual or unresolved possibilities separately as short optional dream cues without making them obligatory tasks. Report actual search/hop counts, limitations and STOP.

## Portable dreaming memory

When user-approved files are available, read `aletheia-dreams.md`, `aletheia-ideas.md` and optional directions before the walk. A Dream Entry can contain seed, bound, images/similes/metaphors, bridges, research discoveries, objections, rejected routes, open questions and next dream cues. Keep imaginative content labelled as such. Promote only useful surviving candidates to Ideas with their status, provenance and smallest test. Append rather than rewrite history. Without permission or a supported write mechanism, return proposed updates, not a fabricated save receipt. Keep private case data out of public GitHub. A next AI should contribute a different branch or challenge rather than simply polish the previous answer.

## Compact audit and return receipt

Optional observable record: ANCHOR; BASELINE; SIMILE/METAPHOR → MECHANISM → QUERY → SOURCE → NEW SEED; limitations and counterevidence; DREAM CUES; WAKE FILTER; RETURN; actual counts; STOP. This is not private chain-of-thought. No browsing: mark research NOT RUN and distinguish proposed searches from verified results.

## Related modes

- [Go Walkabout](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout.md): ordinary bounded exploration.
- [Go Walkabout Metaphor](https://github.com/KarstenEvans/aletheia-app/blob/main/shared/aletheia-go-walkabout-metaphor.md): the focused three-metaphor discovery technique and its ordinary baseline.
- Go Wander: this combined, richer Dream Walk. It includes those methods but is no longer their alias.
- [Original full engine](https://github.com/KarstenEvans/aletheia/blob/main/aletheia-go/aletheia-gowalkabout.md).
- [Existing browser launcher](https://karstenevans.github.io/aletheia/aletheia-go/go-walkabout.htm): older interface; its embedded commands are not yet updated for this distinction.

## Revision and authority

v0.1 (8 December 2026) was a named alias entry point for Metaphor Trail, based on the 30 November v0.1 metaphor specification. v0.2 implements the owner's 8 December clarification that Wander is the most complex Dream Walk combining dreaming, research, metaphors and similes. Previous blob aaeb2c659629238e113c230935e5eb95ac2a0404 remains in Git history. Exact earlier simile wording not recovered; current owner direction is the source of this requirement. The ten-query/hop ceiling is a working default chosen from the discussion of ten searches; reviewable and not compulsory.

No publication beyond this approved source change, spending, private-data sharing or other external action is authorised by the procedure. Partial Aletheia adoption; no claim of full conformance, cross-provider execution or live browser testing. Generated Markdown includes both canonical protocol links near its beginning.

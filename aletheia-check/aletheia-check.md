# Aletheia Check 0.2

[Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol) — evidence, provenance, uncertainty and human authority. [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol/blob/main/THALIA_PROTOCOL.md) — optional constructive humour; never a substitute for evidence.

**Status:** working developer-tool prototype, not a full release. Free-first, local, provider-independent. Part of Aletheia Improve's maintenance workflow; not a replacement for Site Audit, Trust Check, or the existing Storyteller preflight.

## Run

Requires Node.js 18+; no npm packages, AI account or API. From a checkout of `aletheia-app`:

```sh
node aletheia-check/check.mjs . aletheia-check/aletheia-app.json
node --test aletheia-check/test.mjs
```

For historical Swindon GitHub mirror documentation only (not recommended for production), from the same Apps checkout:

```sh
node aletheia-check/check.mjs ../SwindonOrgUK aletheia-check/swindon-mirror.json
```

Or use your own project root and JSON profile. Run from a trusted checkout; review the source and profile before execution. All project inspection is read-only, local and bounded to explicitly selected paths. Reports go to stdout; redirect to a user-selected file if needed. No automatic repair, upload, execution of inspected code, network access or publication. Keep reports private if they contain private project paths or data.

## Profile and results

A profile must contain `required` (nonempty), `json`, `html`, and `contains` arrays. Optional `basePath` maps root-relative web paths (e.g. `/aletheia-app/`) into the checkout. `required` lists regular files; `json` checks JSON syntax; `html` checks supported static local `href`/`src` destinations; `contains` lists objects with `file` and `text` (literal text-presence assertions, not behaviour tests). Example:

```json
{"basePath":"/","required":["index.html"],"json":[],"html":["index.html"],"contains":[{"file":"index.html","text":"Menu"}]}
```

Exit 0 means no failed static assertions; exit 1 means at least one failed assertion; exit 2 means invocation/profile error. The JSON report includes each check, evidence detail and PASS/FAIL/NOT_TESTED counts. A PASS does not authorise publishing. An AI may explain the results and propose changes, but must not turn missing or untested evidence into a pass.

## Limits and next steps

The HTML inspection is deliberately lightweight, not an HTML parser: quoted static attributes only, no full entity decoding, anchor validation, CSS references, dynamically generated links, Markdown links or browser execution. Directory links assume `index.html`. Unmapped root-relative paths, external URLs, fragments, HTML base elements, live deployment, accessibility and browser behaviour are not verified. The tool rejects symlinks and escaping paths, limits inspected text files to 8 MiB, and is not a security sandbox for a hostile/concurrently modified filesystem. JSON syntax is not schema validation. Literal text checks cannot establish functionality.

Use an explicit profile for each important page or app; do not silently expand into a repository-wide mandatory gate. Run browser/live checks separately; preserve the existing Storyteller preflight and Site Audit. Future proposals: manifest consistency, Markdown links, baseline regression fixtures, browser checks and optional CI; no CI or automatic edits in 0.1.

## Provenance and verification

2026-12-16: owner requested creation and publication of Aletheia Check. Design inspired by the reviewed governance/checking approach in [Neviton Santana's AletheIA](https://github.com/nevitonsantana/AletheIA), not copied code. Existing Aletheia Improve `preflight.mjs` was reviewed and preserved. Current Apps AGENTS, Safe Bootstrap, README, GUI, Dev, Code, Ideas, Tasks, Improve specification/registry and the five project boot documents were retrieved. Seven local Node 22 fixture tests passed; Windows, live Pages, browser and full repository checks remain unverified. The Swindon profile covers mirror documentation only and does not imply production-site coverage. Rollback: revert the dedicated publication commit; no existing runtime or shared rules need changing.

## Live Swindon.org.uk — 0.2

Owner correction, 16 December 2026: production `https://swindon.org.uk/` is current; the GitHub mirror is not. Use the live profile for production checks, not `swindon-mirror.json` (historical documentation only). From the Apps checkout:

```sh
node aletheia-check/live.mjs aletheia-check/swindon-live.json > swindon-check.json
node --test aletheia-check/live-test.mjs
```

Run locally with Node 18+ and ordinary internet access. No AI, credentials, npm packages or browser CORS dependency. Explicit 14 targets: homepage, nine observed navigation routes, www homepage, robots.txt, sitemap.xml and llms.txt. GET only, sequential, 350 ms spacing, ten-second request timeout, maximum five redirects, 2 MiB inspected body cap, only the two Swindon HTTPS origins; no query URLs, automatic crawling, browser impersonation or circumvention. Stops on 401/403/429. HTTP 404/5xx are observed failures; DNS/transport/refused requests are NOT_TESTED. Checks titles, H1, presence of canonical and description, declared noindex, redirect chains, basic discovery-document formats, and lists up to 100 static internal links per HTML page; unrequested links are listed separately, not certified. Regex extraction is limited to quoted attributes; no complete HTML/XML parser, sitemap coverage, robots policy interpretation, soft-404 detection, external links, browser behaviour or Google indexing validation. HTTP 200 does not prove content correctness. Exit 0 = no failed assertions and at least one successful HTTP response; 1 = failure; 2 = invalid invocation/profile; 3 = no successful responses and no failed assertions. Always inspect NOT_TESTED. The original offline checker is unchanged.

Verification: nine Node 22 fixture tests and syntax check passed locally before publication. The assistant's web reader retrieved the home and nine navigation pages on 16 December; robots/sitemap/llms fetches were unavailable there. Direct local DNS failed, so real HTTP execution of the new checker remains pending on an ordinary network. No production files or security settings modified. No scheduled scan enabled.

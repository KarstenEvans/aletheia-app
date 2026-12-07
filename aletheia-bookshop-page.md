# Aletheia Bookshop — page specification

Version 0.1 · 7 December 2026 · Owner authorised initial GitHub publication and inline list widgets.

## Canonical files
- `aletheia-bookshop.htm`: approved standalone HTML, enhanced with 11 inline collection displays.
- `aletheia-bookshop-page.md`: reconstruction and acceptance notes. No separate resource HTML.

## Design and behaviour
Use the original green two-tree emblem, existing compact menu, normal HTML GET search at Bookshop UK beta-search (keywords and hidden aid=18254), affiliate category navigation, 11 owner-curated collections and separate retailer gift-guide links. Keep each collection heading an ordinary direct link with aid=18254, sponsored disclosure and data-awinignore. Under it use the owner's Bookshop UK list widget pattern: script src https://uk.bookshop.org/widgets.js, data-type=list, data-list-slug equal to the exact public slug. No numeric list ID invented. All links work independently of the widget. Preserve optional search widget and ordinary search fallback. Use Bookshop's own covers and dynamic list data; no local copy of the catalogue. Full-width collection rows, overflow controlled on narrow screens. Bookshop handles checkout and personal information. Third-party widget content and cookies are controlled by Bookshop, not Aletheia. Direct title links carry the owner-supplied affiliate ID; widget commission behaviour is not independently verified. Use shared seasonal Constellation with static fallback navigation. Direct Bookshop-only commercial destinations: no Awin MasterTag added because existing documentation uses conflicting publisher IDs and it is unnecessary for these direct links; separate audit required.

## Collection slugs
- terry-pratchett-reading-and-listening-guide-41-discworld-titles
- stephen-fry-reads
- weird-history
- halloween-xmas-gifts
- best-sellers-swindonorguk
- aletheia-007-agent
- personal-data-security-aletheia-007-agent
- personal-data-security-aletheia-007-agent-swindonorguk
- the-colour-of-rice-riceberry-beret-purple-grain-p
- perl
- fortran-programming

## Evidence and validation
Approved HTML recovered from current conversation attachment; source structure retained. Public storefront checked 7 December 2026: https://uk.bookshop.org/shop/aletheia lists all 11. Widget pattern supplied by owner, general guidance https://bookshophelp.freshdesk.com/en/support/solutions/articles/65000189603-how-do-affiliate-links-widgets-work-on-bookshop-org- . UK script could not be fetched independently. Static checks: 11 unique list slugs, 91 UK Bookshop anchors with aid=18254, ordinary search form with aid field, shared navigation included. No claim of live widget rendering or successful commission. Test on Pages desktop/mobile, no-JS fallback, click-through attribution and real dashboard receipts. No account or checkout changes.

Related: [Aletheia Protocol](https://github.com/KarstenEvans/aletheia-protocol), [Thalia Protocol](https://github.com/KarstenEvans/thalia-protocol), [Bookshop task](tasks.md#bookshop-001--aletheia-bookshop--original-curation-and-discovery--7-december-2026).

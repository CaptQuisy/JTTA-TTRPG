# JTTA Character Creator 1.7

Extract the entire ZIP, then open `index.html` in a modern browser. No server, installation, internet connection, or third-party dependencies are required. Keep the folders together. For GitHub Pages, publish the folder unchanged and link to its index.html.

Select Experience Level 1–9 in Attributes, then use the eight tabs to create a character. Select Hindrances before Edges to determine the Edge Point budget. The review panel flags incomplete allocations. Save JSON to retain your work; load that file to resume. Print character sheet opens the browser print dialog (choose Save as PDF if desired). Portraits are embedded in saved JSON. No data is transmitted. There is no automatic persistence: save before closing.

## Maintenance
- `data/`: separate classic JavaScript data files, not fetched JSON, so file:// works.
- `js/validation.js`: derived values, budget checks and review.
- `js/creator.js`: state, UI, save/load and sheet rendering.
- `css/`: screen and print styles.

Rules source: supplied JTTA repository revision 63f4aefc07119ed3d180d7f837b132537f01f45c, 25 November 2026. Character chapters 02.0–02.7 and Equipment 03.5–03.6. Data includes 26 Backgrounds, 15 Skills, 37 Edges, 30 Hindrances and 723 equipment listings (updated in v2.3). Source descriptions are reproduced/adapted for display. See https://captquisy.github.io/JTTA-TTRPG/ for the full rules.

GM decisions: historical availability, signature item selection, issued equipment, reasonable quantities, Wealth/Poverty adjustments and campaign-specific restrictions remain subject to GM approval. The application tracks selections rather than currency. Equipment profiles and situational Edge modifiers are not automatically calculated. Custom equipment is supported; custom Backgrounds/Edges/Hindrances require editing the data files. Combat tracking and extraordinary powers are not implemented. Random generation allows swaps and rerolls; GM supervises generation. No Archetypes appear in this source's creation procedure.

Rules adapted from Journey Through the Ages by Christopher Hanson, © 2026, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changes: application interface, data extraction and validation. No reserved artwork included.

## Version 1.1
Edges and Hindrances are alphabetized. Equipment search supports multiple era checkboxes (OR matching, with Any-era items included); clear all to show every era. Each Serious, Critical and Lethal Wound slot has a separate condition field in the review panel, saved in JSON and displayed on the printable sheet. Older JSON saves remain compatible.

## Version 1.2
Hindrances precede Edges. Equipment cost checkboxes combine with era and text filters; no cost selection shows all costs. Print styling uses compact 9-point text and keeps Attributes, Skills and Injury Tracker together when space permits.

## Version 1.3
Use the Advancement tab to select Level 1–9. Each level after 1 grants 1 XP. Spend 1 XP per Skill increase, new eligible Edge, existing Edge upgrade, or Wealth increase. Undo purchases in reverse order. Save JSON after advancement; version 1 saves load at Level 1. Starting equipment allowances remain based on starting Wealth, not advancement Wealth. Military Wealth and campaign prerequisites require GM adjudication. Unspent XP carries forward.

## Version 1.4
Finalize Character validates starting allocations and GM approval, then locks creation selections and enables advancement. Return to Draft requires confirmation and resets advancement and GM approval. Description, portrait, equipment and wound notes remain editable. Legacy advanced v1.3 saves load as finalized; other legacy saves load as drafts. Finalization is local, not authenticated GM approval.

## Version 1.5
After finalization, use the Hindrances tab to record acquired Hindrances or increase existing ones to Level 2 with GM approval. Acquired levels grant no Edge Points or XP and do not count toward the starting Hindrance limit. Starting levels remain locked. Minus removes acquired levels only. Effective Hindrances appear on the sheet and affect Fragile Physique wound capacity. JSON version 4 preserves acquired levels; older saves load with none. Return to Draft clears acquired Hindrances along with advancement.

## Version 1.6
Current Wealth Level is shown near the top of the character sheet. Finalized characters can decrease Wealth by one category at no XP cost or refund, or increase it for 1 XP. Both changes are recorded and undoable in order. Military remains GM-managed. Starting equipment allowances are unchanged. JSON version 5 retains Wealth changes and loads older saves.

## Version 1.7
Select starting Experience Level in Attributes. Advancement purchases are available before finalization; unspent XP is allowed. Returning to Draft preserves level and purchases but clears acquired Hindrances. The free Background item is optional and the GM approval checkbox is removed; equipment limits still apply. JSON version 6 supports advanced drafts and imports versions 1–5. Earlier version notes describe historical behavior.

## Version 1.8
Refund individual Skill advancement purchases using the minus button; starting Skill levels are protected. All Experience Levels are selectable. When lowering a level below spent XP, confirm removal of the latest advancement history entries until the remaining history is valid. This can also undo intervening free Wealth decreases. Cancel preserves the character. JSON format remains version 6.

## Version 1.9
Updated starting Common item allowances: Survival 2, Standard 6, Prosperous 8, Military 6, Wealthy 10. All other allowances and exchange rules are unchanged.

## v1.11 — X-Factor
Enable X-Factor in the header, then independently select Psion and/or Technomage. Choose an optional X-Factor Background on Background, then allocate Discipline ranks and power tiers on Skills or Advancement. Separate Power Point pools are calculated from ACT or INT plus the respective ranks. Existing advancement XP rate is unchanged. Dual characters receive one Background and share the seven general points. Discipline cap of five follows existing skill cap; extra starting tiers are granted per rank above one. Technical and Sleight of Hand map to Technology and Finesse. Force Launch is treated as Tier 2 (source labels it Tier 1). Base Tier 1 passive and active abilities are both granted. GM approval applies.

## v1.12
Gender (Male, Female, NA) is selected in Description; NA is omitted from review and print. Older saves default to NA. Starting Hindrances have no aggregate selection limit; only the first two levels grant Edge Points (maximum three starting Edge Points including the base point). X-Factor controls appear below the main toolbar. JSON version 8 accepts older saves.

## v1.13
X-Factor is appended after Equipment in the character sheet review and starts on a new printed page. Known power tiers include their full stored descriptions and activation details. No changes to character rules or JSON format.

## v1.14
Return to Draft retains all selections, including acquired Hindrances (which remain separate and grant no starting Edge credit). Acquired levels can be edited in Draft and saved/loaded. Review and print list Edges before Hindrances. X-Factor expansion states and viewport position are preserved during editing; individual advancement refunds are available subject to prerequisites. Earlier release notes describe historical behavior.

## v2.0 — JTTA Character Workshop
Three-column responsive workshop, persistent navigation and summary, guided setup/review, separate X-Factor step, management navigation, attribute cards, search and selected filters, equipment category and inventory panels, six themes, and local autosave/restore. JSON version 8 and original rules/print sheet retained. Local storage depends on browser permissions; export JSON for durable backups. No Archetypes added because the source rules omit them. Future gameplay tracking (current PP, temporary conditions and session logs) is not included in this release.

## v2.1
Name and gender moved to Character Setup; X-Factor is step 5 when enabled. Load and Save JSON use matching buttons. Browser print title uses the character name (PDF filename depends on browser). Catalog Add buttons appear below item text.

## v2.2
Equipment rows use compact + and − controls beside item text, with Issued below selected items. Review and print place Attributes and Injury Tracker on the left and Skills on the right; narrow screens stack the columns. No rules or JSON changes.

## v2.3
Imported all 723 listings from 03.6-Equipment-List-Expanded.md across 16 categories. Category, availability, era, cost and text filters combine; results show a count and subcategory where applicable. Existing inventory and JSON format remain unchanged. Repeated entries in different source categories are retained.

## v2.4

Equipment catalog, selected equipment, and character sheet equipment are displayed alphabetically by item name. Filters and original item indices are preserved.

## v2.5

Equipment availability uses multi-select checkboxes, matching the cost filter. No selection shows all availability levels. Clear availability filters resets only this filter. Other filters continue to combine with it.

## v2.6

Moved the Equipment category dropdown below the Equipment availability checkboxes. Filter behavior is unchanged.

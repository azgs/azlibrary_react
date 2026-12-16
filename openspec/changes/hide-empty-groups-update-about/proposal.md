## Why

Two client changes are bundled on purpose with the collection-group
consolidation (`azlibrary_database` `consolidate-collection-groups` and
`azlibrary_api` `alias-retired-collection-groups`), so the whole stack can be
tested together on dev before anything is proposed for merge.

1. **The collection dropdown lists groups a visitor can never get results
   from.** On the library site it offers every group the API returns. Two of the
   18 groups on dev, a copy of prod taken 2026-12-16, have no public
   collections: `APIX` "Airphoto indexes" (18 records, none public) and `AZMR`
   "Arizona Mine Files" (1 record, not public). Choosing one returns nothing.
2. **The About page does not say what the site holds.** A draft update exists
   (`About_Page_Draft.docx`; the user finished it on 2026-12-16, with every tracked
   change accepted, and it is now the source for the page text). It adds a collection-by-collection description and two
   new questions. Its collection list is already out of date: it describes ten
   groups that the consolidation removes.

## What Changes

- **Dropdown (`collection-search-form`)**: `SelectCollectionGroup` hides a group
  whose `collection_count` is 0. `GET /dicts/collection_groups` already returns
  that count, public collections only, so **no API change is needed**. It fails
  open (a missing or non-numeric count shows the group) and always keeps the
  group the visitor currently has selected.
- **About page (`about-page`)**: add a hand-written list of the 13 current groups
  that have public collections (the 16 on dev today, less `PEGC`, `GGIF` and
  `AGS9`, which patch 19 of the database change merges away), with ID code and
  description. The finished draft lists 12 collections and covers `ADMM` in its own
  section on the difference between the library and mining sites. Merged groups
  may name the earlier series they absorbed, but need not. Add the draft's new
  questions (slow downloads, what a permalink is, the difference between the two
  sites) and its extra guidance for searchers, and keep the section on using the
  API from a script, since the API is public and worth advertising. Retitle the
  library page "About the Arizona Geological Survey Library" (no "AZLib": that is
  the programming team's name for the software, not a public name). Use American
  spelling throughout (license, catalog). Both builds show the same list; the
  mining build keeps its own holdings text.
- **Decided by the user on 2026-12-16** (see `design.md`): the title, American
  spelling, keeping the API section, and leaving the Bulletins/Special Papers
  description overlap for later (it is being settled offline), and leaving the
  `AGCR` and `AGSP` entries without a note on the patch 19 material. **Still
  open**: any Series or Status values not in the draft. Those cannot be invented,
  so the spec does not promise them.

**Non-goals**

- No API or database change. No counts shown in the dropdown labels.
- The dropdown's sort order is unchanged (by abbreviation).
- The collections list is not generated from the API. The user chose a
  hand-written list knowing it goes stale when groups change.
- The Word draft is not edited; it is the source, the page is the output.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `collection-search-form`: gains a requirement for which groups the Collection
  dropdown offers.
- `about-page`: gains requirements for the collections list and for the new
  download and permalink questions.

## Impact

- **Code**: `azlibrary_react/src/components/container/SelectCollectionGroup.js`
  and `azlibrary_react/src/pages/About.js`.
- **Sequencing**: the About text names the consolidated groups, so it is only
  true on a site whose database has had `azlibrary_database` patches 18 and 19
  applied. Dev has 18 only; prod has neither. **The About change must not reach
  prod before both patches do, and dev needs patch 19 before the About page can be
  checked there.** The dropdown change is harmless either way.
- **No pull request** is to be opened for this change, or the other two, until
  the whole stack has been tested on dev (see `tasks.md`).
- Read at `origin/main` `62a07c5`. Dev figures are from `devazlib` on
  2026-12-16, read only.

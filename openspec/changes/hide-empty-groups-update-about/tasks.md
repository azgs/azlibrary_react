## 1. Inputs only the user can supply

- [x] 1.1 Review comments and spelling: decided 2026-12-16 (design.md, "Review
      comments, as decided"): keep the API section; American spelling.
- [x] 1.2 `AZMR` and `APIX` omitted from the About list: confirmed by the draft.
- [ ] 1.3 Supply Series, and Status where wanted, for the entries the draft
      leaves `[TBD]`: `OGPB`, `ADMM`, `SSGD`, and for the merged groups `NEWS`,
      `OUTR` and `USBM`. (`PEGC`, `GGIF` and `AGS9` no longer need values: patch 19
      merges them away.) Say whether a merged group shows one
      combined value or none (design D9). Until supplied, those entries show no
      such field.
- [x] 1.4 `AGSP` description: **deferred by the user** (the Bulletins overlap is
      being settled offline). The page ships the draft's text. **Decided
      2026-12-16:** the `AGSP` and `AGCR` entries stay as they are and do not name
      the Special Paper 9, Péwé and Folio material patch 19 moves in. The database change needs an
      `AGSP` description too (`consolidate-collection-groups` task 6.3).
- [x] 1.5 "Absorbed" wording: optional, not required (design D8).

## 2. Dropdown

- [ ] 2.1 In `SelectCollectionGroup.js`, add one exported function that decides
      which groups are offered: hide a group when `Number(collection_count)` is a
      finite 0, show it when the count is missing or not a number, and always keep
      the group equal to `fieldValue`. Keep the `ADMM` rule and the sort as they are.
- [ ] 2.2 Use it where the options are built; pass `fieldValue` through.
- [ ] 2.3 Unit tests for the function, one per scenario in the delta spec: count
      3, count 0, count `"0"` and `"12"`, count missing, selected group with 0,
      `ADMM` on the library build.

## 3. About page

- [ ] 3.1 Retitle the library page "About the Arizona Geological Survey Library"
      (no "AZLib", which is the programming team's internal name); the mining
      page title is unchanged.
- [ ] 3.2 Add "What is contained in the different collections?" with the 12
      entries of design D7 (taking the text from the finished draft), showing
      name and description, the absorbed series where the draft names them (D8),
      and Series and Status only where a value exists (D9). Add the section on
      the difference between the library and mining sites (which covers `ADMM`).
      Same content on both builds.
- [ ] 3.3 Add "Why is my download taking so long?" and "What is that
      permalink?", and the added search guidance (try the Mining Info site; tell us
      if something is missing), keeping the page's existing sentence about the
      *Include document text* switch.
- [ ] 3.4 Use American spelling across the page (license, catalog), including
      the existing text that says "licence" and "catalogue".
- [ ] 3.5 Keep every API link on `REACT_APP_AZLIB_API_URL`; no host in the text.

## 4. Keep the list honest

- [ ] 4.1 Add a short comment above the collections list saying which database
      groups it mirrors and that it must be edited when groups are added,
      merged or emptied (the second time it has gone stale).
- [ ] 4.2 Add the same reminder to the notes for any future group change.

## 5. Check on dev, then ship

- [ ] 5.1 `npm test` passes.
- [ ] 5.1a **Dev needs database patch 19 applied first** (it has patch 18 only;
      applying 19 needs the user's fresh explicit go-ahead). Until then the
      dropdown and the About list cannot match.
- [ ] 5.2 On dev with the real API (the API alias change deployed there): the
      dropdown has no `APIX`, `AZMR`, `PEGC`, `GGIF` or `AGS9`, and does have the
      consolidated groups (`AGCR`, `AGDM`, `AGSP`, `NEWS`, `OUTR`, `USBM`).
- [ ] 5.3 `?collection_group=APIX` still shows `APIX` selected and still filters.
- [ ] 5.4 The About page shows the 12 listed entries and the library/mining
      section on both builds, no retired
      group entry, and every link works.
- [ ] 5.5 **No pull request for this change, `alias-retired-collection-groups`
      or `consolidate-collection-groups` until 5.2 to 5.4 pass on dev.**
- [ ] 5.6 Production order: API alias change, then database patches 18 and 19,
      then this change. The About text must not be live before both patches.

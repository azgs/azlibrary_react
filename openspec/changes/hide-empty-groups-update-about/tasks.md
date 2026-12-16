## 1. Inputs only the user can supply

- [x] 1.1 Review comments and spelling: decided 2026-12-16 (design.md, "Review
      comments, as decided"): keep the API section; American spelling.
- [x] 1.2 `AZMR` and `APIX` omitted from the About list: confirmed by the draft.
- [x] 1.3 Supply Series, and Status where wanted, for the entries the draft
      leaves `[TBD]`: `OGPB`, `ADMM`, `SSGD`, and for the merged groups `NEWS`,
      `OUTR` and `USBM`. (`PEGC`, `GGIF` and `AGS9` no longer need values: patch 19
      merges them away.) Say whether a merged group shows one
      combined value or none (design D9). Until supplied, those entries show no
      such field.
      Done: the finished draft carries the Series and Status values that exist; entries
      without one show no such field (design D9).
- [x] 1.4 `AGSP` description: **deferred by the user** (the Bulletins overlap is
      being settled offline). The page ships the draft's text. **Decided
      2026-12-16:** the `AGSP` and `AGCR` entries stay as they are and do not name
      the Special Paper 9, Péwé and Folio material patch 19 moves in. The database change needs an
      `AGSP` description too (`consolidate-collection-groups` task 6.3).
- [x] 1.5 "Absorbed" wording: optional, not required (design D8).

## 2. Dropdown

- [x] 2.1 In `SelectCollectionGroup.js`, add one exported function that decides
      which groups are offered: hide a group when `Number(collection_count)` is a
      finite 0, show it when the count is missing or not a number, and always keep
      the group equal to `fieldValue`. Keep the `ADMM` rule and the sort as they are.
      Done: `hasNoPublicCollections()` and `offeredGroups(groups, selected, site)`
      are exported from `SelectCollectionGroup.js`. The component now keeps every
      group the API returns and applies the rule when it renders, so a group the
      visitor selects after the fetch is never dropped. A count that is `null`,
      blank, whitespace or not a number fails open (note `Number(null)` and
      `Number("")` are 0, so those are tested for explicitly).
- [x] 2.2 Use it where the options are built; pass `fieldValue` through.
- [x] 2.3 Unit tests for the function, one per scenario in the delta spec: count
      3, count 0, count `"0"` and `"12"`, count missing, selected group with 0,
      `ADMM` on the library build.

      Done: `SelectCollectionGroup.test.js`, 16 tests, one or more per scenario,
      plus two that render the component with a mocked API: `?collection_group=APIX`
      keeps `APIX` as the selected option, and an unselected empty group is absent.
      The file imports `@testing-library/jest-dom` itself because the repo has no
      `src/setupTests.js`.
## 3. About page

- [x] 3.1 Retitle the library page "About the Arizona Geological Survey Library"
      (no "AZLib", which is the programming team's internal name); the mining
      page title is unchanged.
- [x] 3.2 Add "What is contained in the different collections?" with the 12
      entries of design D7 (taking the text from the finished draft), showing
      name and description, the absorbed series where the draft names them (D8),
      and Series and Status only where a value exists (D9). Add the section on
      the difference between the library and mining sites (which covers `ADMM`).
      Same content on both builds.
      Done: the 12 entries and the library/mining section, in the draft's wording
      (including its text for `AGSP`, which is the Bulletins sentence, as decided).
      The list is a `collections` array in `About.js`; `Series:` is shown for 8
      entries and `Status:` for all 12.
- [x] 3.3 Add "Why is my download taking so long?" and "What is that
      permalink?", and the added search guidance (try the Mining Info site; tell us
      if something is missing), keeping the page's existing sentence about the
      *Include document text* switch.
- [x] 3.4 Use American spelling across the page (license, catalog), including
      the existing text that says "licence" and "catalogue".
- [x] 3.5 Keep every API link on `REACT_APP_AZLIB_API_URL`; no host in the text.

      Done: the API links still use `REACT_APP_AZLIB_API_URL`. The page text names
      `library.azgs.arizona.edu` and `mininginfo.azgs.arizona.edu` as the draft
      does (the two public sites); a test checks no `dev.data` or `dev.library` host
      appears.
## 4. Keep the list honest

- [x] 4.1 Add a short comment above the collections list saying which database
      groups it mirrors and that it must be edited when groups are added,
      merged or emptied (the second time it has gone stale).
      Done: a comment above the `collections` array in `About.js`.
- [ ] 4.2 Add the same reminder to the notes for any future group change.

## 5. Check on dev, then ship

- [x] 5.1 `npm test` passes.
      Done 2026-12-16: `CI=true npx react-scripts test --watchAll=false`, 28 tests
      in 2 suites pass (`About.test.js` 12, `SelectCollectionGroup.test.js` 16).
      ESLint is clean on the four files, and `react-scripts build` compiles (the
      build used a placeholder API address; it only overwrote the git-ignored
      local `azlibrary_react/build/`).
- [x] 5.1a **Dev needs database patch 19 applied first** (it has patch 18 only;
      applying 19 needs the user's fresh explicit go-ahead). Until then the
      dropdown and the About list cannot match.
      Done 2026-12-16: patch 19 is applied to `devazlib` (groups 18 to 15).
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

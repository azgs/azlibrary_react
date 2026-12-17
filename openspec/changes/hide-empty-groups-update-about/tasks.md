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
- [x] 3.6 Layout and accessibility pass (design D11): jump list, collection cards,
      collapsible practical answers, print styles. Done 2026-12-16 on the branch,
      not committed: `About.js`, `Style.css`, `About.test.js` (34 tests pass in 2
      suites, ESLint clean, build compiles; checked at desktop and phone width in
      a local static build, no sideways scrolling).

- [x] 3.7 Hash-change fix: a hash typed while the About page is already open now
      opens that answer and focuses its heading (`About.js`, two tests).
      Done 2026-12-17, not committed.
- [x] 3.8 Make the help role clear (design D12; the strip described here was replaced by
      the corner Help link, see 3.10): ribbon item renamed "About & Help",
      breadcrumb likewise, new `HelpStrip` under the search panel on the main
      page (`HelpStrip.js`, `Home.js`, `Layout.js`, `Style.css`), tests in
      `HelpStrip.test.js` and `Layout.test.js`. Done 2026-12-17: 39 tests pass in 4
      suites. Not committed, not on dev. The test run was very slow that day (one
      suite took ten minutes; Box sync and virus scanning were busy) but nothing
      failed.

- [x] 3.9 Recent Changes box (design D13): removed the library lead-in sentence,
      added the About & Help entry (both sites) and the merged-groups entry
      (library only), in `Layout.js` with new tests in `Layout.test.js`, then tightened the wording
      (option A: five search entries became four), then added an
      accessibility entry at the user's request: 7 entries on the library, 6 on
      mining. Check its wording again after 5.7. Done 2026-12-17. Not committed, not on dev. Open
      question for the user: shorten the mining site's two-paragraph intro too?

- [x] 3.10 Replace the help strip with a corner Help link (design D12, revised):
      new `HelpLink.js` in the filter panel (`Search.js`, `Style.css`), removed
      `HelpStrip.js`, its test and its use in `Home.js`, Recent Changes wording
      updated, spec scenarios revised. Done 2026-12-17 on the branch; not
      committed, not on dev. Dev still shows the grey card until 5.13.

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
- [x] 5.2 On dev with the real API (the API alias change deployed there): the
      dropdown has no `APIX`, `AZMR`, `PEGC`, `GGIF` or `AGS9`, and does have the
      consolidated groups (`AGCR`, `AGDM`, `AGSP`, `NEWS`, `OUTR`, `USBM`).
      **Deployed to dev and checked 2026-12-16** (with the user's go-ahead),
      on `azlibrary-t23`: `git fetch origin`, `git checkout
      hide-empty-groups-update-about` (at `1bdaa6c`, a fast-forward from `ddm-dev`
      at `c8fbb9f`; no dependency changes, so no `npm ci`); the library variant
      built with `REACT_APP_SITE=azlibrary` (`main.99331447.js`) and the mining
      variant with `REACT_APP_SITE=ADMM` (`main.0ac40ea8.js`), the setting passed on
      the command line so `.env` was never edited. Each served folder was backed
      up first (`html.bak-20261216` under `/var/www/azlibrary_react` and
      `/var/www/mines_react`) and then synced with `sudo rsync`. Note for next
      time: `rsync -a` copied the build folder's owner and mode onto the served
      folder (`root:root` 775 became `ec2-user` 755); it was put back with
      `chown root:root` and `chmod 775`, and the second site was synced with
      `-rlt --no-perms --no-owner --no-group`, which does not change them.
      Before: dev.library served `main.94801033.js` and both mining hosts
      `main.abb74ba5.js`. After: `main.99331447.js` and `main.0ac40ea8.js`.
      **Rollback:** `sudo rsync -a --delete html.bak-20261216/ html/` in each
      folder, and `git checkout ddm-dev` for the source.
      In the browser on `dev.library`, the Collection dropdown offers exactly 12
      groups (`ADGM`, `AGCR`, `AGDI`, `AGDM`, `AGSB`, `AGSP`, `AOFR`, `NEWS`, `OGPB`,
      `OUTR`, `SSGD`, `USBM`): no `APIX`, `AZMR`, `PEGC`, `GGIF`, `AGS9` or `ADMM`.
      The mining build does not render this dropdown at all (it shows its own
      `SelectMineCollection`, unchanged), so the `ADMM` rule is covered by the unit
      tests only.
- [x] 5.3 `?collection_group=APIX` still shows `APIX` selected and still filters.
      Checked on `dev.library`: `?collection_group=APIX` shows "Airphoto indexes"
      selected, the dropdown has 14 options (the 12, All and `APIX`), and the page
      reports "Total collections returned: 0", so the filter is still applied.
- [x] 5.4 The About page shows the 12 listed entries and the library/mining
      section on both builds, no retired
      group entry, and every link works.
      Checked on `dev.library/about/` and `dev.mininginfo/about/`: 12 entries
      on both; `Series:` on 8 and `Status:` on 12; no TBD or placeholder text; no
      British spelling; no retired group as an entry; the library title is "About
      the Arizona Geological Survey Library" and the mining title and holdings text
      are unchanged; all API links use the dev API host. Link check from here: every
      link on both pages returned 200 except the pre-existing University of Arizona
      repository link, which answered 301 once and timed out once (the same address
      returns 200 through `hdl.handle.net`).
- [ ] 5.5 **No pull request for this change, `alias-retired-collection-groups`
      or `consolidate-collection-groups` until 5.2 to 5.4 pass on dev.**
- [ ] 5.6 Production order: API alias change, then database patches 18 and 19,
      then this change. The About text must not be live before both patches.
- [x] 5.7 (CLOSED 2026-12-17 with the screen-reader pass NOT done, see the last note; 2026-12-17: the "Open all answers" button had only the theme's faint
      25% focus glow, so it now has the same 3px azurite ring as the answer
      buttons, for keyboard focus only; in `Style.css`, not yet deployed or seen on
      screen. Links use the browser's default ring, unverified.)
      Re-check the new layout on dev after deploy (deployed 2026-12-16, see 5.8): tab through the page with
      the keyboard only (focus ring visible on each accordion button and jump
      link, Enter and Space open an answer, a `#download` link opens its answer),
      read it once with a screen reader, and zoom the browser to 200% and 400%.
      Progress 2026-12-17, on dev build `b265da6` (reported by the user at a real
      browser, not measured by me): keyboard focus ring "looks good" and zoom is
      "good" (the 200%/400% pass).
      Screen reader: NOT DONE. The user has no screen reader available and chose
      on 2026-12-17 to treat that part as unfulfillable, so this task is closed
      without it. Consequence, kept on purpose: nothing may claim the page was
      tested with a screen reader or is WCAG-conformant. The Recent Changes entry
      stays worded "designed to work from the keyboard and with screen readers",
      and design D11's "Not checked: screen reader" stands. Reopen this if a
      screen-reader pass becomes possible or if an accessibility review is asked for.
- [x] 5.8 Redeployed the layout pass (`b758b7d`) to dev on 2026-12-16 with the
      user's go-ahead, the same way as 5.2: fast-forward of the host checkout,
      library build `main.80e1a29f.js`, mining build `main.6745d206.js`, backups
      `html.bak-20261216b` in both served folders, synced with `sudo rsync -rlt
      --no-perms --no-owner --no-group` (both folders stayed `root:root` 775, so
      the earlier owner and mode problem did not recur). Rollback: `sudo rsync -a
      --delete html.bak-20261216b/ html/` per site, then `git checkout ddm-dev`.
      Checked in the browser pane on both sites: 12 jump links, 12 cards, 8
      accordions all closed at start, the jump link to a closed answer opens it
      and moves focus to its heading, Open/Close all work, no sideways scrolling,
      mining title and holdings text unchanged, API links use the dev host.
      Known gap: arriving at `/about/#download` from another page opens the
      answer, but changing only the hash while already on the page (for example
      typing it into the address bar) scrolls and focuses the heading without
      opening it, because the page reads the hash once on load. A `hashchange`
      listener would fix it; not done, not asked for.
- [x] 5.9 Deployed 3.7 and 3.8 (`e81dec3`) to dev on 2026-12-17 with the user's
      go-ahead, the same way as 5.2 and 5.8: fast-forward of the host checkout,
      library build `main.ec04fdd1.js`, mining build `main.f370ee2f.js`, backups
      `html.bak-20261217` in both served folders, synced with `sudo rsync -rlt
      --no-perms --no-owner --no-group` (both folders stayed `root:root` 775).
      Rollback: `sudo rsync -a --delete html.bak-20261217/ html/` per site, then
      `git checkout b758b7d` (previous layout state) or `git checkout ddm-dev`.
      Checked in the browser pane: the ribbon reads About & Help on both sites;
      the Need help? strip shows on the main page of both with four links; a real
      click on "Download taking a long time?" opens the About page with that
      answer open, focus on its heading, and the ribbon and breadcrumb reading
      About & Help; typing `#permalink` while already on the page opens that
      answer and focuses it, leaving the earlier one open; `#find` on the mining
      site opens its answer on arrival; the library dropdown still has the 12
      groups and the mining site still shows its own collection dropdown.
      Strip links are 32px high (AA passes; design D12 corrected). Still open:
      5.7 (focus ring, screen reader, 200% and 400% zoom).
- [x] 5.10 Deployed the grey help card (`e9b06b2`) to dev on 2026-12-17 with the
      user's go-ahead, the same way as 5.9: fast-forward of the host checkout,
      library build `main.5feb7e65.js`, mining build `main.7962b47a.js`, backups
      `html.bak-20261217b` in both served folders, synced with `sudo rsync -rlt
      --no-perms --no-owner --no-group` (both folders stayed `root:root` 775).
      Rollback: `sudo rsync -a --delete html.bak-20261217b/ html/` per site, then
      `git checkout e81dec3`. Checked in the browser pane: on the library main
      page the help strip is a rounded card in the same cool grey as the search
      panel (`rgb(226, 233, 235)`, links 8.1:1); on the mining site it is the
      same warm grey as its search panel (`rgb(244, 237, 229)`); the four links
      are unchanged; a real click on "What is a permalink?" on the mining site
      opens its answer with focus on the heading and the breadcrumb reading
      About & Help. Still open: 5.7.
- [x] 5.11 Deployed the spacing fix (`4b0538a`) to dev on 2026-12-17 with the
      user's go-ahead, the same way as 5.10: fast-forward of the host checkout,
      library build `main.b2b9255f.js`, mining build `main.784a29eb.js`, backups
      `html.bak-20261217c` in both served folders, synced with `sudo rsync -rlt
      --no-perms --no-owner --no-group` (both folders stayed `root:root` 775).
      Rollback: `sudo rsync -a --delete html.bak-20261217c/ html/` per site, then
      `git checkout e9b06b2`. Checked in the browser pane: the help card now sits
      16px below the Apply and Clear filters buttons on the library main page
      (screenshot looked at) and on the mining site (measured), with the card
      colors unchanged. Still open: 5.7.
- [x] 5.12 (done together with 5.13, see below) Deploy 3.9 and the focus-ring change (5.7 note) to dev and check: the
      library box starts with Recent Changes and lists the two new entries; the
      mining box keeps its intro and shows the shared entry only; both can still
      be dismissed. Do not ship this to prod before database patches 18 and 19.
- [x] 5.13 Deploy 3.9, 3.10 and the focus-ring change to dev and check on both
      sites: the Help link shows at the top right of the filter panel (mining
      panel too, under its logo), goes to About & Help, has a visible focus ring
      from the keyboard, and on a phone width sits on its own line above the
      panel title; the card is gone; the Recent Changes box reads as designed.
      Done 2026-12-17: `b265da6` deployed to dev (backups `html.bak-20261217d` in
      both folders, owner/mode `root:root` 775): library `main.d45d9fc4.js`,
      mining `main.39d6f1c6.js`. Checked in the browser pane. Library: Help link
      at the top right of the filter panel (44px high, inside the panel, 10px
      from its edge), no grey card, box starts with "Recent Changes", 7 entries,
      lead-in gone, a real click on Help lands on About & Help with the
      breadcrumb "About & Help". Mining: Help link on the warm-grey panel, own
      intro kept, 6 entries, no merged-groups entry. Phone width (375px, mining
      site): Help on its own line, no overlap with the panel title, no sideways
      scroll. Not checked: the focus ring on screen, screen reader, zoom (5.7).


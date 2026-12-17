## Context

`SelectCollectionGroup.js` fetches `GET /dicts/collection_groups`, sorts by
abbreviation, removes `ADMM` unless `REACT_APP_SITE` is `ADMM`, and renders one
`<option value={abbrv}>` per group. It is also given the current value
(`fieldValue`) by `Search.js`. The endpoint returns `collection_count` for every
group unless `count=false` is passed; the API counts only public
(`private = false`), non-removed, current (`superseded_by is null`)
collections (`azlibrary_api` spec `dictionary-lookups`, "Collection-group
counts"). `About.js` is one hand-written page with a library build and a mining
build, which differ only in the `Holdings` component.

Dev facts (a copy of prod taken 2026-12-16, 18 groups at that point, read only):
exactly two groups have no public collections, `APIX` (18 records, none public)
and `AZMR` (1 record). The smallest other groups were `GGIF` and `PEGC`, with 3
each, and `AGS9`, with 7 public; patch 19 of `consolidate-collection-groups`
merges those three into other groups, so after it the About list has 13 groups,
not 16, and the dropdown no longer offers them.

## Goals / Non-Goals

**Goals:** a dropdown that offers only groups that can return results; an About
page that matches the consolidated groups and the reviewed draft.
**Non-Goals:** API or database change; counts in labels; changing the sort
order; generating the About list from the API; editing the Word draft.

## Decisions

### D1. Hide on `collection_count`, no API change

The count already exists and already means "public, current". Hide a group when
its count is 0.

### D2. Compare numerically; fail open

The count comes from Postgres `count(*)`, a bigint, which pg-promise returns as
a string, so `"0"` is truthy. Convert with `Number()` and hide only when the
result is a finite number equal to 0. A missing field, `null`, or text that is
not a number shows the group. Hiding on missing data would silently empty the
dropdown if the API ever stopped returning the field, for example under
`count=false`.

### D3. The selected group always stays

A link such as `?collection_group=APIX` still applies the filter. If the
dropdown dropped `APIX`, the select would fall back to "--All Collections--"
while the results stayed filtered, which looks like a bug. So a group is kept
when `fieldValue` equals its abbreviation, whatever its count. One edge is left
as it is: the library build still removes `ADMM` even when selected, which is
today's behaviour and out of scope.

### D4. The dropdown only; the API is untouched

A hidden group's abbreviation is still accepted by `GET /metadata`. Nothing here
removes a group or a record, and counts are not shown to visitors.

### D5. Sort order is not changed

The dropdown still sorts by abbreviation. With the consolidation, `AGCR`,
`AGDM`, `NEWS`, `OUTR` and `USBM` interleave with older codes and sorting by name
may read better. Recorded as an optional follow-up, not done here.

### D6. The collections list is hand-written, by the user's choice

The alternative was to render it from `/dicts/collection_groups`, which could not
go stale. The user chose a hand-written list because the draft's Series and
Status fields have no database home and the wording is editorial. The cost is
real and known: this is the **second** time the list has gone stale (the draft
was written before the consolidation). Tasks 4.1 and 4.2 keep that cost visible.

### D7. Which groups the list shows

The 13 groups that have public collections once patches 18 and 19 have run:
`AOFR`, `AGSB`, `ADGM`, `AGDM`, `AGCR`, `AGSP`, `AGDI`, `NEWS`, `OUTR`, `OGPB`,
`ADMM`, `USBM`, `SSGD`. The user's finished draft (2026-12-16) lists **12** of
them as entries, in the order `OFR` (`AOFR`), Bulletins, `ADGM`, `AGDM`, `AGCR`,
`AGSP`, `AGDI`, `NEWS`, `OUTR`, `OGPB`, `USBM`, `SSGD`, and describes `ADMM` in
its own section on the difference between the library and mining sites. The page
follows the draft. `AGS9`, `PEGC` and `GGIF` are gone because patch 19 merges
them away. `AZMR` and `APIX` are **omitted**, for consistency with the dropdown
and as the draft has them (**decided**: the draft no longer lists them).

### D8. Merged groups may say what they absorbed

**Decided 2026-12-16:** the user does not mind that some entries leave the
earlier names out (`NEWS`, `OUTR`), so the spec makes it optional. The finished
draft names them for `AGDM`, `AGCR` and `USBM`. The table is what is known, for
anyone who wants to add them:

| Entry | Now also holds what was |
| --- | --- |
| `AGCR` Contributed Reports | Contributed Maps (`AGCM`), Miscellaneous Maps (`AGMM`), the Troy L. Péwé environmental geology collection (`PEGC`), the Geologic Investigation Folio (`GGIF`) |
| `AGSP` Special Papers | Special Paper 9 (`AGS9`), the 2012 Industrial Minerals Forum volume |
| `AGDM` Digital Maps | the Map Series (`AGMS`) |
| `NEWS` News | Arizona Geology Magazine (`GMAG`), Fieldnotes Newsletters (`AGFN`) |
| `OUTR` Outreach Publications | Poster Publications (`PPPP`), Down-To-Earth Series (`DTES`), Circulars (`AGSC`) |
| `USBM` U.S. Bureau of Mines | Information Circulars (`BMIC`), Reports of Investigations (`BMRI`) |

The old names appear in the entry's text so people who know them can find the
material, but never as an ID code of their own.

### D9. Fields without a value are not shown

The draft has Series and Status for some groups and `[TBD]` for the rest, and
nothing at all for the three new groups. These cannot be invented. The page shows
a field only where a value exists (the spec's "A detail without a value is not
shown"), so the page can ship with some entries showing fewer fields than
others, and fill in later without a code change to the structure. What is missing
is listed as inputs in `tasks.md`, section 1.

For a merged group, Series and Status come from the series it absorbed, not a
single value. From the draft: `AGCR` absorbs `CR-`, `CM-` (active) and `MM-`
(legacy); `AGDM` absorbs `DM-` and `Map-` (legacy). From the database, `AGCR`
also now holds records labelled `CM-12-B`, `CM-12-C` and `GI-Folio-1` and an
unlabelled run from the Folio group, and `AGSP` holds records labelled "Special
Paper #9" from both groups. Whether a merged group shows one combined value or
none is the user's to say.

### D10. How this is checked

`react-scripts test` and Testing Library are installed, but there are **no test
files** under `src` today. The filter rule is small and pure, so the plan is to
put it in one exported function and unit-test it (D2's cases), which is the one
piece of logic here that can silently go wrong. The About page has no logic, so
it is checked by reading it on dev. The rest is a manual check on dev with the
real API.

### D11. Page layout: jump list, cards, collapsible answers (2026-12-16)

The user found the About page monotonous and hard to read, and asked that any fix be WCAG-aware. Added, with no wording changed: an "On this page" jump list; each collection as a card (name as an h3, a status badge and series tag, the description); and the eight practical answers (reuse, account, script, can't find, slow downloads, permalink, report, source) as collapsible sections. The first sections and the collections stay open, because most visitors come for those.

WCAG decisions: the collapsible headings follow the WAI-ARIA accordion pattern (a real `button` inside the `h2`, `aria-expanded`, `aria-controls`), so heading navigation still works; the jump links open a closed answer and move focus to its heading (2.4.3), and the address bar is updated so the link can be shared; the status is written as text with the color only reinforcing it (1.4.1); badge and text contrast measured at 6.4:1 or better against the 4.5:1 minimum (1.4.3); buttons are at least 44px high (2.5.8); the focus ring is a 3px azurite outline (2.4.7); the heading levels do not skip (1.3.1); the list collapses to one column on a phone and nothing scrolls sideways (1.4.10); on paper every answer is shown. Cards drop the "Description:" label, since the text under a card title is plainly the description.

Not checked: the focus ring was not seen on screen (the embedded browser pane does not give the page focus); a screen reader was not run. Both are on the dev check list.

### D12. The About page is also the help page and FAQ (2026-12-17)

Feedback was that the page serves as About, Help and FAQ, but the only way in is a ribbon item called "About". The user chose two of four options: rename the ribbon item and add a help strip on the main page. Not chosen, and so not built: a footer link, and a subtitle under the page heading.

The ribbon item becomes "About & Help" (the user's pick over "Help & FAQ" and "About / Help / FAQ"; short enough for a phone menu). The route stays `/about/`, so no existing link breaks, and the breadcrumb on the page uses the same name. The strip is one line under the search panel on the main page of both builds: "Need help?" then links to the "can't find something", "slow download" and "permalink" answers and to the whole page. Those three are the questions the page was written to answer for people who are stuck. Each link carries a hash (`/about/#find`, `#download`, `#permalink`), so the answer opens on arrival (D11); the ids are checked by a test so the strip and the page cannot drift apart. The strip is a labelled navigation, plain links, no color dependence, with links 32px high, which passes the WCAG 2.2 AA target-size minimum of 24px but not the 44px used for the accordion buttons. The main page's "Recent Changes" banner was not used for this because it can be dismissed.

**Revised 2026-12-17: the strip became a corner Help link.** After the strip had been built, deployed and adjusted (grey card, spacing), the user preferred something simpler and asked for a help icon in the corner of the filter form. Three versions were mocked up: an icon with the word "Help", an icon alone, and an icon that opens a list of links. The user chose the first. It is one link, "Help", at the top right of the filter panel (`HelpLink.js`, used by `Search.js`), going to the About & Help page; the icon is a decorative inline SVG, so the word is the link's name and nothing depends on recognizing the icon, which was the point of the original feedback. The panel is made `position-relative` for it, the link is 44px high, and on a phone (under 576px) it takes its own right-aligned line above the panel title so it cannot run under it. The grey card, its spacing and the three direct links (`#find`, `#download`, `#permalink`) are gone from the main page; the About page still opens an answer named in the address, and its section list is one click from the Help link. The Recent Changes entries now mention the Help link. The ribbon rename stays. The cost of the simpler prompt: a visitor who wants one specific answer takes one extra click.

The existing requirement that names "the About entry" is modified in the delta to name "About & Help"; its scenarios are otherwise unchanged. The page's own heading is left as it is.

### D13. The Recent Changes box: shorter lead, newest changes listed (2026-12-17)

The user asked that the box say what is new here and that it be shorter. The library site's lead-in paragraph ("The AZGS Library website is the replacement for the AZGS Document Repository. This site is still under development. Please contact ... All AZGS publications can also be accessed from the University of Arizona Campus Repository.") is removed, so the box now opens with "Recent Changes". The mining site's own two-paragraph intro was not named in the request and is left as it was; whether to shorten it is an open question for the user.

What the lead-in carried, and where it still is: the contact address is on the Contact page and under "How do I report a problem" on About & Help; the Campus Repository link is in "What is this site?" on About & Help. The statement that the site is "still under development" is gone from the library box, which is a message change the user chose.

Two entries are added, in the box's existing voice: a shared one for both sites (About is now About & Help; the new layout; the Need help? box), and a library-only one (small collection groups merged, with Contributed Maps and Miscellaneous Maps as the example, empty groups gone from the Collection menu, About & Help lists what each now contains). The mining box does not get the second one because it has no collection-group menu. With the lead-in gone and the new entries added the box was no longer shorter, so the user chose to tighten the wording (option A of three offered; retiring the older entries and a collapsible box were the others). The five search entries became four, with the removed *Full-Text Search* box and the moved *Title* field in one, and every fact kept; the box is now about 11 lines in the preview instead of 17, with five entries on the mining site and six on the library site, before the accessibility entry below.

The user then asked that the accessibility work be listed too. One shared entry was added saying the new About & Help page and Need help? box are designed to work from the keyboard and with screen readers and do not rely on color alone (library 7 entries, mining 6, about 14 lines). It is worded as design intent, not as a WCAG conformance claim, because the keyboard, screen-reader and zoom checks in task 5.7 are not done; revisit the wording once they are.

Sequencing: the library entry names the merged groups, so it is only true on a site whose database has had patches 18 and 19, exactly like the About page text. The box must not reach prod before them.

## Draft problems found, to fix or confirm in the page

- The Special Papers (`AGSP`) entry reuses the Bulletins description ("Bulletins
  have undergone rigorous internal and external peer review…"). **Deferred by the
  user (2026-12-16):** the overlap between the two groups is a real-world matter
  being settled offline and can wait. The page ships the draft's text as it is
  and this is revisited when that is settled.
- The Geologic Investigation Folio (`GGIF`) entry describes one report (the
  McDowell Mountains), not the series, and the Special Paper 9 (`AGS9`) naming
  mismatch ("Special Paper #9" in the draft, "Special Paper 9" in the database).
  Both are now **moot**: patch 19 merges those groups away and the entries go.
  **Decided 2026-12-16:** the `AGSP` and `AGCR` entries stay as they are, with no
  sentence about the Special Paper 9, Péwé and Folio material that patch 19 moves
  in.
- The draft's API hyperlinks (documentation, `?help=json`, `?help=swagger`) point
  at `dev.data.azgs.arizona.edu`, although the visible text shows the production
  host. The page must keep using `REACT_APP_AZLIB_API_URL` and not hard-code a
  host. The draft also spells the mining address correctly now (a typo was fixed
  on 2026-12-16).
- The existing page tells visitors to turn on *Include document text in this
  search*. The draft's version of that answer omits the switch. Keep the page's
  sentence, since the spec says answers reflect what the system does.

## Review comments, as decided

The user's decisions of 2026-12-16 settle the comments that were open:

1. **E. Broadman**, "or at least of the major ones?" (position lost in the
   export): the finished draft no longer carries it; nothing to do.
2. **J. Cook**, on the sentence "so you can confirm it for any individual item
   rather than taking this page's word for it": not in the finished draft; nothing
   to do.
3. **J. Cook**, on the "Can I get at this from a script?" section: **kept.** The
   user wants the public API advertised on the About page, so the comment is set
   aside. The existing spec scenario "Programmatic access" stands.
4. **J. Cook and spelling** ("catalog"): the user is indifferent, provided it is
   consistent. **American spelling throughout** (license, catalog), which also
   matches the University's usage. The finished draft already had its two
   remaining British spellings changed to American on 2026-12-16 (tracked).

## Risks / Trade-offs

- **About text ahead of the database.** Naming the consolidated groups on a site
  whose database still has the old ones would be wrong. Mitigated by the
  sequencing rule below.
- **A hand-written list goes stale.** Accepted (D6).
- **A dropdown option vanishes when a group's last public item is withdrawn.**
  Intended. A visitor with that group selected keeps seeing it (D3).

## Sequencing and rollout

1. All three changes are tested together on dev. Database patch 18 is already
   applied there; **patch 19 is not**, and the About list and the dropdown
   checks assume it, so patch 19 goes onto dev first. The API alias change and
   these two need deploying.
2. The **About change must not reach prod before `azlibrary_database` patches 18
   and 19 do.** The dropdown change is harmless either way.
3. Order on prod: API alias change, then database patches 18 and 19, then this
   client change. No pull request for any of the three until the dev test is done.


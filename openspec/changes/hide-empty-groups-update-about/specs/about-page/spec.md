## ADDED Requirements

### Requirement: The About page SHALL list the collections the site holds

The About page SHALL describe each collection group that has public
collections, giving its name and a description. A group SHALL be
listed only when it has public collections. The group `ADMM`, the mining
collection, MAY be described in the page's explanation of the difference between
the library and mining sites instead of by an entry in the list. An entry MAY
name the earlier series its group absorbed. A retired group SHALL NOT have an
entry of its own. A detail such as the series prefix or the status of a collection SHALL
be shown only for a group where a value has been supplied, and never as a blank
or placeholder. Both builds SHALL show the same list.

#### Scenario: A current group is listed
- **WHEN** a visitor reads the collections list
- **THEN** each group that has public collections appears with its name and a description

#### Scenario: Retired groups have no entry of their own
- **WHEN** a visitor reads the collections list
- **THEN** none of `AGCM`, `AGMM`, `AGMS`, `AGSC`, `GMAG`, `AGFN`, `DTES`, `PPPP`, `BMIC`, `BMRI`, `PEGC`, `GGIF` or `AGS9` appears as an entry of its own, whether by its ID code or by its former name

#### Scenario: A group with no public collections is not listed
- **GIVEN** a group with no public collections
- **WHEN** a visitor reads the collections list
- **THEN** that group has no entry

#### Scenario: A detail without a value is not shown
- **GIVEN** an entry for which no series or status has been supplied
- **WHEN** it is rendered
- **THEN** the page shows no label, blank or placeholder for the missing detail

#### Scenario: Both builds
- **WHEN** either the library build or the mining build renders the page
- **THEN** the same collections list appears

### Requirement: The About page SHALL explain slow downloads and permalinks

The page SHALL tell a visitor what to do when a download is slow or fails, and
SHALL say what a permalink is and why the site's records are also held by the
University of Arizona library.

#### Scenario: Slow or failed download
- **WHEN** a visitor reads the download answer
- **THEN** it says large files can be slow or time out and that retrying later may work
- **AND** it names the Download All Files button as an alternative
- **AND** it names the permalink to the University of Arizona library page as another route

#### Scenario: What a permalink is
- **WHEN** a visitor reads the permalink answer
- **THEN** it says records are held by both the AZGS repository and the University of Arizona library
- **AND** it says a permalink is a URL designed to stay the same over time
- **AND** it says the information should be identical on both

### Requirement: The About page SHALL be easy to scan and usable without a mouse or color vision

The page SHALL give a visitor a way to reach a section directly, SHALL show each collection as its own block, and SHALL keep the longer practical answers collapsed until asked for, without hiding what most visitors come for (what the site is, who runs it, what the collections hold).

#### Scenario: A visitor can jump to a section
- **WHEN** the About page is shown
- **THEN** a labelled "On this page" navigation offers a link to every section, and following a link to a collapsed answer opens it and moves keyboard focus to its heading

#### Scenario: The practical answers are collapsible and say so
- **WHEN** the About page is shown
- **THEN** each collapsible answer is a button inside its heading that reports whether it is open, a control opens or closes them all, and every answer is shown when the page is printed

#### Scenario: Collections are separate blocks
- **WHEN** the About page is shown
- **THEN** each collection appears as its own block under a heading one level below the collections heading, with the status and series shown only where there is a value

#### Scenario: Nothing depends on color alone
- **WHEN** a collection has a status
- **THEN** the status is written out as text, and color only reinforces it


## ADDED Requirements

### Requirement: The Collection dropdown SHALL offer only groups that have public collections

The Collection dropdown SHALL list a collection group only when the API reports
that it has at least one public collection (`collection_count` above zero). A
group whose count is missing, or is not a number, SHALL be listed, so that data
the page cannot interpret never empties the dropdown. The group the visitor
currently has selected SHALL always be listed. Hiding a group from the dropdown
SHALL NOT change what the API accepts: a search that names that group still
runs. The site-specific handling of the Arizona Department of Mines and Mineral
Resources group (`ADMM`) SHALL be unchanged.

#### Scenario: Group with public collections
- **GIVEN** the API reports a group with a `collection_count` of 3
- **WHEN** the dropdown is rendered
- **THEN** that group is an option, labelled with its name

#### Scenario: Group with no public collections
- **GIVEN** the API reports a group with a `collection_count` of 0
- **WHEN** the dropdown is rendered
- **THEN** that group is not an option

#### Scenario: Count arrives as text
- **GIVEN** the API reports a `collection_count` of `"0"` for one group and `"12"` for another
- **WHEN** the dropdown is rendered
- **THEN** the first is not an option and the second is

#### Scenario: Count is missing
- **GIVEN** the API reports a group with no `collection_count`
- **WHEN** the dropdown is rendered
- **THEN** that group is an option

#### Scenario: Selected group is kept
- **GIVEN** the page was opened with `?collection_group=APIX` and `APIX` has a count of 0
- **WHEN** the dropdown is rendered
- **THEN** `APIX` is an option and is the selected one
- **AND** the search is still filtered to that group

#### Scenario: Hiding does not block a search
- **WHEN** a visitor opens a link naming a group that the dropdown hides
- **THEN** the search is sent to the API with that group, as before

#### Scenario: Site-specific group handling is unchanged
- **GIVEN** the library build
- **WHEN** the dropdown is rendered
- **THEN** `ADMM` is not an option, as before this requirement

// Spec: collection-search-form / The Collection dropdown SHALL offer only groups that have public collections
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import SelectCollectionGroup, { hasNoPublicCollections, offeredGroups } from "./SelectCollectionGroup";
import azgsApi from "./AzgsApi";

jest.mock("./AzgsApi", () => ({ __esModule: true, default: { get: jest.fn() } }));

const g = (abbrv, extra = {}) => ({ id: abbrv.charCodeAt(0), name: `Group ${abbrv}`, abbrv, ...extra });
const abbrvs = (groups) => groups.map(x => x.abbrv);

// Scenario: Group with public collections
test("a group with public collections is offered", () => {
    expect(abbrvs(offeredGroups([g("AGCR", { collection_count: 3 })], "", "LIB"))).toEqual(["AGCR"]);
});

// Scenario: Group with no public collections
test("a group with a count of 0 is not offered", () => {
    expect(offeredGroups([g("APIX", { collection_count: 0 })], "", "LIB")).toEqual([]);
});

// Scenario: Count arrives as text
test('a count of "0" hides a group and "12" keeps one (the API sends a bigint as text)', () => {
    const out = offeredGroups([g("APIX", { collection_count: "0" }), g("AGCR", { collection_count: "12" })], "", "LIB");
    expect(abbrvs(out)).toEqual(["AGCR"]);
});

// Scenario: Count is missing
test.each([
    ["undefined", undefined],
    ["null", null],
    ["a blank string", ""],
    ["whitespace", "  "],
    ["text that is not a number", "n/a"],
    ["NaN", NaN],
])("a count that is %s fails open: the group is offered", (_label, count) => {
    const group = g("AGCR", { collection_count: count });
    expect(hasNoPublicCollections(group)).toBe(false);
    expect(abbrvs(offeredGroups([group], "", "LIB"))).toEqual(["AGCR"]);
});

test("a group with no collection_count field at all is offered (count=false)", () => {
    expect(abbrvs(offeredGroups([g("AGCR")], "", "LIB"))).toEqual(["AGCR"]);
});

// Scenario: Selected group is kept
test("the selected group stays offered even when its count is 0", () => {
    const groups = [g("APIX", { collection_count: 0 }), g("AGCR", { collection_count: 3 })];
    expect(abbrvs(offeredGroups(groups, "APIX", "LIB"))).toEqual(["AGCR", "APIX"]);
    expect(abbrvs(offeredGroups(groups, "", "LIB"))).toEqual(["AGCR"]);
});

test("the dropdown shows an empty group as selected when the page was opened with it", async () => {
    azgsApi.get.mockResolvedValue({
        data: { data: [g("APIX", { collection_count: "0" }), g("AGCR", { collection_count: "250" })] },
    });
    render(<SelectCollectionGroup id="collection_group" fieldValue="APIX" onChange={() => { }} />);
    const option = await screen.findByRole("option", { name: "Group APIX" });
    expect(option).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toHaveValue("APIX");
    expect(screen.getByRole("option", { name: "Group AGCR" })).toBeInTheDocument();
});

test("the dropdown does not offer an empty group that is not selected", async () => {
    azgsApi.get.mockResolvedValue({
        data: { data: [g("APIX", { collection_count: "0" }), g("AGCR", { collection_count: "250" })] },
    });
    render(<SelectCollectionGroup id="collection_group" fieldValue="" onChange={() => { }} />);
    await screen.findByRole("option", { name: "Group AGCR" });
    expect(screen.queryByRole("option", { name: "Group APIX" })).not.toBeInTheDocument();
    expect(screen.getByRole("option", { name: "--All Collections--" })).toBeInTheDocument();
});

// Scenario: Hiding does not block a search. Nothing here touches the request:
// the function only chooses which options to draw, and the selected value is
// passed through to the form unchanged (checked above).

// Scenario: Site-specific group handling is unchanged
test("ADMM is not offered on the library build, and is on the mining build", () => {
    const groups = [g("ADMM", { collection_count: 21508 }), g("AGCR", { collection_count: 3 })];
    expect(abbrvs(offeredGroups(groups, "", "LIB"))).toEqual(["AGCR"]);
    expect(abbrvs(offeredGroups(groups, "", undefined))).toEqual(["AGCR"]);
    expect(abbrvs(offeredGroups(groups, "", "ADMM"))).toEqual(["ADMM", "AGCR"]);
});

// The sort is unchanged: by abbreviation. And the caller's list is not reordered.
test("groups are sorted by abbreviation and the input is not mutated", () => {
    const input = [g("USBM", { collection_count: 1 }), g("AGCR", { collection_count: 1 }), g("NEWS", { collection_count: 1 })];
    const before = abbrvs(input);
    expect(abbrvs(offeredGroups(input, "", "LIB"))).toEqual(["AGCR", "NEWS", "USBM"]);
    expect(abbrvs(input)).toEqual(before);
});

test("an empty or missing list of groups gives an empty list", () => {
    expect(offeredGroups([], "", "LIB")).toEqual([]);
    expect(offeredGroups(undefined, "", "LIB")).toEqual([]);
});

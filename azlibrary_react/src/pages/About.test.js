/* eslint-disable testing-library/no-node-access, testing-library/no-container, testing-library/no-unnecessary-act, testing-library/render-result-naming-convention --
   The page reads REACT_APP_SITE when its module loads, so each build is rendered through
   jest.isolateModules with react-dom directly, and the list of entries is read from the
   document structure. Testing Library's render helpers cannot be used inside that isolation. */
// Spec: about-page / The About page SHALL list the collections the site holds
// Spec: about-page / The About page SHALL explain slow downloads and permalinks
import "@testing-library/jest-dom";
import { screen } from "@testing-library/react";

// REACT_APP_SITE is read when About.js loads, so each build needs a fresh copy of
// the module. React, the router and the renderer must then be loaded fresh in
// the same isolation, or the page and the renderer would use two copies of React.
const mounted = [];
afterEach(() => { while (mounted.length) mounted.pop().unmount(); });

function renderAbout(site) {
    let result;
    const previous = process.env.REACT_APP_SITE;
    if (site === undefined) delete process.env.REACT_APP_SITE; else process.env.REACT_APP_SITE = site;
    global.IS_REACT_ACT_ENVIRONMENT = true;
    jest.isolateModules(() => {
        const React = require("react");
        const { createRoot } = require("react-dom/client");
        const { act } = require("react-dom/test-utils");
        const { MemoryRouter } = require("react-router-dom");
        const About = require("./About").default;
        const container = document.body.appendChild(document.createElement("div"));
        const root = createRoot(container);
        act(() => { root.render(React.createElement(MemoryRouter, null, React.createElement(About))); });
        result = {
            container,
            unmount: () => { act(() => root.unmount()); container.remove(); },
        };
    });
    if (previous === undefined) delete process.env.REACT_APP_SITE; else process.env.REACT_APP_SITE = previous;
    mounted.push(result);
    return result;
}

const entryNames = () => {
    const heading = screen.getByRole("heading", { name: "What is contained in the different collections?" });
    const names = [];
    for (let el = heading.nextElementSibling; el && el.tagName !== "H2"; el = el.nextElementSibling) {
        const h3 = el.querySelector("h3");
        if (h3) names.push(h3.textContent);
    }
    return names;
};

// Scenario: A current group is listed
test("each current group is listed with its name and a description", () => {
    renderAbout(undefined);
    const names = entryNames();
    expect(names).toHaveLength(12);
    expect(names).toEqual(expect.arrayContaining([
        "Arizona Geological Survey Open-File Reports",
        "Arizona Geological Survey Contributed Reports",
        "Arizona Geological Survey Digital Maps",
        "Arizona Geological Survey News",
        "Arizona Geological Survey Outreach Publications",
        "U.S. Bureau of Mines",
        "Arizona Geological Survey Special Papers",
    ]));
    expect(screen.getAllByText("Description:")).toHaveLength(12);
});

// Scenario: Retired groups have no entry of their own
test("no retired group appears as an entry of its own", () => {
    renderAbout(undefined);
    const names = entryNames().join(" | ");
    for (const retired of [
        "Contributed Maps", "Miscellaneous Maps", "Map Series", "Poster", "Down-To-Earth", "Circulars",
        "Magazine", "Fieldnotes", "Information Circulars", "Reports of Investigations",
        "Péwé", "Pewe", "Folio", "Special Paper 9", "Special Paper #9",
    ]) {
        expect(names).not.toContain(retired);
    }
    for (const code of ["AGCM", "AGMM", "AGMS", "AGSC", "GMAG", "AGFN", "DTES", "PPPP", "BMIC", "BMRI", "PEGC", "GGIF", "AGS9"]) {
        expect(names).not.toContain(code);
    }
});

// Scenario: A group with no public collections is not listed
test("groups with no public collections are not listed", () => {
    renderAbout(undefined);
    const names = entryNames().join(" | ");
    expect(names).not.toMatch(/Airphoto|Mine Files/i);
});

// Scenario: A detail without a value is not shown
test("a missing series or status shows no label, blank or placeholder", () => {
    const { container } = renderAbout(undefined);
    // Eight entries have a series, none of the four others does.
    expect(screen.getAllByText("Series:")).toHaveLength(8);
    expect(screen.getAllByText("Status:")).toHaveLength(12);
    expect(container.textContent).not.toMatch(/TBD|undefined|null|\[\]/);
    for (const li of container.querySelectorAll("li")) {
        expect(li.textContent.trim()).not.toMatch(/^(Series|Status):\s*$/);
    }
});

// Scenario: Both builds
test("the library build and the mining build show the same collections list", () => {
    const lib = renderAbout(undefined);
    const libNames = entryNames();
    lib.unmount();
    renderAbout("ADMM");
    expect(entryNames()).toEqual(libNames);
});

test("the mining build keeps its own holdings text and title", () => {
    renderAbout("ADMM");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("About AZGS Mining Info");
    expect(screen.getByText(/replaces the AZGS Mining Document Repository/)).toBeInTheDocument();
});

test("the library build is titled without the internal name AZLib", () => {
    renderAbout(undefined);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("About the Arizona Geological Survey Library");
    expect(screen.getByRole("heading", { level: 1 })).not.toHaveTextContent(/AZLib/i);
});

// Requirement: slow downloads and permalinks
test("the page answers the slow-download and permalink questions", () => {
    renderAbout(undefined);
    expect(screen.getByRole("heading", { name: "Why is my download taking so long?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /What is that .*permalink.*\?/ })).toBeInTheDocument();
    expect(screen.getByText(/Download All Files/)).toBeInTheDocument();
    expect(screen.getByText(/hdl\.handle\.net/)).toBeInTheDocument();
});

test("the page keeps the question about document text and the Mining Info pointer", () => {
    renderAbout(undefined);
    expect(screen.getByText(/Include document text in this search/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Mining\s+Info site/ })).toBeInTheDocument();
});

// The public API stays advertised (decision 2026-12-16)
test("the page still tells visitors about the public API", () => {
    renderAbout(undefined);
    expect(screen.getByRole("heading", { name: "Can I get at this from a script?" })).toBeInTheDocument();
    expect(screen.queryByText(/help=html/)).not.toBeInTheDocument();
});

// American spelling, used consistently
test("the page uses American spelling", () => {
    const { container } = renderAbout(undefined);
    expect(container.textContent).not.toMatch(/licence|catalogue/i);
    expect(container.textContent).toMatch(/license/);
    expect(container.textContent).toMatch(/catalog/);
});

// No API host is written into the page text (links use REACT_APP_AZLIB_API_URL)
test("no development host appears in the page", () => {
    const { container } = renderAbout(undefined);
    expect(container.innerHTML).not.toMatch(/dev\.data|dev\.library/);
});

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
            act,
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
        el.querySelectorAll("h3").forEach(h3 => names.push(h3.textContent));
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
    // Each entry is a card with a description paragraph.
    const cards = document.querySelectorAll("#collections ~ ul .card");
    expect(cards).toHaveLength(12);
    cards.forEach(card => expect(card.querySelector(".card-text").textContent.trim().length).toBeGreaterThan(20));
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
    const badges = [...container.querySelectorAll(".card .badge")].map(b => b.textContent.trim());
    expect(badges.filter(t => t.startsWith("Series:"))).toHaveLength(8);
    expect(container.querySelectorAll(".card .badge .sr-only")).toHaveLength(12);
    expect(container.textContent).not.toMatch(/TBD|undefined|null|\[\]/);
    for (const t of badges) expect(t).not.toMatch(/^(Series|Status):\s*$/);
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

// ---- Layout and accessibility (jump list, cards, collapsible answers) ----
const accordionButtons = () => [...document.querySelectorAll("button.about-acc-btn")];

test("the jump list has one link per section and every link has a target", () => {
    renderAbout(undefined);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    const links = [...nav.querySelectorAll("a")];
    expect(links).toHaveLength(12);
    for (const a of links) {
        const id = a.getAttribute("href").slice(1);
        expect(document.getElementById(id)).not.toBeNull();
    }
});

test("every section heading is a real heading and the page has one h1", () => {
    renderAbout(undefined);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(12);
    // Cards sit under the collections h2 as h3, so the outline has no skipped level.
    expect(document.querySelectorAll("#collections ~ ul h3")).toHaveLength(12);
});

test("the practical answers start closed, are buttons inside headings, and report their state", () => {
    renderAbout(undefined);
    const buttons = accordionButtons();
    expect(buttons).toHaveLength(8);
    for (const b of buttons) {
        expect(b.closest("h2")).not.toBeNull();
        expect(b).toHaveAttribute("aria-expanded", "false");
        const panel = document.getElementById(b.getAttribute("aria-controls"));
        expect(panel).not.toBeNull();
        expect(panel).toHaveAttribute("hidden");
    }
    // The introduction and the collections are never collapsed.
    expect(screen.getByText(/AZGS publications can also be found in the/)).toBeVisible();
});

test("a button opens and closes its answer, and Open all answers opens every one", () => {
    const { act } = renderAbout(undefined);
    const [first] = accordionButtons();
    act(() => { first.click(); });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(first.getAttribute("aria-controls"))).not.toHaveAttribute("hidden");
    act(() => { first.click(); });
    expect(first).toHaveAttribute("aria-expanded", "false");
    act(() => { screen.getByRole("button", { name: "Open all answers" }).click(); });
    expect(accordionButtons().every(b => b.getAttribute("aria-expanded") === "true")).toBe(true);
    act(() => { screen.getByRole("button", { name: "Close all answers" }).click(); });
    expect(accordionButtons().every(b => b.getAttribute("aria-expanded") === "false")).toBe(true);
});

test("a jump link to a closed answer opens it and moves focus to its heading", () => {
    const { act } = renderAbout(undefined);
    const link = screen.getByRole("link", { name: "Slow downloads" });
    act(() => { link.click(); });
    const heading = document.getElementById("download");
    expect(heading.querySelector("button")).toHaveAttribute("aria-expanded", "true");
    expect(document.activeElement).toBe(heading);
});

test("status is written out as text, never conveyed by colour alone", () => {
    const { container } = renderAbout(undefined);
    for (const badge of container.querySelectorAll(".card .badge .sr-only")) {
        expect(badge.textContent).toBe("Status: ");
        expect(badge.parentElement.textContent.trim()).toMatch(/^Status:\s+\S+/);
    }
});

test("a hash change on the open page opens that answer and focuses its heading", () => {
    const { act } = renderAbout(undefined);
    expect(document.querySelector("#permalink button")).toHaveAttribute("aria-expanded", "false");
    act(() => {
        window.location.hash = "#permalink";
        window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(document.querySelector("#permalink button")).toHaveAttribute("aria-expanded", "true");
    expect(document.activeElement).toBe(document.getElementById("permalink"));
    window.location.hash = "";
});

test("arriving with a hash already in the address opens that answer", () => {
    window.location.hash = "#find";
    renderAbout(undefined);
    expect(document.querySelector("#find button")).toHaveAttribute("aria-expanded", "true");
    expect(document.querySelector("#account button")).toHaveAttribute("aria-expanded", "false");
    window.location.hash = "";
});

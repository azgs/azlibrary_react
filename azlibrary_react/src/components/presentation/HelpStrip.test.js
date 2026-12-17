// Spec: about-page / The site SHALL make clear that the About page also holds help and the FAQ
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HelpStrip from "./HelpStrip";

test("the help strip links to the three common answers and the whole page", () => {
    render(<MemoryRouter><HelpStrip /></MemoryRouter>);
    const nav = screen.getByRole("navigation", { name: "Help" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Can't find something?" })).toHaveAttribute("href", "/about/#find");
    expect(screen.getByRole("link", { name: "Download taking a long time?" })).toHaveAttribute("href", "/about/#download");
    expect(screen.getByRole("link", { name: "What is a permalink?" })).toHaveAttribute("href", "/about/#permalink");
    expect(screen.getByRole("link", { name: "All About & Help" })).toHaveAttribute("href", "/about/");
});

test("the strip sits in a grey card like the search panel", () => {
    render(<MemoryRouter><HelpStrip /></MemoryRouter>);
    const nav = screen.getByRole("navigation", { name: "Help" });
    expect(nav).toHaveClass("bg-cool-gray");
    expect(nav).toHaveClass("rounded");
    // clear of the Apply / Clear filters buttons above it
    expect(nav).toHaveClass("mt-3");
});

test("every help-strip target is a section id on the About page", () => {
    // Reads the page source rather than rendering it, so the ids cannot drift apart.
    const fs = require("fs");
    const about = fs.readFileSync(require("path").join(__dirname, "../../pages/About.js"), "utf8");
    for (const id of ["find", "download", "permalink"]) {
        expect(about).toContain(`id="${id}"`);
    }
});

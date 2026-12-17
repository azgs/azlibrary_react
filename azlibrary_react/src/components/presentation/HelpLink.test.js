// Spec: about-page / The site SHALL make clear that the About page also holds help and the FAQ
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HelpLink from "./HelpLink";

test("the help link is named Help and goes to the About & Help page", () => {
    render(<MemoryRouter><HelpLink /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Help" })).toHaveAttribute("href", "/about/");
});

test("the icon is decorative, so the word is the link's whole name", () => {
    const { container } = render(<MemoryRouter><HelpLink /></MemoryRouter>);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("a").textContent.trim()).toBe("Help");
});

test("the filter panel carries the help link and is positioned for it", () => {
    // Reads the source: rendering the whole search form needs the API.
    const fs = require("fs");
    const search = fs.readFileSync(require("path").join(__dirname, "../container/Search.js"), "utf8");
    expect(search).toContain("<HelpLink />");
    expect(search).toMatch(/rounded mb-4 p-3 shadow position-relative/);
});

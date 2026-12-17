// Spec: about-page / The site SHALL make clear that the About page also holds help and the FAQ
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "./Layout";

test("the ribbon names the page About & Help and still goes to /about/", () => {
    render(<MemoryRouter><Layout /></MemoryRouter>);
    const link = screen.getByRole("link", { name: "About & Help" });
    expect(link).toHaveAttribute("href", "/about/");
    expect(screen.queryByRole("link", { name: "About" })).not.toBeInTheDocument();
});

// The Recent Changes box on the library site (design D13)
describe("the library Recent Changes box", () => {
    const before = process.env.REACT_APP_SITE;
    beforeEach(() => { process.env.REACT_APP_SITE = "azlibrary"; });
    afterEach(() => { if (before === undefined) delete process.env.REACT_APP_SITE; else process.env.REACT_APP_SITE = before; });

    test("starts with Recent Changes, without the old lead-in paragraph", () => {
        render(<MemoryRouter><Layout /></MemoryRouter>);
        const box = screen.getByRole("alert");
        expect(box.textContent.trim().startsWith("Recent Changes")).toBe(true);
        expect(box.textContent).not.toMatch(/replacement for the AZGS Document Repository/);
        expect(box.textContent).not.toMatch(/still under development/);
    });

    test("mentions About & Help and the merged collection groups", () => {
        render(<MemoryRouter><Layout /></MemoryRouter>);
        const box = screen.getByRole("alert");
        expect(box.textContent).toMatch(/About & Help/);
        expect(box.textContent).toMatch(/Help link in the corner/);
        expect(box.textContent).toMatch(/Small collection groups have been merged/);
    });

    test("lists seven entries (six shared, one library-only), including accessibility", () => {
        render(<MemoryRouter><Layout /></MemoryRouter>);
        const box = screen.getByRole("alert");
        expect(box.querySelectorAll("li")).toHaveLength(7);
        expect(box.textContent).toMatch(/keyboard and with screen readers/);
    });

    test("can still be dismissed", () => {
        render(<MemoryRouter><Layout /></MemoryRouter>);
        expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    });
});

test("the mining Recent Changes box keeps its own intro and has no library-only item", () => {
    const before = process.env.REACT_APP_SITE;
    process.env.REACT_APP_SITE = "ADMM";
    try {
        render(<MemoryRouter><Layout /></MemoryRouter>);
        const box = screen.getByRole("alert");
        expect(box.textContent).toMatch(/AZGS Mining Info website is the replacement/);
        expect(box.textContent).toMatch(/About & Help/);
        expect(box.textContent).not.toMatch(/Small collection groups have been merged/);
        expect(box.textContent).toMatch(/keyboard and with screen readers/);
        expect(box.querySelectorAll("li")).toHaveLength(6);
    } finally {
        if (before === undefined) delete process.env.REACT_APP_SITE; else process.env.REACT_APP_SITE = before;
    }
});

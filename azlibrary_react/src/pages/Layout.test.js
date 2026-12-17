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

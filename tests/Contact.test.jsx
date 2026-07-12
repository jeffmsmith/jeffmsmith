import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Contact from "../src/Contact.jsx";

describe("Contact", () => {
    it("renders the section heading", () => {
        render(<Contact />);
        expect(screen.getByText("Contact")).toBeInTheDocument();
    });

    it("renders LinkedIn link with correct href", () => {
        render(<Contact />);
        const link = screen.getByRole("link", { name: /linkedin/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/jeff-m-smith/",
        );
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("renders GitHub link with correct href", () => {
        render(<Contact />);
        const link = screen.getByRole("link", {
            name: /github\.com/,
        });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute(
            "href",
            "https://github.com/jeffmsmith",
        );
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("renders both contact links", () => {
        render(<Contact />);
        const links = screen.getAllByRole("link");
        expect(links).toHaveLength(2);
    });

    it("does not render PII (email, phone, address)", () => {
        render(<Contact />);
        expect(screen.queryByText(/jeff@jeffmsmith\.com/)).not.toBeInTheDocument();
        expect(screen.queryByText(/206-850-6792/)).not.toBeInTheDocument();
        expect(screen.queryByText(/Portland.*OR/)).not.toBeInTheDocument();
    });
});

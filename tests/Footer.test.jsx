import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "../src/Footer.jsx";

describe("Footer", () => {
    it("renders as a footer element", () => {
        const { container } = render(<Footer />);
        const footer = container.querySelector("footer");
        expect(footer).toBeInTheDocument();
    });

    it("renders LinkedIn link", () => {
        render(<Footer />);
        const link = screen.getByRole("link", { name: /linkedin/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/jeff-m-smith/",
        );
    });

    it("renders GitHub link", () => {
        render(<Footer />);
        const link = screen.getByRole("link", { name: /jeffmsmith/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute(
            "href",
            "https://github.com/jeffmsmith",
        );
    });

    it("renders contact text", () => {
        render(<Footer />);
        expect(
            screen.getByText(/Contact me via/),
        ).toBeInTheDocument();
    });

    it("renders GitHub label", () => {
        render(<Footer />);
        expect(screen.getByText(/GitHub:/)).toBeInTheDocument();
    });

    it("does not contain PII (email, phone, address)", () => {
        const { container } = render(<Footer />);
        const text = container.textContent || "";
        expect(text).not.toContain("jeff@jeffmsmith.com");
        expect(text).not.toContain("206-850-6792");
        expect(text).not.toContain("97217");
    });
});

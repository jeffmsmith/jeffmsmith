import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PrintHeader from "../src/PrintHeader.jsx";

describe("PrintHeader", () => {
    it("renders the name", () => {
        render(<PrintHeader />);
        expect(screen.getByText("JEFF SMITH")).toBeInTheDocument();
    });

    it("renders the job title", () => {
        render(<PrintHeader />);
        expect(
            screen.getByText(/Lead Full Stack Software Engineer/),
        ).toBeInTheDocument();
    });

    it("renders the summary paragraph", () => {
        render(<PrintHeader />);
        expect(
            screen.getByText(/production LLM platforms/),
        ).toBeInTheDocument();
    });

    it("renders the profile image with correct alt text", () => {
        render(<PrintHeader />);
        const img = screen.getByRole("img", { name: /Jeff Smith/i });
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute("alt", "Jeff Smith");
    });

    it("does not render action buttons (print, theme toggle, social links)", () => {
        const { container } = render(<PrintHeader />);
        const buttons = container.querySelectorAll("button");
        expect(buttons).toHaveLength(0);

        const links = container.querySelectorAll("a");
        expect(links).toHaveLength(0);
    });

    it("is a simple header component with no props", () => {
        render(<PrintHeader />);
        expect(screen.getByText("JEFF SMITH")).toBeInTheDocument();
    });
});

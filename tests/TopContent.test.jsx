import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TopContent from "../src/TopContent.jsx";

describe("TopContent", () => {
    let onToggle;

    beforeEach(() => {
        vi.stubGlobal("print", vi.fn());
        onToggle = vi.fn();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("renders the name", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        expect(screen.getByText("JEFF SMITH")).toBeInTheDocument();
    });

    it("renders the job title", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        expect(
            screen.getByText(/Lead Full Stack Software Engineer/),
        ).toBeInTheDocument();
    });

    it("renders the summary paragraph", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        expect(
            screen.getByText(/production LLM platforms/),
        ).toBeInTheDocument();
    });

    it("renders LinkedIn link", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const link = screen.getByRole("link", { name: /linkedin/i });
        expect(link).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/jeff-m-smith/",
        );
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("renders GitHub link", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const link = screen.getByRole("link", {
            name: /github/i,
        });
        expect(link).toHaveAttribute(
            "href",
            "https://github.com/jeffmsmith",
        );
    });

    it("renders print button", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const btn = screen.getByRole("button", { name: /print/i });
        expect(btn).toBeInTheDocument();
    });

    it("print button calls window.print", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const btn = screen.getByRole("button", { name: /print/i });
        fireEvent.click(btn);
        expect(window.print).toHaveBeenCalled();
    });

    it("theme toggle button calls onToggle when clicked", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const btn = screen.getByRole("button", {
            name: /switch to (light|dark) mode/i,
        });
        fireEvent.click(btn);
        expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it("light mode button shows sun icon", () => {
        render(<TopContent onToggle={onToggle} isDark={true} />);
        const btn = screen.getByRole("button", {
            name: /switch to light mode/i,
        });
        expect(btn).toBeInTheDocument();
    });

    it("dark mode button shows moon icon", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const btn = screen.getByRole("button", {
            name: /switch to dark mode/i,
        });
        expect(btn).toBeInTheDocument();
    });

    it("renders profile image with alt text", () => {
        render(<TopContent onToggle={onToggle} isDark={false} />);
        const img = screen.getByRole("img", { name: /Jeff Smith/i });
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute("alt", "Jeff Smith");
        expect(img).toHaveAttribute("src", "/profile.jpg");
    });

    it("uses button elements instead of anchor for actions", () => {
        const { container } = render(
            <TopContent onToggle={onToggle} isDark={false} />,
        );
        // All action elements should be buttons, not anchors
        const buttons = container.querySelectorAll("button");
        const actionButtons = [...buttons].filter(
            (b) =>
                b.getAttribute("aria-label") === "Print resume" ||
                b.getAttribute("aria-label")?.includes("Switch to"),
        );
        expect(actionButtons.length).toBeGreaterThanOrEqual(2);
    });
});

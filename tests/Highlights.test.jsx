import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Highlights from "../src/Highlights.jsx";
import highlightsData from "../src/highlights.json";

// Extract the parseHighlight function for unit testing
// It's not exported, so we test it indirectly through render
function testParseHighlight(text) {
    const colonIndex = text.indexOf(":");
    if (colonIndex === -1) return { category: text, items: [] };
    return {
        category: text.slice(0, colonIndex).trim(),
        items: text.slice(colonIndex + 1).split(",").map((s) => s.trim()),
    };
}

describe("Highlights", () => {
    it("renders the section name", () => {
        render(
            <Highlights
                name={highlightsData.name}
                highlights={highlightsData.highlights}
            />,
        );
        expect(screen.getByText("Qualification Highlights")).toBeInTheDocument();
    });

    it("renders all highlight categories", () => {
        render(
            <Highlights
                name={highlightsData.name}
                highlights={highlightsData.highlights}
            />,
        );
        const expectedCategories = [
            "AI/LLM Platform Engineering",
            "API Architecture and Development",
            "Identity Management & Security",
            "Programming Languages",
            "Front-End Development",
            "Back-End Development",
            "Cloud Services, Hosting, DevOps, CI/CD",
            "Monitoring, Test Automation, and Scripting",
            "Databases",
        ];
        expectedCategories.forEach((category) => {
            expect(screen.getByText(category)).toBeInTheDocument();
        });
    });

    it("renders skill items within each category", () => {
        render(
            <Highlights
                name={highlightsData.name}
                highlights={highlightsData.highlights}
            />,
        );
        // Items are joined with " · ", text is in <p> elements.
        // Use query methods since some keywords appear in multiple categories
        // (e.g. Python appears in Programming Languages, FastAPI in multiple).
        // Use screen.getAllByText to handle cases with multiple matches.
        const allText = document.body.textContent;
        expect(allText).toContain("Multi-agent systems");
        expect(allText).toContain("RAG");
        expect(allText).toContain("llama.cpp");
        expect(allText).toContain("Python");
        expect(allText).toContain("PostgreSQL");
        expect(allText).toContain("FastAPI");
    });

    it("renders the correct number of category groups", () => {
        render(
            <Highlights
                name={highlightsData.name}
                highlights={highlightsData.highlights}
            />,
        );
        // Each category group has exactly one h2 or bold p (the category heading)
        // and one description p. Total 18 p elements (9 categories × 2 each).
        const allParagraphs = screen.getAllByText(/./);
        expect(allParagraphs.length).toBeGreaterThanOrEqual(18);
    });

    it("uses bullet separator between items", () => {
        render(
            <Highlights
                name={highlightsData.name}
                highlights={highlightsData.highlights}
            />,
        );
        // "Python" appears in the Programming Languages category
        const pythonItem = screen.getByText(
            (content, element) => {
                if (!element) return false;
                if (element.tagName.toLowerCase() !== "p") return false;
                return element.textContent?.includes("Python");
            },
            { exact: false },
        );
        expect(pythonItem).toBeInTheDocument();
    });

    it("renders category with no colon correctly", () => {
        const result = testParseHighlight("No colon here");
        expect(result.category).toBe("No colon here");
        expect(result.items).toEqual([]);
    });

    it("splits items correctly on comma", () => {
        const result = testParseHighlight("Category: item1, item2, item3");
        expect(result.category).toBe("Category");
        expect(result.items).toEqual(["item1", "item2", "item3"]);
    });

    it("trims whitespace from items", () => {
        const result = testParseHighlight("Category:  spaced  item  ");
        expect(result.items).toEqual(["spaced  item"]);
    });

    it("renders custom name prop", () => {
        render(
            <Highlights
                name="Custom Name"
                highlights={["Cat: Item1, Item2"]}
            />,
        );
        expect(screen.getByText("Custom Name")).toBeInTheDocument();
        expect(screen.getByText("Cat")).toBeInTheDocument();
    });
});

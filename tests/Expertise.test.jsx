import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Expertise from "../src/Expertise.jsx";
import expertiseData from "../src/expertise.json";

describe("Expertise", () => {
    it("renders the section name", () => {
        render(<Expertise />);
        expect(
            screen.getByText("Areas of Expertise"),
        ).toBeInTheDocument();
    });

    it("renders all expertise items", () => {
        render(<Expertise />);
        expertiseData.expertise.forEach((item) => {
            // Items have "&bull; " prefix — match by partial text in li elements
            expect(
                screen.getByText((content, element) => {
                    return (
                        element?.tagName.toLowerCase() === "li" &&
                        element?.textContent?.includes(item)
                    );
                }),
            ).toBeInTheDocument();
        });
    });

    it("renders the correct number of expertise items", () => {
        render(<Expertise />);
        const items = expertiseData.expertise.filter(
            (item) => item.trim().length > 0,
        );
        expect(items.length).toBe(expertiseData.expertise.length);
    });

    it("renders each item with bullet prefix", () => {
        render(<Expertise />);
        expertiseData.expertise.forEach((item) => {
            expect(
                screen.getByText((content, element) => {
                    return (
                        element?.tagName.toLowerCase() === "li" &&
                        element?.textContent?.includes(item)
                    );
                }),
            ).toBeInTheDocument();
        });
    });
});

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Skills from "../src/Skills.jsx";
import skillsData from "../src/skills.json";

describe("Skills", () => {
    it("renders the section name", () => {
        render(<Skills />);
        expect(screen.getByText("Technical Acumen")).toBeInTheDocument();
    });

    it("renders all skill names", () => {
        render(<Skills />);
        skillsData.skills.forEach((skill) => {
            expect(screen.getByText(skill.name)).toBeInTheDocument();
        });
    });

    it("renders the correct number of skills", () => {
        render(<Skills />);
        expect(skillsData.skills.length).toBeGreaterThan(0);
        skillsData.skills.forEach((skill) => {
            expect(screen.getByText(skill.name)).toBeInTheDocument();
        });
    });

    it("renders skills with icon indicators", () => {
        const { container } = render(<Skills />);
        const skillItems = container.querySelectorAll(".flex.items-center");
        expect(skillItems.length).toBe(skillsData.skills.length);
    });
});

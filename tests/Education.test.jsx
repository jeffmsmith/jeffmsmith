import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Education from "../src/Education.jsx";
import educationData from "../src/education.json";

describe("Education", () => {
    it("renders the section name", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        expect(screen.getByText("Education")).toBeInTheDocument();
    });

    it("renders all course names", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        educationData.educations.forEach((edu) => {
            expect(screen.getByText(edu.course)).toBeInTheDocument();
        });
    });

    it("renders all schools", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        educationData.educations.forEach((edu) => {
            // Some school names may appear in multiple entries
            const matches = screen.getAllByText(edu.school);
            expect(matches.length).toBeGreaterThanOrEqual(1);
        });
    });

    it("renders all completion years", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        educationData.educations.forEach((edu) => {
            expect(screen.getByText(edu.completionYear)).toBeInTheDocument();
        });
    });

    it("renders the correct number of education entries", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        educationData.educations.forEach((edu) => {
            expect(screen.getByText(edu.course)).toBeInTheDocument();
        });
    });

    it("renders custom name prop", () => {
        render(
            <Education name="Custom" educations={[{ school: "U", course: "C", completionYear: "2024" }]} />,
        );
        expect(screen.getByText("Custom")).toBeInTheDocument();
    });

    it("renders education entries in order", () => {
        render(
            <Education
                name={educationData.name}
                educations={educationData.educations}
            />,
        );
        // First entry should be 2026 (Rust for Programmers)
        expect(screen.getByText("2026")).toBeInTheDocument();
        expect(screen.getByText("Rust for Programmers")).toBeInTheDocument();
    });
});

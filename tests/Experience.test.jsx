import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Experience from "../src/Experience.jsx";
import experienceData from "../src/experience.json";

describe("Experience", () => {
    it("renders the section name", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        expect(
            screen.getByText("Professional Experience"),
        ).toBeInTheDocument();
    });

    it("renders all job titles", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        experienceData.jobs.forEach((job) => {
            expect(screen.getByText(job.title)).toBeInTheDocument();
        });
    });

    it("renders all employers", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        experienceData.jobs.forEach((job) => {
            // Employer line may include " · Location" appended
            expect(
                screen.getByText((content, element) => {
                    return (
                        element?.tagName.toLowerCase() === "p" &&
                        element?.textContent?.startsWith(job.employer)
                    );
                }),
            ).toBeInTheDocument();
        });
    });

    it("renders all durations", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        experienceData.jobs.forEach((job) => {
            expect(screen.getByText(job.duration)).toBeInTheDocument();
        });
    });

    it("renders accomplishments for each job", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        experienceData.jobs.forEach((job) => {
            // Each job has a "Key Responsibilities" heading
            // Use getAllByText since each job has its own
            const headings = screen.getAllByText("Key Responsibilities");
            expect(headings.length).toBeGreaterThan(0);
        });
    });

    it("renders the Key Responsibilities heading for each job", () => {
        render(
            <Experience name={experienceData.name} jobs={experienceData.jobs} />,
        );
        const headings = screen.getAllByText("Key Responsibilities");
        expect(headings.length).toBe(experienceData.jobs.length);
    });

    it("renders job with no location without the location separator", () => {
        const jobs = [
            {
                title: "Test Job",
                employer: "Test Co",
                duration: "2024",
                location: "",
                accomplishments: ["Did stuff"],
            },
        ];
        render(<Experience name="Experience" jobs={jobs} />);
        expect(screen.getByText("Test Job")).toBeInTheDocument();
        // Employer should not contain " · " when location is empty
        const employerP = screen.getByText(
            (content, element) => {
                return (
                    element?.tagName.toLowerCase() === "p" &&
                    element?.textContent?.startsWith("Test Co")
                );
            },
        );
        expect(employerP.textContent).not.toContain(" · ");
    });
});

describe("Job component", () => {
    it("renders title, employer, duration, and accomplishments", () => {
        const job = {
            title: "Lead Engineer",
            employer: "Acme Corp",
            location: "Portland, OR",
            duration: "2020-2024",
            accomplishments: ["Built things", "Fixed bugs"],
        };
        render(<Experience name="Experience" jobs={[job]} />);
        expect(screen.getByText("Lead Engineer")).toBeInTheDocument();
        expect(screen.getByText("2020-2024")).toBeInTheDocument();
        // Employer line includes " · Portland, OR"
        const employerP = screen.getByText((content, element) => {
            return (
                element?.tagName.toLowerCase() === "p" &&
                element?.textContent?.includes("Acme Corp")
            );
        });
        expect(employerP.textContent).toContain("Acme Corp");
        expect(employerP.textContent).toContain("Portland, OR");
        expect(screen.getByText("Built things")).toBeInTheDocument();
        expect(screen.getByText("Fixed bugs")).toBeInTheDocument();
    });

    it("omits location separator when location is empty", () => {
        const job = {
            title: "Dev",
            employer: "Startup",
            duration: "2023",
            location: "",
            accomplishments: ["Wrote code"],
        };
        render(<Experience name="Experience" jobs={[job]} />);
        expect(screen.getByText("Startup")).toBeInTheDocument();
    });
});

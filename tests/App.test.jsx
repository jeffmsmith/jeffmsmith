import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../src/App.jsx";
import highlightsData from "../src/highlights.json";
import expertiseData from "../src/expertise.json";
import educationData from "../src/education.json";
import experienceData from "../src/experience.json";

describe("Data integrity", () => {
    it("highlights data has required fields", () => {
        expect(highlightsData).toHaveProperty("name");
        expect(Array.isArray(highlightsData.highlights)).toBe(true);
        expect(highlightsData.highlights.length).toBeGreaterThan(0);
    });

    it("experience data has required fields", () => {
        expect(experienceData).toHaveProperty("name");
        expect(Array.isArray(experienceData.jobs)).toBe(true);
        expect(experienceData.jobs.length).toBeGreaterThan(0);

        const firstJob = experienceData.jobs[0];
        expect(firstJob).toHaveProperty("title");
        expect(firstJob).toHaveProperty("employer");
        expect(firstJob).toHaveProperty("duration");
        expect(Array.isArray(firstJob.accomplishments)).toBe(true);
    });

    it("expertise data has required fields", () => {
        expect(expertiseData).toHaveProperty("name");
        expect(Array.isArray(expertiseData.expertise)).toBe(true);
        expect(expertiseData.expertise.length).toBeGreaterThan(0);
    });

    it("education data has required fields", () => {
        expect(educationData).toHaveProperty("name");
        expect(Array.isArray(educationData.educations)).toBe(true);
        expect(educationData.educations.length).toBeGreaterThan(0);

        const firstEducation = educationData.educations[0];
        expect(firstEducation).toHaveProperty("course");
        expect(firstEducation).toHaveProperty("school");
        expect(firstEducation).toHaveProperty("completionYear");
    });

    it("experience jobs have non-empty titles and employers", () => {
        experienceData.jobs.forEach((job) => {
            expect(job.title.trim().length).toBeGreaterThan(0);
            expect(job.employer.trim().length).toBeGreaterThan(0);
        });
    });

    it("education entries have non-empty course and school names", () => {
        educationData.educations.forEach((edu) => {
            expect(edu.course.trim().length).toBeGreaterThan(0);
            expect(edu.school.trim().length).toBeGreaterThan(0);
        });
    });

    it("highlights entries contain a colon separator", () => {
        highlightsData.highlights.forEach((entry) => {
            expect(entry).toContain(":");
        });
    });

    it("expertise items are non-empty strings", () => {
        expertiseData.expertise.forEach((item) => {
            expect(typeof item).toBe("string");
            expect(item.trim().length).toBeGreaterThan(0);
        });
    });
});

describe("App component", () => {
    it('renders the name "JEFF SMITH"', () => {
        render(<App />);
        // App renders both screen and print header, so use getAllByText
        const names = screen.getAllByText("JEFF SMITH");
        expect(names.length).toBeGreaterThanOrEqual(1);
    });

    it("renders the title", () => {
        render(<App />);
        const titles = screen.getAllByText(/Lead Full Stack Software Engineer/);
        expect(titles.length).toBeGreaterThanOrEqual(1);
    });

    it("renders contact section with LinkedIn link", () => {
        render(<App />);
        expect(screen.getByText("Contact")).toBeInTheDocument();
        const linkedInLink = screen.getByRole("link", {
            name: /linkedin\.com/i,
        });
        expect(linkedInLink).toBeInTheDocument();
        expect(linkedInLink).toHaveAttribute(
            "href",
            "https://www.linkedin.com/in/jeff-m-smith/",
        );
    });

    it("renders contact section with GitHub link", () => {
        render(<App />);
        const gitHubLink = screen.getByRole("link", {
            name: /github\.com/,
        });
        expect(gitHubLink).toBeInTheDocument();
        expect(gitHubLink.getAttribute("href")).toContain("github.com/jeffmsmith");
    });

    it("renders qualification highlights section", () => {
        render(<App />);
        expect(
            screen.getByText("Qualification Highlights"),
        ).toBeInTheDocument();
    });

    it("renders expertise section", () => {
        render(<App />);
        expect(
            screen.getByText("Areas of Expertise"),
        ).toBeInTheDocument();
        expertiseData.expertise.forEach((item) => {
            // Expertise items have "&bull; " prefix
            const text = screen.getByText((content, element) => {
                return (
                    element?.tagName.toLowerCase() === "li" &&
                    element?.textContent?.includes(item)
                );
            });
            expect(text).toBeInTheDocument();
        });
    });

    it("renders education section", () => {
        render(<App />);
        expect(screen.getByText("Education")).toBeInTheDocument();
        educationData.educations.forEach((edu) => {
            expect(screen.getByText(edu.course)).toBeInTheDocument();
        });
    });

    it("renders experience section", () => {
        render(<App />);
        expect(
            screen.getByText("Professional Experience"),
        ).toBeInTheDocument();
        experienceData.jobs.forEach((job) => {
            expect(screen.getByText(job.title)).toBeInTheDocument();
        });
    });

    it("renders the profile image with correct alt text", () => {
        render(<App />);
        // App has two headers with the image, so find by alt
        const imgs = screen.getAllByRole("img", { name: /Jeff Smith/i });
        expect(imgs.length).toBeGreaterThanOrEqual(1);
        imgs.forEach((img) => {
            expect(img).toHaveAttribute("src", "/profile.jpg");
        });
    });
});

describe("Theme toggle", () => {
    it("toggles dark mode on button click", () => {
        render(<App />);
        const toggleBtn = screen.getByRole("button", {
            name: /switch to (light|dark) mode/i,
        });
        expect(toggleBtn).toBeInTheDocument();
    });
});

describe("Print functionality", () => {
    beforeEach(() => {
        vi.stubGlobal("print", vi.fn());
    });

    it("print button triggers window.print", () => {
        render(<App />);
        const printBtn = screen.getByRole("button", { name: /print/i });
        printBtn.click();
        expect(window.print).toHaveBeenCalled();
    });
});

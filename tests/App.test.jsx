import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App.jsx';
import highlightsData from '../src/highlights.json';
import expertiseData from '../src/expertise.json';
import educationData from '../src/education.json';
import experienceData from '../src/experience.json';

describe('Data integrity', () => {
    it('highlights data has required fields', () => {
        expect(highlightsData).toHaveProperty('name');
        expect(Array.isArray(highlightsData.highlights)).toBe(true);
        expect(highlightsData.highlights.length).toBeGreaterThan(0);
    });

    it('experience data has required fields', () => {
        expect(experienceData).toHaveProperty('name');
        expect(Array.isArray(experienceData.jobs)).toBe(true);
        expect(experienceData.jobs.length).toBeGreaterThan(0);

        const firstJob = experienceData.jobs[0];
        expect(firstJob).toHaveProperty('title');
        expect(firstJob).toHaveProperty('employer');
        expect(firstJob).toHaveProperty('duration');
        expect(Array.isArray(firstJob.accomplishments)).toBe(true);
    });

    it('expertise data has required fields', () => {
        expect(expertiseData).toHaveProperty('name');
        expect(Array.isArray(expertiseData.expertise)).toBe(true);
        expect(expertiseData.expertise.length).toBeGreaterThan(0);
    });

    it('education data has required fields', () => {
        expect(educationData).toHaveProperty('name');
        expect(Array.isArray(educationData.educations)).toBe(true);
        expect(educationData.educations.length).toBeGreaterThan(0);

        const firstEducation = educationData.educations[0];
        expect(firstEducation).toHaveProperty('course');
        expect(firstEducation).toHaveProperty('school');
        expect(firstEducation).toHaveProperty('completionYear');
    });
});

describe('App component', () => {
    it('renders the name', () => {
        render(<App />);
        expect(screen.getByText('Jeff M. Smith')).toBeInTheDocument();
    });

    it('renders the title', () => {
        render(<App />);
        expect(screen.getByText(/Lead Full Stack Software Engineer/)).toBeInTheDocument();
    });
});

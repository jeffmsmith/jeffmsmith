import React from "react";
import Highlights from "./Highlights.jsx";
import highlightsData from "./highlights.json";
import Experience from "./Experience.jsx";
import experienceData from "./experience.json";
import Education from "./Education.jsx";
import educationData from "./education.json";
import Expertise from "./Expertise.jsx";
import Contact from "./Contact.jsx";
import Skills from "./Skills.jsx";

export default function MainContent() {
	return (
		<>
			<div className="flex flex-col sm:flex-row sm:mt-10">
				<div className="flex flex-col sm:w-1/3">
					<div className="py-3 sm:order-none order-4">
						<Contact></Contact>
					</div>
					<div className="py-3 sm:order-none order-3">
						<Expertise></Expertise>
					</div>
					<div className="py-3 sm:order-none order-2">
						<Skills></Skills>
					</div>
					<div className="py-3 sm:order-none order-1">
						<Education name={educationData.name} educations={educationData.educations}></Education>
					</div>
				</div>
				<div className="flex flex-col sm:w-2/3 order-first sm:order-none sm:-mt-10">
					<div className="py-3">
						<Highlights name={highlightsData.name} highlights={highlightsData.highlights}></Highlights>
					</div>
					<div className="py-3">
						<Experience name={experienceData.name} jobs={experienceData.jobs}></Experience>
					</div>
				</div>
			</div>
		</>
	);
}
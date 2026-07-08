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
    <div className="bg-card border border-card rounded-2xl shadow-sm overflow-hidden print:border-0 print:rounded-none print:shadow-none print:bg-white print:overflow-visible">
      <div className="flex flex-col lg:flex-row">
        {/* Left sidebar */}
        <aside className="lg:w-1/3 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-card bg-bg lg:bg-transparent">
          <div className="space-y-6">
            <Contact />
            <Expertise />
            <Skills />
            <Education
              name={educationData.name}
              educations={educationData.educations}
            />
          </div>
        </aside>

        {/* Main content */}
        <main className="lg:w-2/3 p-6 sm:p-8">
          <div className="space-y-8">
            <Highlights
              name={highlightsData.name}
              highlights={highlightsData.highlights}
            />
            <Experience name={experienceData.name} jobs={experienceData.jobs} />
          </div>
        </main>
      </div>
    </div>
  );
}

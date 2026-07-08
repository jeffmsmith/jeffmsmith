import skillsData from "./skills.json";
import Skill from "./Skill.jsx";

export default function Skills() {
  return (
    <>
      <h2 className="text-lg font-poppins font-bold text-accent mb-2">
        {skillsData.name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-3"></div>

      <div className="space-y-2">
        {skillsData.skills.map((skill, key) => (
          <Skill key={key} skill={skill} />
        ))}
      </div>
    </>
  );
}

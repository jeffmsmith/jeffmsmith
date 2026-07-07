import skillsData from './skills.json';
import Skill from "./Skill.jsx";

export default function Skills() {
	return (
		<>
			<h2 className="text-lg font-poppins font-bold text-top-color">{ skillsData.name }</h2>
			<div className="border-2 w-20 border-top-color my-3"></div>

			<div>
				{
					skillsData.skills.map((skill, key) => {
						return <Skill key={key} skill={skill} />
					})
				}
			</div>
		</>
	)
}
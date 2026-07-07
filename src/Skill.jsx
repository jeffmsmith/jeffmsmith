export default function Skill({ skill }) {
	return (
		<>
			<div className="flex items-center my-1">
				<a className="w-6 text-gray-700 hover:text-orange-600">
					<svg className="h-4" viewBox={skill.svg.viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
						{
							skill.svg.paths.map((path, key) => {
								return (<path fill="currentColor" d={path.d} key={key}
											stroke={ path.stroke !== undefined ? path.stroke : null }
											strokeWidth={ path.strokeWidth !== undefined ? path.strokeWidth : null }
											strokeLinecap={ path.strokeLinecap !== undefined ? path.strokeLinecap : null }>
								</path>)
							})
						}
					</svg>
				</a>
				<div className="ml-2">{skill.name}</div>
			</div>
		</>
	);
}
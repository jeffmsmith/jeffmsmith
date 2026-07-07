import expertiseData from "./expertise.json";

export default function Expertise() {
	return (<>
		<h2 className="text-lg font-poppins font-bold text-top-color">{expertiseData.name}</h2>
		<div className="border-2 w-20 border-top-color my-3"></div>

		<div>
			<ul className="text-sm list-disc pl-4 space-y-1">
				{
					expertiseData.expertise.map((name, key) => {
						return (<li key={key}>{name}</li>)
					})
				}
			</ul>
		</div>
	</>)
}
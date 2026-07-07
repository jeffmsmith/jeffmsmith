import MainContent from "./MainContent.jsx";
import TopContent from "./TopContent.jsx";

export default function App() {
	return (
		<div className="bg-gray-100 p-4">
			<div className="border-1 shadow-lg shadow-gray-700 rounded-lg">
				<TopContent></TopContent>
				<div className="p-5">
					<MainContent></MainContent>
				</div>
			</div>
		</div>);
}

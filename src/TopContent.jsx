export default function TopContent() {
	return (
		<>
			<div className="flex rounded-t-lg bg-top-color sm:px-2 w-full">
				<div className="h-40 w-40 item-center justify-center overflow-hidden sm:rounded-full sm:relative sm:p-0 top-10 left-5 p-3">
					<img src="/profile.jpg" />
				</div>

				<div className="w-2/3 sm:text-center pl-5 mt-10 text-start">
					<p className="font-poppins font-bold text-heading sm:text-4xl text-2xl">
						Jeff M. Smith
					</p>
					<p className="text-heading">Lead Software Engineer</p>
				</div>
			</div>
		</>
	);
}
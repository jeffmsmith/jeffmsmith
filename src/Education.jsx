export default function Education( { name, educations }) {
    return (
        <>
            <h2 className="text-lg font-poppins font-bold text-top-color">{ name }</h2>
            <div className="border-2 w-20 border-top-color my-3"></div>

            <div className="flex flex-col space-y-1">
                {
                    educations.map((education, key) => {
                        return <div className="flex flex-col" key={ key }>
                            <p className="font-semibold text-xs text-gray-700">{ education.completionYear }</p>
                            <p className="text-sm font-medium">
                                <span className="text-green-700">{ education.course }</span>
                            </p>
                            <p className="text-sm font-medium">
                                {education.school}
                            </p>
                        </div>;
                    })
                }
            </div>
        </>
    );
}
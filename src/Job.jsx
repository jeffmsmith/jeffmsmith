export default function Job({ job }) {
    return (
        <>
            <div className="flex flex-col mb-2">
                <p className="text-lg font-bold text-gray-700;">{job.title}</p>
                <p className="font-semibold text-sm text-gray-700">{job.employer}; {job.location}; {job.duration}</p>
                <p className="font-semibold text-sm text-gray-700 mt-2 mb-1">Key
                    Responsibilities</p>
                <ul className="text-sm list-disc pl-4 space-y-1">
                    {
                        job.accomplishments.map((accomplishment, key) => {
                            return <li key={key}>{accomplishment}</li>;
                        })
                    }
                </ul>
            </div>
            <br />
        </>
    );
}
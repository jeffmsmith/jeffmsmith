import Job from './Job.jsx';

export default function Experience ({ name, jobs }) {
    return (
        <>
            <h2 className="text-lg font-poppins font-bold text-top-color">{ name }</h2>
            <div className="border-2 w-20 border-top-color my-3"></div>
            <div className="flex flex-col">
            {
                jobs.map((job, key) => {
                    return <Job key={key} job={job}/>;
                })
            }
            </div>
        </>
    );
}
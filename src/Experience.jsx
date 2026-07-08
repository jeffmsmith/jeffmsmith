import Job from "./Job.jsx";

export default function Experience({ name, jobs }) {
  return (
    <section>
      <h2 className="text-xl font-poppins font-bold text-accent mb-2">
        {name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-6"></div>
      <div className="space-y-8">
        {jobs.map((job, key) => (
          <Job key={key} job={job} />
        ))}
      </div>
    </section>
  );
}

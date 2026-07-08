export default function Job({ job }) {
  return (
    <div className="experience-item">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
        <p className="text-lg font-bold text-body">{job.title}</p>
        <p className="text-sm font-semibold text-body-muted">{job.duration}</p>
      </div>
      <p className="text-sm font-medium text-body-muted mb-1">
        {job.employer}
        {job.location ? ` \u00b7 ${job.location}` : ""}
      </p>
      <p className="text-sm font-semibold text-accent mb-2">
        Key Responsibilities
      </p>
      <ul className="text-sm text-body-muted space-y-1.5 list-disc list-inside">
        {job.accomplishments.map((accomplishment, key) => (
          <li key={key}>{accomplishment}</li>
        ))}
      </ul>
    </div>
  );
}

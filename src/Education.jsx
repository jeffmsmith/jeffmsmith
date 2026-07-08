export default function Education({ name, educations }) {
  return (
    <>
      <h2 className="text-lg font-poppins font-bold text-accent mb-2">
        {name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-3"></div>

      <div className="space-y-3">
        {educations.map((education, key) => (
          <div key={key}>
            <p className="text-xs font-semibold text-body-muted">
              {education.completionYear}
            </p>
            <p className="text-sm font-medium">
              <span className="text-accent">{education.course}</span>
            </p>
            <p className="text-sm text-body-muted">{education.school}</p>
          </div>
        ))}
      </div>
    </>
  );
}

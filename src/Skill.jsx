export default function Skill({ skill }) {
  const showSvg = skill.svg && skill.svg.paths;
  const fallbackColor = "var(--text-muted)";

  return (
    <div className="flex items-center gap-3 text-body py-0.5">
      <div className="w-6 flex-shrink-0">
        {showSvg ? (
          <a className="text-muted transition-colors hover:text-accent">
            <svg
              className="h-5 w-5"
              viewBox={skill.svg.viewBox}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {skill.svg.paths.map((path, key) => (
                <path
                  key={key}
                  fill="currentColor"
                  d={path.d}
                  stroke={path.stroke !== undefined ? path.stroke : null}
                  strokeWidth={
                    path.strokeWidth !== undefined ? path.strokeWidth : null
                  }
                  strokeLinecap={
                    path.strokeLinecap !== undefined ? path.strokeLinecap : null
                  }
                />
              ))}
            </svg>
          </a>
        ) : (
          <span className="text-lg" style={{ color: fallbackColor }}>
            {skill.icon || "•"}
          </span>
        )}
      </div>
      <div className="text-sm">{skill.name}</div>
    </div>
  );
}

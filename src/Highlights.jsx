import { useMemo } from "react";

function parseHighlight(text) {
  const colonIndex = text.indexOf(":");
  if (colonIndex === -1) return { category: text, items: [] };
  return {
    category: text.slice(0, colonIndex).trim(),
    items: text
      .slice(colonIndex + 1)
      .split(",")
      .map((s) => s.trim()),
  };
}

export default function Highlights({ name, highlights }) {
  const parsed = useMemo(
    () => highlights.map((h) => parseHighlight(h)),
    [highlights],
  );

  return (
    <section>
      <h2 className="text-xl font-poppins font-bold text-accent mb-2">
        {name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-4"></div>
      <div className="space-y-3">
        {parsed.map(({ category, items }, key) => (
          <div key={key}>
            <p className="font-semibold text-body text-sm">{category}</p>
            <p className="text-sm text-body-muted leading-relaxed">
              {items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

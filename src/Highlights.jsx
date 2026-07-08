export default function Highlights({ name, highlights }) {
  return (
    <section>
      <h2 className="text-xl font-poppins font-bold text-accent mb-2">
        {name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-4"></div>
      <ul className="space-y-2">
        {highlights.map((highlight, key) => (
          <li key={key} className="text-body text-sm leading-relaxed">
            &bull; {highlight}
          </li>
        ))}
      </ul>
    </section>
  );
}

import expertiseData from "./expertise.json";

export default function Expertise() {
  return (
    <>
      <h2 className="text-lg font-poppins font-bold text-accent mb-2">
        {expertiseData.name}
      </h2>
      <div className="w-16 h-0.5 bg-accent mb-3"></div>

      <ul className="text-sm space-y-1.5">
        {expertiseData.expertise.map((name, key) => (
          <li key={key} className="text-body-muted">
            &bull; {name}
          </li>
        ))}
      </ul>
    </>
  );
}

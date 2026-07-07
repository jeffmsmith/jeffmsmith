export default function Highlights({ name, highlights }) {
    return (
        <>
            <h1 className="text-lg font-poppins font-bold text-top-color">{name}</h1>
            <div className="border-2 w-20 border-top-color my-3"></div>
            <ul className="text-sm list-disc pl-4 space-y-1">
                {
                    highlights.map((highlight, key) => {
                        return <li key={key}>{highlight}</li>
                    })
                }
            </ul>
        </>
    );
}

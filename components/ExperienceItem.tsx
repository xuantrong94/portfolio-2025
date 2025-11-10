export default function ExperienceItem({
  company,
  year,
  title,
  results,
}: {
  readonly company: string;
  readonly year: string;
  readonly title: string;
  readonly results: readonly string[];
}) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{company} ({year})</p>
      <ul>
        {results.map((result, index) => (
          <li key={index}>{result}</li>
        ))}
      </ul>
    </div>
  );
}

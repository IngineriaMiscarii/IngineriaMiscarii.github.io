import { Link } from "react-router-dom";
export function HygieneResult({
  title,
  ideas,
  next,
}: {
  title: string;
  ideas: string[];
  next: string;
}) {
  return (
    <section className="hygiene-result" role="status">
      <p className="eyebrow">Misiune îndeplinită</p>
      <h2>{title}</h2>
      <ul>
        {ideas.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <div className="hygiene-nav">
        <Link to={next}>Continuă →</Link>
        <Link to="/igiena">Toate activitățile</Link>
        <Link to="/">Acasă</Link>
      </div>
    </section>
  );
}

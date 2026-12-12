const sources = {
  backpack: {
    title: "American Academy of Pediatrics — School Backpack Safety",
    url: "https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Backpack-Safety.aspx",
  },
  scoliosis: {
    title: "NHS — Scoliosis",
    url: "https://www.nhs.uk/conditions/scoliosis/",
  },
  kyphosis: {
    title: "NHS — Kyphosis",
    url: "https://www.nhs.uk/conditions/kyphosis/",
  },
  lordosis: {
    title: "MedlinePlus — Lordosis",
    url: "https://www.medlineplus.gov/ency/article/003278.htm",
  },
  sprain: {
    title: "NHS — Sprains and strains",
    url: "https://www.nhs.uk/conditions/sprains-and-strains/",
  },
  dislocation: {
    title: "NHS — Dislocated shoulder",
    url: "https://www.nhs.uk/conditions/dislocated-shoulder/",
  },
  fracture: {
    title: "British Red Cross — Broken bones",
    url: "https://www.redcross.org.uk/first-aid/learn-first-aid/broken-bone",
  },
  emergency: {
    title: "Comisia Europeană — 112",
    url: "https://digital-strategy.ec.europa.eu/ro/policies/112",
  },
};
export function HygieneSources({ ids }: { ids: (keyof typeof sources)[] }) {
  return (
    <details className="hygiene-sources">
      <summary>Sursele explicațiilor</summary>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <a href={sources[id].url}>{sources[id].title}</a>
          </li>
        ))}
      </ul>
      <p>Texte sintetizate pentru gimnaziu; modelele sunt simplificate.</p>
    </details>
  );
}

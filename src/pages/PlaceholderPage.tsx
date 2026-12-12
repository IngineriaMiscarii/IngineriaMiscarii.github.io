export function PlaceholderPage({ moduleName }: { moduleName: string }) {
  return (
    <section className="placeholder-page">
      <p className="eyebrow">Modul în lucru</p>
      <h1>{moduleName}</h1>
      <p>Structura și ruta sunt pregătite. Activitățile acestui modul urmează să fie construite conform specificației.</p>
    </section>
  );
}

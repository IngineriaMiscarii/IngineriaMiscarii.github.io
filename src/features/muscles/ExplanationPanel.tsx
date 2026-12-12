import type { JointConfig } from "./jointData";
export function ExplanationPanel({
  joint,
  action,
}: {
  joint: JointConfig;
  action: 0 | 1 | null;
}) {
  return (
    <aside className="muscles-explanation">
      <p className="eyebrow">Ce observi?</p>
      <h2>{action === null ? "Poziție și formă" : joint.actions[action]}</h2>
      <p aria-live="polite">
        {action === null
          ? "Glisorul arată poziția segmentelor și forma schematică a mușchilor. O poziție statică nu măsoară contracția sau activarea musculară."
          : joint.explanations[action]}
      </p>
      <p>
        Mușchii produc tracțiune prin tendoane. Ligamentele stabilizează
        articulațiile, iar oasele funcționează ca pârghii în jurul axei
        articulare.
      </p>
      <details>
        <summary>Despre acest model</summary>
        <p>
          Sunt ilustrate inserții reprezentative și doar câteva grupuri. În corp
          participă mai mulți mușchi, iar antagoniștii pot fi activați simultan
          pentru stabilitate. Grosimea și culorile sunt convenții grafice, nu
          măsurători ale forței sau activării.
        </p>
        <p>
          {joint.id === "shoulder"
            ? "Umărul permite mișcări în mai multe planuri; schema prezintă doar abducția și adducția, fără întregul ritm scapulohumeral."
            : "Geometria este simplificată pentru a urmări segmentele și tendoanele."}
        </p>
      </details>
    </aside>
  );
}

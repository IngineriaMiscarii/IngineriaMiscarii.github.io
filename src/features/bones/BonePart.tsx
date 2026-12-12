import { boneGeometry } from "./skeletonGeometry";
export function BonePart({ id }: { id: string }) {
  const bone = boneGeometry.find((b) => b.id === id)!;
  return (
    <svg
      viewBox={bone.box.join(" ")}
      aria-hidden="true"
      className="bones-piece-svg"
    >
      <g>
        {bone.paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}

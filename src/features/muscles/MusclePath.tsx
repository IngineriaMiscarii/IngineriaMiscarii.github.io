import type { Point } from "./jointKinematics";
import { muscleShape } from "./jointKinematics";
export function MusclePath({
  origin,
  insertion,
  color,
  active,
  via,
  thickness,
}: {
  origin: Point;
  insertion: Point;
  color: string;
  active: boolean;
  via?: Point;
  thickness: number;
}) {
  const end = via ?? insertion;
  return (
    <g className={active ? "muscles-fiber is-active" : "muscles-fiber"}>
      <path
        className="muscles-tendon"
        d={`M${origin.x} ${origin.y} L${end.x} ${end.y}${via ? ` L${insertion.x} ${insertion.y}` : ""}`}
      />
      <path d={muscleShape(origin, end, thickness)} fill={color} />
      <path
        d={`M${origin.x + (end.x - origin.x) * 0.28} ${origin.y + (end.y - origin.y) * 0.28} L${origin.x + (end.x - origin.x) * 0.72} ${origin.y + (end.y - origin.y) * 0.72}`}
        fill="none"
        stroke="white"
        strokeWidth="2"
        opacity=".55"
      />
      <circle cx={origin.x} cy={origin.y} r="3" fill={color} />
      <circle cx={insertion.x} cy={insertion.y} r="3" fill={color} />
    </g>
  );
}

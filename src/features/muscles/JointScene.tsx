import { useId } from "react";
import type { JointConfig } from "./jointData";
import { rotatePoint } from "./jointKinematics";
import { MusclePath } from "./MusclePath";
export function JointScene({
  joint,
  angle,
  action,
  labels = true,
  book = false,
}: {
  joint: JointConfig;
  angle: number;
  action: 0 | 1 | null;
  labels?: boolean;
  book?: boolean;
}) {
  const gradient = useId();
  const degrees = angle * joint.rotationSign;
  const pivot = joint.pivot;
  const patella =
    joint.id === "knee"
      ? rotatePoint({ x: 198, y: 218 }, pivot, degrees * 0.25)
      : null;
  const ratio = (angle - joint.min) / (joint.max - joint.min);
  return (
    <figure className="muscles-scene">
      <svg
        viewBox="0 0 460 430"
        role="img"
        aria-label={`${joint.title}: ${Math.round(angle)} grade, ${joint.view}. ${action === null ? "Poziție explorată manual" : joint.actions[action]}.`}
      >
        <defs>
          <linearGradient id={gradient}>
            <stop stopColor="#dfbd91" />
            <stop offset=".45" stopColor="#fff8e6" />
            <stop offset="1" stopColor="#edcfa4" />
          </linearGradient>
        </defs>
        <circle cx="230" cy="215" r="185" fill="#fff" opacity=".55" />
        <path
          className="muscles-rest-line"
          d={`M${pivot.x} ${pivot.y} V${pivot.y + 175}`}
        />
        <path
          className="muscles-bone"
          fill={`url(#${gradient})`}
          d={joint.proximal}
        />
        <g transform={`rotate(${degrees} ${pivot.x} ${pivot.y})`}>
          <path
            className="muscles-bone"
            fill={`url(#${gradient})`}
            d={joint.distal}
          />
          {book && (
            <g>
              <path
                d="M211 350 H293 V368 H211Z"
                fill="#91cef3"
                stroke="#20658e"
                strokeWidth="2"
              />
              <path d="M220 355 H286" stroke="white" strokeWidth="5" />
            </g>
          )}
        </g>
        {patella && (
          <ellipse
            cx={patella.x}
            cy={patella.y}
            rx="8"
            ry="13"
            fill="#fff0d9"
            stroke="#896b51"
          />
        )}
        {joint.muscles.map((m, i) => (
          <MusclePath
            key={m.name}
            origin={m.origin}
            insertion={rotatePoint(m.insertion, pivot, degrees)}
            via={m.via ? rotatePoint(m.via, pivot, degrees * 0.25) : undefined}
            color={m.color}
            active={action === i}
            thickness={14 + (i === 0 ? ratio : 1 - ratio) * 10}
          />
        ))}
        <circle
          cx={pivot.x}
          cy={pivot.y}
          r="8"
          fill="white"
          stroke="#6946c6"
          strokeWidth="3"
        />
        <circle cx={pivot.x} cy={pivot.y} r="2" fill="#6946c6" />
        <text x="24" y="34" className="muscles-svg-caption">
          {joint.view}
        </text>
        <text x="24" y="404" className="muscles-svg-caption">
          {Math.round(angle)}° ·{" "}
          {action === null ? "Explorare" : joint.actions[action]}
        </text>
        {action !== null && (
          <text
            x="390"
            y="214"
            fontSize="32"
            fill={joint.muscles[action].color}
          >
            {action === 0 ? "↶" : "↷"}
          </text>
        )}
      </svg>
      {labels && (
        <figcaption>
          <span>
            <i style={{ background: "#B12F68" }} />
            {joint.muscles[0].name}
          </span>
          <span>
            <i style={{ background: "#20658E" }} />
            {joint.muscles[1].name}
          </span>
          <span>◎ Axa articulației · tendoane în tonuri de fildeș</span>
        </figcaption>
      )}
    </figure>
  );
}

import type { BackpackPosition } from "./hygieneData";
export function BackpackDrawing() {
  return (
    <g>
      <path
        d="M-23 -29 Q-23 -52 0 -52 Q23 -52 23 -29"
        fill="none"
        stroke="#20658e"
        strokeWidth="6"
      />
      <path
        d="M-36 -30 Q0 -42 36 -30 L42 43 Q0 59 -42 43Z"
        fill="#91cef3"
        stroke="#20658e"
        strokeWidth="3"
      />
      <rect
        x="-28"
        y="10"
        width="56"
        height="30"
        rx="9"
        fill="#fff0f6"
        stroke="#b12f68"
        strokeWidth="2"
      />
      <path d="M-22 18 H22" stroke="#b12f68" strokeWidth="2" />
    </g>
  );
}
export function PostureScene({
  position,
  loaded,
}: {
  position: BackpackPosition;
  loaded: boolean;
}) {
  const tilt = position === "left" ? 5 : position === "right" ? -5 : 0;
  return (
    <svg
      className="hygiene-posture-svg"
      viewBox="0 0 420 450"
      role="img"
      aria-label={`Personaj văzut din spate. ${position === "none" ? "Fără rucsac, poziție neutră" : position === "both" ? "Rucsac pe ambii umeri, distribuție mai echilibrată" : "Rucsac pe un umăr, compensare temporară schematică"}.`}
    >
      <ellipse cx="210" cy="419" rx="99" ry="15" fill="#d4e5f3" />
      <path
        d="M176 293 L171 408 H198 L210 319 L222 408 H249 L244 293Z"
        fill="#52677d"
        stroke="#23364b"
        strokeWidth="2"
      />
      <g className="hygiene-posture-body" transform={`rotate(${tilt} 210 297)`}>
        <path d="M190 79 V107 H230 V79" fill="#eac3a2" />
        <circle cx="210" cy="54" r="34" fill="#eac3a2" />
        <path
          d="M176 54 Q172 6 214 16 Q246 7 246 58 L235 42 Q211 31 182 44Z"
          fill="#644d47"
        />
        <path
          d="M181 100 Q210 91 239 100 L271 137 L253 174 L244 294 H176 L167 174 L149 137Z"
          fill="#f7c1d6"
          stroke="#b12f68"
          strokeWidth="2"
        />
        <path
          d="M151 137 L132 264 Q141 278 151 267 L169 167 M269 137 L288 264 Q279 278 269 267 L251 167"
          fill="#eac3a2"
          stroke="#ad846b"
          strokeWidth="2"
        />
        <path
          d="M210 107 V277"
          stroke="#20658e"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="5 8"
        />
        {position !== "none" && (
          <g opacity=".55">
            {(position === "left" || position === "both") && (
              <path
                d="M176 108 Q156 150 178 206"
                fill="none"
                stroke="#20658e"
                strokeWidth="10"
              />
            )}
            {(position === "right" || position === "both") && (
              <path
                d="M244 108 Q264 150 242 206"
                fill="none"
                stroke="#20658e"
                strokeWidth="10"
              />
            )}
          </g>
        )}
        {position !== "none" && (
          <g
            transform={`translate(${position === "left" ? 160 : position === "right" ? 260 : 210} 204)`}
          >
            <BackpackDrawing />
          </g>
        )}
      </g>
      {position !== "none" && (
        <g stroke="#b12f68" strokeWidth={loaded ? 5 : 3} fill="none">
          {(position === "left" || position === "both") && (
            <path d="M137 102 V164 M128 154 L137 164 L146 154" />
          )}
          {(position === "right" || position === "both") && (
            <path d="M283 102 V164 M274 154 L283 164 L292 154" />
          )}
        </g>
      )}
      <text x="24" y="443" className="hygiene-svg-text">
        Vedere din spate · stânga/dreapta personajului
      </text>
    </svg>
  );
}

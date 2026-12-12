import type { SkeletonRegion } from "./boneIntroData";

export function SkeletonOverview({
  activeRegion,
}: {
  activeRegion: SkeletonRegion;
}) {
  const axial = activeRegion === "axial";

  return (
    <svg
      className="bones-overview-svg"
      viewBox="0 0 280 450"
      role="img"
      aria-labelledby="bones-svg-title bones-svg-desc"
    >
      <title id="bones-svg-title">Schemă simplificată a scheletului uman</title>
      <desc id="bones-svg-desc">
        Vedere frontală.{" "}
        {axial
          ? "Craniul, coloana, coastele și sternul sunt evidențiate."
          : "Centurile și oasele membrelor sunt evidențiate."}
      </desc>
      <circle cx="140" cy="221" r="190" fill="#f7fbff" />
      <g
        className={axial ? "bones-region-active" : "bones-region-muted"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M111 48 Q140 24 169 48 L166 82 Q157 98 140 101 Q123 98 114 82 Z"
          fill="#fff8eb"
          strokeWidth="6"
        />
        <path d="M127 96 L153 96 M140 100 L140 266" strokeWidth="8" />
        <path
          d="M140 112 C110 108 91 120 94 146 Q102 174 140 180 M140 112 C170 108 189 120 186 146 Q178 174 140 180"
          strokeWidth="7"
        />
        <path
          d="M140 127 Q111 121 101 137 M140 143 Q108 140 100 153 M140 159 Q111 159 108 169 M140 127 Q169 121 179 137 M140 143 Q172 140 180 153 M140 159 Q169 159 172 169"
          strokeWidth="5"
        />
        <path d="M140 114 L140 174" strokeWidth="9" />
      </g>
      <g
        className={axial ? "bones-region-muted" : "bones-region-active"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M139 113 L96 117 L75 132 M141 113 L184 117 L205 132"
          strokeWidth="8"
        />
        <path d="M75 132 L62 202 M205 132 L218 202" strokeWidth="13" />
        <circle cx="61" cy="207" r="7" fill="#fff8eb" strokeWidth="4" />
        <circle cx="219" cy="207" r="7" fill="#fff8eb" strokeWidth="4" />
        <path
          d="M59 214 L45 275 M66 214 L59 275 M214 214 L221 275 M222 214 L235 275"
          strokeWidth="7"
        />
        <path
          d="M45 279 L40 298 M59 279 L60 298 M221 279 L220 298 M235 279 L240 298"
          strokeWidth="6"
        />
        <path
          d="M140 240 Q112 231 105 250 L116 270 Q140 279 164 270 L175 250 Q168 231 140 240 Z"
          fill="#fff8eb"
          strokeWidth="7"
        />
        <path d="M121 271 L112 348 M159 271 L168 348" strokeWidth="15" />
        <circle cx="111" cy="355" r="7" fill="#fff8eb" strokeWidth="4" />
        <circle cx="169" cy="355" r="7" fill="#fff8eb" strokeWidth="4" />
        <path
          d="M109 363 L105 424 M116 363 L118 424 M164 363 L162 424 M171 363 L175 424"
          strokeWidth="8"
        />
        <path
          d="M105 428 L82 433 M118 428 L132 433 M162 428 L148 433 M175 428 L198 433"
          strokeWidth="7"
        />
      </g>
    </svg>
  );
}

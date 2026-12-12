import { spineForms } from "./hygieneData";
export function SpineComparison({
  form,
}: {
  form: (typeof spineForms)[number];
}) {
  return (
    <div className="hygiene-spine-views">
      {(["back", "side"] as const).map((view) => (
        <figure key={view}>
          <svg
            viewBox="0 0 140 260"
            role="img"
            aria-label={`${view === "back" ? "Vedere din spate" : "Vedere laterală"}. ${view === "back" ? (form.id === "scoliosis" ? "Deviere laterală schematică cu rotație sugerată." : "Aliniere schematică fără deviere laterală ilustrată.") : form.id === "kyphosis" ? "Curbură toracică accentuată." : form.id === "lordosis" ? "Curbură lombară accentuată." : "Curburi fiziologice ilustrate din profil; această vedere singură nu caracterizează scolioza."}`}
          >
            <path
              d={
                view === "back"
                  ? "M70 18 Q43 18 45 45 L27 71 L35 175 L47 222 L93 222 L105 175 L113 71 L95 45 Q97 18 70 18Z"
                  : "M79 18 Q59 14 53 32 L52 42 L42 47 L53 52 L56 61 Q48 70 50 88 L48 145 Q42 173 51 203 L51 222 H91 L99 174 L107 104 Q105 73 86 60 Q98 27 79 18Z"
              }
              fill="#eaf7ff"
              stroke="#b9d8e9"
            />
            <path
              d="M70 45 V215"
              stroke="#91cef3"
              strokeWidth="2"
              strokeDasharray="3 5"
            />
            <path
              d={form[view]}
              fill="none"
              stroke="#b12f68"
              strokeWidth="9"
              strokeDasharray="5 3"
              strokeLinecap="round"
            />
            {view === "back" && form.id === "scoliosis" && (
              <g fill="none" stroke="#20658e">
                <path d="M63 80 Q91 69 98 88 M52 153 Q28 144 32 165" />
                <path d="M92 80 L98 88 L88 91 M29 157 L32 165 L40 159" />
              </g>
            )}
            <text
              x="70"
              y="249"
              textAnchor="middle"
              className="hygiene-svg-text"
            >
              {view === "back" ? "Spate" : "Lateral"}
            </text>
          </svg>
          <figcaption>
            {view === "side"
              ? "Partea anterioară spre stânga"
              : "Schemă de aliniere"}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

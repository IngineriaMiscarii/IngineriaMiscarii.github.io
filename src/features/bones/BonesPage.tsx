import { useState } from "react";
import { Link } from "react-router-dom";
import { routes } from "../../app/routes";
import {
  skeletonRegions,
  skeletonRoles,
  type SkeletonRegion,
} from "./boneIntroData";
import { SkeletonOverview } from "./SkeletonOverview";
import { useBoneProgress } from "./useBoneProgress";

const activities = [
  {
    number: "01",
    icon: "⌁",
    title: "Construiește scheletul",
    description: "Așază oasele principale în locurile potrivite.",
    route: routes.boneSkeleton,
    cta: "Construiește",
  },
  {
    number: "02",
    icon: "✎",
    title: "Numește oasele",
    description: "Potrivește denumirile cu regiunile anatomice.",
    route: routes.boneLabels,
    cta: "Etichetează",
  },
  {
    number: "03",
    icon: "◎",
    title: "Structura osului",
    description: "Privește în interiorul unui os și compară tipurile de oase.",
    route: routes.boneStructure,
    cta: "Explorează structura",
  },
] as const;

export function BonesPage() {
  const { completed } = useBoneProgress();
  const done = [
    completed.includes("skeleton"),
    completed.filter((id) => id.startsWith("labels.")).length === 6,
    completed.includes("structure"),
  ];
  const [activeRegion, setActiveRegion] = useState<SkeletonRegion>("axial");
  const region = skeletonRegions[activeRegion];

  return (
    <div className="bones-page">
      <nav className="bones-breadcrumb" aria-label="Fir de navigare">
        <Link to={routes.home}>Acasă</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Oase</span>
      </nav>

      <section className="bones-hero" aria-labelledby="bones-title">
        <div>
          <p className="eyebrow">Misiunea 01 · Detectivul scheletului</p>
          <h1 id="bones-title">Descoperă lumea oaselor</h1>
          <p className="bones-lead">
            Scheletul este cadrul viu care ne susține, ne protejează și ne ajută
            să ne mișcăm. Hai să-i descoperim piesele și rolurile!
          </p>
          <a
            className="bones-jump"
            href="#atlas"
            onClick={(event) => {
              event.preventDefault();
              const section = document.getElementById("atlas");
              section?.focus({ preventScroll: true });
              section?.scrollIntoView();
            }}
          >
            Explorează mini-atlasul <span aria-hidden="true">↓</span>
          </a>
          <p className="bones-duration">
            ◷ Introducere: aproximativ 2–3 minute
          </p>
        </div>
        <div className="bones-hero-emblem" aria-hidden="true">
          <span>🦴</span>
          <i />
          <b />
        </div>
      </section>

      <section className="bones-roles" aria-labelledby="bones-roles-heading">
        <div className="bones-section-heading">
          <p className="eyebrow">Mai mult decât un cadru</p>
          <h2 id="bones-roles-heading">Ce face scheletul?</h2>
          <p>
            Oasele sunt țesuturi vii. Ele au mai multe roluri în același timp.
          </p>
        </div>
        <div className="bones-roles-grid">
          {skeletonRoles.map((role) => (
            <article className="bones-role-card" key={role.title}>
              <span className="bones-role-icon" aria-hidden="true">
                {role.icon}
              </span>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="bones-atlas"
        id="atlas"
        tabIndex={-1}
        aria-labelledby="bones-atlas-heading"
      >
        <div className="bones-section-heading">
          <p className="eyebrow">Mini-atlas interactiv</p>
          <h2 id="bones-atlas-heading">Două părți, un singur schelet</h2>
          <p>Alege o regiune și observă ce oase sunt evidențiate în schemă.</p>
        </div>
        <div className="bones-atlas-grid">
          <div className="bones-figure">
            <SkeletonOverview activeRegion={activeRegion} />
            <span>
              Schemă frontală simplificată · culorile evidențiază regiunea
              aleasă
            </span>
          </div>
          <div className="bones-atlas-panel">
            <div
              className="bones-region-controls"
              aria-label="Alege regiunea scheletului"
            >
              <button
                type="button"
                className={activeRegion === "axial" ? "is-active" : ""}
                aria-pressed={activeRegion === "axial"}
                onClick={() => setActiveRegion("axial")}
              >
                <span aria-hidden="true">◈</span> Schelet axial
              </button>
              <button
                type="button"
                className={activeRegion === "appendicular" ? "is-active" : ""}
                aria-pressed={activeRegion === "appendicular"}
                onClick={() => setActiveRegion("appendicular")}
              >
                <span aria-hidden="true">✣</span> Schelet apendicular
              </button>
            </div>
            <div className="bones-region-detail" aria-live="polite">
              <h3>{region.title}</h3>
              <p>{region.summary}</p>
              <p className="bones-detail-label">În această parte găsești:</p>
              <ul>
                {region.parts.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
              <div className="bones-example">
                <strong>Exemplu completat</strong>
                <p>{region.example}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bones-activities"
        aria-labelledby="bones-activities-heading"
      >
        <div className="bones-section-heading">
          <p className="eyebrow">Acum e rândul tău</p>
          <h2 id="bones-activities-heading">Alege o activitate</h2>
          <p>
            Poți începe cu oricare dintre ele și poți reveni la mini-atlas când
            ai nevoie.
          </p>
        </div>
        <div className="bones-activity-grid">
          {activities.map((activity, index) => (
            <article className="bones-activity-card" key={activity.number}>
              <div className="bones-activity-top">
                <span>
                  {activity.number} / 03 {done[index] ? "· ✓ Completat" : ""}
                </span>
                <span aria-hidden="true">{activity.icon}</span>
              </div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <Link to={activity.route}>
                {activity.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="bones-next-note">
          {done.filter(Boolean).length} / 3 activități completate. Poți relua
          oricare joc; realizările tale se păstrează pe acest dispozitiv, dacă
          browserul permite.
        </p>
      </section>
    </div>
  );
}

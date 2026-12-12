export type SkeletonRegion = "axial" | "appendicular";

export const skeletonRegions = {
  axial: {
    title: "Scheletul axial",
    summary:
      "Axa centrală a corpului: susține capul și trunchiul și protejează organe importante.",
    parts: ["Craniu", "Coloană vertebrală", "Coaste", "Stern"],
    example: "Craniul aparține scheletului axial și protejează creierul.",
  },
  appendicular: {
    title: "Scheletul apendicular",
    summary:
      "Centurile și membrele leagă brațele și picioarele de trunchi și participă la mișcare.",
    parts: [
      "Centura scapulară",
      "Membre superioare",
      "Centura pelviană",
      "Membre inferioare",
    ],
    example:
      "Femurul aparține membrului inferior și contribuie la susținere și locomoție.",
  },
} as const;

export const skeletonRoles = [
  {
    icon: "⬡",
    title: "Susținere",
    text: "Scheletul oferă corpului formă și sprijin.",
  },
  {
    icon: "✚",
    title: "Protecție",
    text: "Craniul protejează creierul, iar cutia toracică protejează organele din torace.",
  },
  {
    icon: "↗",
    title: "Mișcare",
    text: "Oasele formează pârghii; mușchii trag de ele prin tendoane, la nivelul articulațiilor.",
  },
  {
    icon: "◈",
    title: "Depozit de minerale",
    text: "Oasele păstrează minerale, inclusiv calciu și fosfor.",
  },
  {
    icon: "●",
    title: "Celule sangvine",
    text: "Măduva osoasă roșie formează celule ale sângelui.",
  },
] as const;

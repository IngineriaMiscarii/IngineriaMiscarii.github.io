export const structures = [
  {
    id: "periosteum",
    label: "Periost",
    role: "Învelește osul la exterior, cu excepția suprafețelor articulare; participă la hrănire, creștere în grosime și reparare.",
    x: 124,
    y: 178,
  },
  {
    id: "compact",
    label: "Țesut osos compact",
    role: "Stratul dens oferă rezistență mecanică osului.",
    x: 144,
    y: 230,
  },
  {
    id: "spongy",
    label: "Țesut osos spongios",
    role: "Rețeaua de trabecule contribuie la rezistență cu o masă mai mică.",
    x: 180,
    y: 85,
  },
  {
    id: "cavity",
    label: "Cavitate medulară",
    role: "Spațiul din diafiză adăpostește măduva osoasă.",
    x: 187,
    y: 187,
  },
  {
    id: "marrow",
    label: "Măduvă osoasă",
    role: "Măduva roșie formează celule sangvine; măduva galbenă este bogată în grăsime.",
    x: 178,
    y: 272,
  },
  {
    id: "cartilage",
    label: "Cartilaj articular",
    role: "Acoperă extremitățile articulare și reduce frecarea.",
    x: 180,
    y: 35,
  },
  {
    id: "shaft",
    label: "Diafiză",
    role: "Reprezintă porțiunea alungită, centrală a osului lung.",
    x: 235,
    y: 216,
  },
  {
    id: "ends",
    label: "Epifize",
    role: "Sunt extremitățile osului lung și participă la articulații.",
    x: 238,
    y: 90,
  },
];
export const boneTypes = [
  {
    label: "Lungi",
    example: "Femur, humerus",
    text: "Lungimea depășește lățimea; funcționează ca pârghii și asigură susținere.",
    shape:
      "M24 13 Q9 0 8 18 Q2 30 23 30 L57 78 Q53 96 69 92 Q85 98 82 80 L41 25 Q48 8 34 8Z",
  },
  {
    label: "Scurte",
    example: "Carpiene, tarsiene",
    text: "Dimensiuni apropiate; contribuie la stabilitate și la mișcări limitate între ele.",
    shape:
      "M22 18 L67 10 L83 53 L62 82 L17 70 L9 36Z M22 18 L36 48 L83 53 M36 48 L17 70",
  },
  {
    label: "Late",
    example: "Scapulă, parietal",
    text: "Subțiri și întinse; protejează organe sau oferă suprafețe de inserție musculară.",
    shape: "M12 18 Q52 5 86 23 L46 88Z M12 18 L70 36 L42 48",
  },
  {
    label: "Neregulate",
    example: "Vertebre",
    text: "Au forme complexe, adaptate unor roluri de susținere și protecție.",
    shape:
      "M32 20 Q50 8 68 20 L65 43 L90 50 L74 62 L60 55 L54 87 L43 87 L35 55 L17 62 L5 50 L32 43Z M34 35 Q50 22 65 35 Q50 53 34 35Z",
  },
];

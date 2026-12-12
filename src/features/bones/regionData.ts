export type RegionLabel = {
  id: string;
  label: string;
  x: number;
  y: number;
  role: string;
  hint: string;
};
export type Region = {
  id: string;
  title: string;
  view: string;
  labels: RegionLabel[];
  paths: string[];
};
function labels(rows: [string, number, number, string][]): RegionLabel[] {
  return rows.map(([label, x, y, role], i) => ({
    id: `label-${i}`,
    label,
    x,
    y,
    role,
    hint: `Urmărește reperul ${i + 1} din desen și compară poziția cu forma osului.`,
  }));
}
export const regions: Region[] = [
  {
    id: "head",
    title: "Cap",
    view: "Vedere laterală · fața spre dreapta",
    labels: labels([
      [
        "Frontal",
        236,
        93,
        "Osul frontal formează fruntea și o parte a orbitelor.",
      ],
      [
        "Parietal",
        155,
        63,
        "Parietalele formează o mare parte din bolta craniului.",
      ],
      [
        "Temporal",
        178,
        167,
        "Temporalul se află în regiunea laterală a craniului.",
      ],
      [
        "Occipital",
        86,
        134,
        "Occipitalul formează partea posterioară a craniului.",
      ],
      ["Maxilar", 253, 196, "Maxilarul susține dinții superiori."],
      [
        "Mandibulă",
        220,
        251,
        "Mandibula este osul mobil al maxilarului inferior.",
      ],
    ]),
    paths: [
      "M77 164 Q48 103 98 57 Q145 16 214 48 Q264 60 269 109 L281 137 L271 152 L294 174 L280 182 L281 211 L248 224 L214 206 L153 218 L106 194Z",
      "M214 48 L203 85 L218 105 L211 127 M203 85 L170 107 L144 118 L134 157 M77 164 L110 149 L134 157 L151 187 L153 218",
      "M134 157 Q178 135 218 150 L234 177 L213 206 M234 177 L250 164 L271 152 M243 142 Q264 127 270 146 L261 162 L244 158Z",
      "M159 199 L172 244 Q201 278 251 263 L279 226 L263 217 L242 242 L193 232 L178 195Z",
      "M251 195 L281 195 M251 203 L280 203",
    ],
  },
  {
    id: "trunk",
    title: "Trunchi",
    view: "Vedere frontală · coloana este vizibilă schematic prin torace",
    labels: labels([
      [
        "Vertebre cervicale",
        180,
        49,
        "Cele șapte vertebre cervicale susțin capul și permit mișcarea gâtului.",
      ],
      [
        "Vertebre toracale",
        180,
        139,
        "Vertebrele toracale se articulează cu coastele.",
      ],
      [
        "Vertebre lombare",
        180,
        236,
        "Vertebrele lombare susțin o mare parte din greutatea trunchiului.",
      ],
      ["Sacru", 180, 296, "Sacrul leagă coloana de centura pelviană."],
      ["Stern", 180, 105, "Sternul se află în partea anterioară a toracelui."],
      [
        "Coaste",
        106,
        156,
        "Coastele formează, împreună cu sternul și vertebrele toracale, cutia toracică.",
      ],
    ]),
    paths: [
      ...Array.from(
        { length: 22 },
        (_, i) => `M174 ${25 + i * 11} h12 l3 8 h-18Z`,
      ),
      ...Array.from(
        { length: 8 },
        (_, i) =>
          `M174 ${83 + i * 12} C${78 - i * 2} ${46 + i * 13},${68 - i * 2} ${120 + i * 13},174 ${107 + i * 12} M186 ${83 + i * 12} C${282 + i * 2} ${46 + i * 13},${292 + i * 2} ${120 + i * 13},186 ${107 + i * 12}`,
      ),
      "M172 82 H188 L185 159 L180 171 L175 159Z",
      "M169 270 H191 L199 287 L180 321 L161 287Z",
    ],
  },
  {
    id: "upper",
    title: "Umăr și membru superior",
    view: "Umăr posterior (stânga) · membru superior anterior (dreapta)",
    labels: labels([
      ["Claviculă", 84, 40, "Clavicula leagă centura scapulară de stern."],
      [
        "Scapulă (omoplat)",
        84,
        97,
        "Scapula este un os lat al centurii scapulare.",
      ],
      ["Humerus", 226, 90, "Humerusul se află între umăr și cot."],
      [
        "Radius",
        213,
        200,
        "Radiusul se află pe partea policelui în poziție anatomică.",
      ],
      [
        "Ulna (cubitus)",
        246,
        200,
        "Ulna participă la formarea articulației cotului.",
      ],
      [
        "Carpiene",
        231,
        267,
        "Carpienele sunt oasele scurte ale încheieturii mâinii.",
      ],
      ["Metacarpiene", 231, 296, "Metacarpienele alcătuiesc scheletul palmei."],
      ["Falange", 235, 335, "Falangele alcătuiesc scheletul degetelor."],
    ]),
    paths: [
      "M35 42 Q85 18 132 42 L129 51 Q83 32 38 51Z",
      "M40 68 Q85 44 131 69 L84 145Z",
      "M43 69 L114 85 L89 94",
      "M220 29 Q236 17 241 33 L236 144 Q230 156 217 144 L222 50Z",
      "M216 159 L225 163 L218 251 L207 253Z",
      "M233 161 L244 158 L251 250 L239 253Z",
      "M207 260 h45 v17 h-45Z",
      ...[0, 1, 2, 3].map((i) => `M${211 + i * 11} 283 l3 27 h5 l-1 -27Z`),
      ...[0, 1, 2, 3].map((i) => `M${214 + i * 11} 315 l3 34 h5 l-1 -34Z`),
      "M209 282 L193 304 L190 302 L201 279Z",
    ],
  },
  {
    id: "lower",
    title: "Bazin și membru inferior",
    view: "Vedere frontală · membru inferior drept",
    labels: labels([
      [
        "Os coxal (regiunea iliacă)",
        143,
        44,
        "Osul coxal include ilionul și contribuie la formarea bazinului.",
      ],
      ["Femur", 209, 122, "Femurul este osul coapsei."],
      [
        "Patelă (rotulă)",
        214,
        188,
        "Patela se află în fața articulației genunchiului.",
      ],
      ["Tibie", 208, 251, "Tibia este osul mai voluminos, medial, al gambei."],
      [
        "Fibulă (peroneu)",
        238,
        251,
        "Fibula este osul subțire, lateral, al gambei.",
      ],
      [
        "Tarsiene",
        216,
        312,
        "Tarsienele formează partea posterioară a scheletului piciorului.",
      ],
      [
        "Metatarsiene",
        247,
        330,
        "Metatarsienele se află între tarsiene și falange.",
      ],
      [
        "Falange",
        283,
        345,
        "Falangele formează scheletul degetelor piciorului.",
      ],
    ]),
    paths: [
      "M173 21 Q115 -2 117 44 L140 79 Q157 93 183 74 L200 43Z",
      "M145 48 Q171 35 185 50 L169 68 L153 67Z",
      "M183 64 Q180 49 197 51 L222 76 L222 167 Q218 182 203 174 L209 86Z",
      "M205 183 Q216 176 225 187 L221 198 H211Z",
      "M204 205 L221 206 L222 299 L208 301Z",
      "M234 207 L240 205 L247 302 L238 302Z",
      "M207 305 L237 305 L248 320 L226 326 L204 322Z",
      ...[0, 1, 2, 3, 4].map(
        (i) => `M${229 + i * 2} ${327 - i * 2} l27 13 l3 -4 l-26 -14Z`,
      ),
      ...[0, 1, 2, 3, 4].map(
        (i) => `M${259 + i * 2} ${341 - i * 2} l22 9 l3 -4 l-21 -10Z`,
      ),
    ],
  },
];

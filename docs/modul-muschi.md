# P2 — Mușchi: implementare și verificare

Data: 12.12.2026. Modulul acoperă §4.1–4.3 din specificația funcțională.

## Activități

- `/#/muschi`: introducere, trei tipuri de țesut muscular, patru proprietăți, relația tendon–mușchi–os–articulație–ligament și două mini-misiuni.
- `/#/muschi/simulator`: cot, genunchi, gleznă și umăr; predicție pentru fiecare, glisor unghi, pereche de acțiuni, redare lentă, pauză, reset și denumiri. Pentru completarea unei articulații sunt necesare răspunsul corect și explorarea ambelor mișcări. Provocarea matematică compară 0°, 45°, 90° și acceptă variații negative.
- `/#/muschi/coordonare`: cinci pași controlați de elev pentru ridicarea unei cărți; diferențiere comandă nervoasă/execuție musculară, feedback senzorial și explicație despre reflexe. Completarea cere toți pașii și răspunsul corect.

Opt obiective: patru articulații, matematică, tipuri, proprietăți, coordonare. Progres local `biomotion.muscles.v1`, ID-uri validate, fără informații personale; fallback în memoria sesiunii inclusiv când citirea este permisă, dar scrierea este blocată. Reluarea nu șterge realizările anterioare.

## Model și implementare

Datele sunt în `jointData.ts` și `muscleTypesData.ts`. Geometria pură este în `jointKinematics.ts`; `JointScene` rotește rigid segmentul distal în jurul pivotului și aplică aceeași transformare inserțiilor. Mușchii și tendoanele urmăresc aceste repere. La genunchi, patela și reperul traseului tendonului au o deplasare schematică redusă, coerentă cu flexia. Nu reprezintă un model clinic.

`useJointMotion` folosește requestAnimationFrame cu anulare la pauză, schimbarea scenei/rutei și demontare. La atingerea limitei nu mai programează cadre. Preferința reduced motion oprește redarea automată; butoanele și glisorul rămân disponibile. Acțiunea selectată controlează evidențierea, iar explorarea manuală este descrisă ca poziție, fără o măsurare a activării.

Inserțiile, formele, grosimile și limitele sunt convenții didactice reprezentative. Umărul este ilustrat într-un singur plan; nu este echivalat anatomic cu o balama. Textul explică rolul altor participanți și posibilitatea co-contracției. Nu sunt afișate EMG, forțe sau procente fictive.

CSS izolat cu prefix `.muscles-`, tokenurile pink/baby blue existente, fonturi locale, butoane de minimum 44px, feedback textual și semantic, navigare prin tastatură. Structura paginilor se adaptează până la 360px și sub acest prag.

## Verificări

- TypeScript/Vite build și ESLint.
- Teste de geometrie: pivot fix, conservarea distanței inserției la rotație, limite, coordonate finite și caz degenerat.
- Integrare: patru articulații, predicții greșite/corecte, completare, glisor/reset, matematică cu rezultat negativ, coordonare și reluare.
- E2E Chromium desktop și emulare mobilă: toate opt obiectivele, refresh/progres, pauză, reset, schimbarea scenei în timpul redării, tastatură, reduced motion, lipsa depășirii orizontale la 360px și storage cu scriere blocată.
- Regresie pentru modulul Oase după integrarea rutelor P2.
- Inspecție vizuală în browser: hero desktop, cot, umăr și secvența de coordonare la 360×800. Consola verificată fără erori.

Nu s-a efectuat o revizuire cu profesorul/elevii sau un test pe iPhone fizic. Sursele de conținut și proveniența asset-urilor sunt în `surse-si-licente.md`.

## Ilustrație generată

Instrument: **OpenAI imagegen încorporat**, fără CLI. Asset final: `src/assets/muscles/muscles-hero.png`. Folosit decorativ; scenele anatomice interactive sunt SVG originale în cod. Ilustrația a fost inspectată pentru stil, compoziție și rolul său decorativ.

Prompt final:

> Use case: illustration-story. Asset type: decorative hero illustration for BIO-MOTION Romanian biology website for ages 12–14. Primary request: a friendly polished editorial illustration of two fully clothed middle-school students in a bright science studio exploring movement: one gently lifts a small blue book with a bent elbow, the other observes. Waist-up composition, relaxed natural anatomy and five-finger hands, no medical cutaways. Style: playful contemporary soft 3D clay and paper illustration with subtle texture, rounded shapes, tasteful teenage rather than toddler aesthetic. Palette: powder pink #F28AB5, baby blue #91CEF3, ivory, off-white #F7FBFF and dark navy details. Square composition with all subjects comfortably within margins on a pale blue/pink backdrop. No text, no letters, no watermark, no diagrams, no exposed anatomy. This is decorative, not a medical diagram.

## Comenzi de regresie

```powershell
npm run lint
npm run build
npx vitest run tests/unit/jointKinematics.test.ts tests/integration/SimulatorPage.test.tsx tests/integration/CoordinationPage.test.tsx
npx playwright test tests/e2e/muscles.spec.ts
```


Rezultatul ultimei verificări: build și lint trecute; 22 de teste unitare/de integrare și 14 teste E2E trecute pentru P1 + P2. Dintre acestea, P2 are 14 teste unitare/de integrare și opt execuții E2E (patru scenarii pe desktop și mobil).

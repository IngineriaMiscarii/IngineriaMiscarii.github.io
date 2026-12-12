# Modulul Oase — implementare și verificare

Implementat la 12.12.2026, în continuarea introducerii P1:

- Puzzle: 14 grupuri, selecție și destinație sau drag cu mouse-ul, trei vieți, exersare fără limită, indicii, feedback, blocare la zero, restart și rezultat.
- Etichete: 28 de denumiri în patru regiuni și șase runde; cap lateral, trunchi frontal, umăr posterior și membru superior anterior, bazin și membru inferior frontal. Sinonimele sunt o singură opțiune. Fișa vizuală include numerele reperelor și denumirile.
- Structura osului: opt hotspoturi, secțiune longitudinală SVG, patru tipuri de oase, comparație colagen/minerale, asociere structură–rol.
- Progres local versionat `biomotion.bones.v1`, cu fallback în memoria sesiunii; reluarea nu șterge realizările altor runde. Nu se colectează date personale.
- Sursele și originea desenelor sunt în `surse-si-licente.md`. Scenele interactive sunt vectoriale, cu fundaluri pink/baby blue și os ivory.

Verificări efectuate: build TypeScript/Vite, lint, opt teste unitare și de integrare pentru unicitatea geometriei, duplicate, penalizare, zero vieți, exersare, puzzle complet/restart, toate regiunile și structura osului. Verificare vizuală în browser pe desktop și la 360×800, plus tragerea craniului la destinație cu mouse-ul. Nu s-a efectuat testare cu elevi sau profesor și nu s-a verificat pe iPhone fizic.

Comenzi pentru regresie:

```powershell
npm run lint
npm run build
npx vitest run tests/unit/bonesMatch.test.ts tests/integration/SkeletonGame.test.tsx tests/integration/LabelGame.test.tsx tests/integration/BoneStructure.test.tsx
npx playwright test tests/e2e/bones.spec.ts
```

Fișierele goale de testare pentru celelalte module aparțin structurii proiectului și nu reprezintă teste implementate.

Testele E2E dedicate modulului au trecut: șase scenarii în Chromium desktop și emulare mobilă, acoperind completarea prin tastatură, progresul după refresh, trei greșeli/restart, hotspoturi și lipsa depășirii orizontale.

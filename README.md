# BIO-MOTION

Site educațional în limba română pentru unitatea „Locomoția” (clasa a VII-a). Proiectul este organizat în patru module: Oase, Mușchi, Igienă și Adaptări.

## Documentație

- [Specificație funcțională, pedagogică și vizuală](docs/BIO-MOTION_01_Specificatie_functionala_si_vizuala.md)
- [Arhitectură tehnică și ierarhia fișierelor](docs/BIO-MOTION_02_Arhitectura_tehnica_si_ierarhia_fisierelor.md)
- [Sistem vizual și specificații CSS](docs/sistem-vizual-si-stiluri.md)
- [Mini-ghid pentru elev](docs/mini-ghid-elev.md)
- [Surse și licențe](docs/surse-si-licente.md)
- [Jurnal Connect–Reflect–Affect](docs/jurnal-connect-reflect-affect.md)
- [Plan de testare](docs/plan-testare.md)

## Pornire locală

Necesită Node.js compatibil cu Vite și npm.

```powershell
npm ci
npm run dev
```

Comenzi disponibile: `npm run lint`, `npm test`, `npm run build`, `npm run preview` și `npm run test:e2e`. Modulele și activitățile sunt încă în lucru; paginile curente sunt un shell de pornire.

## Publicare pe GitHub Pages

La fiecare push pe `main`, workflow-ul `.github/workflows/pages.yml` construiește aplicația Vite și publică folderul `dist/`. Pentru acest repository de tip `IngineriaMiscarii.github.io`, adresa publică este `https://ingineriamiscarii.github.io/`.

În **Settings → Pages → Build and deployment**, sursa trebuie să fie **GitHub Actions**. Publicarea directă din `main / (root)` servește fișierele TypeScript sursă și lasă pagina goală. După schimbarea sursei, rulați workflow-ul „Deploy GitHub Pages” sau faceți un nou push pe `main` și verificați adresa publică.

Workflow-ul are două joburi: `build` generează și încarcă artefactul `github-pages`, iar `deploy` pornește după reușita build-ului. Înainte de publicare, verifică prin API că artefactul cu ID-ul returnat de upload este disponibil și neexpirat; dacă lista este încă goală, reîncearcă timp de cel mult aproximativ un minut. Artefactul este păstrat șapte zile. Acțiunile folosesc versiuni cu runtime Node.js 24; `node-version: 22` rămâne versiunea folosită pentru construirea aplicației.

Dacă apare „No artifacts named github-pages”, verificați pasul de upload și lista **Artifacts** a aceleiași rulări. În rularea din 12.12.2026, upload-ul reușise, dar deploy-ul pornit imediat după el a primit o listă goală; artefactul a fost ulterior vizibil prin API. Verificarea cu reîncercări tratează această întârziere de disponibilitate. Dacă artefactul a expirat, folosiți **Re-run all jobs** pentru a-l reconstrui. Modificările workflow-ului intră în vigoare printr-o rulare nouă după commit și push; reluarea unei rulări vechi folosește configurația ei inițială.

## Principii

- Fără cont, backend, profiluri medicale, telemetrie sau clasamente.
- Progres anonim păstrat local, dacă browserul permite.
- Navigare și activități accesibile prin tastatură, touch și mouse.
- Conținutul medical și zoologic, ilustrațiile și licențele se verifică înainte de publicare.
- Jurnalul și planul de testare consemnează numai observații și rezultate reale.

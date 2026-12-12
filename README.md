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

## Principii

- Fără cont, backend, profiluri medicale, telemetrie sau clasamente.
- Progres anonim păstrat local, dacă browserul permite.
- Navigare și activități accesibile prin tastatură, touch și mouse.
- Conținutul medical și zoologic, ilustrațiile și licențele se verifică înainte de publicare.
- Jurnalul și planul de testare consemnează numai observații și rezultate reale.

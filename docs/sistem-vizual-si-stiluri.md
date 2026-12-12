# BIO-MOTION — Sistem vizual și specificații CSS

**Versiune:** 1.0  
**Public:** elevi de 12–14 ani  
**Fișiere de implementare:** `src/styles/tokens.css`, `global.css`, `layout.css`, `motion.css`

## 1. Direcție vizuală

BIO-MOTION folosește un stil jucăuș și prietenos, potrivit adolescenților de gimnaziu: roz și baby blue, suprafețe luminoase, forme moi, carduri ușor ilustrative și interacțiuni cu răspuns vizual clar. Aspectul trebuie să pară energic și actual, fără să devină aglomerat sau infantil. Păstrăm titlurile, instrucțiunile și informațiile biologice ușor de citit.

Rozul și baby blue definesc marca. Modulele pot folosi câte o culoare secundară pentru orientare, dar păstrează tokenurile roz-albastre în navigare, fundaluri, focus și acțiuni comune. Ilustrațiile proprii ale viitoarelor activități se aliniază cu această paletă.

## 2. Paletă și tokenuri

Valorile hex sunt sursa de adevăr pentru CSS. Tokenurile sunt definite în `tokens.css`.

| Rol | Token CSS | Valoare | Utilizare |
|---|---|---:|---|
| Fundal general | `--color-paper` | `#F7FBFF` | fundalul paginii |
| Suprafață | `--color-surface` | `#FFFFFF` | header, carduri, panouri |
| Text principal | `--color-ink` | `#23364B` | titluri și text de bază |
| Text secundar | `--color-ink-soft` | `#52677D` | descrieri și metadate |
| Contur | `--color-line` | `#DCE8F3` | separatoare și margini |
| Roz de identitate | `--color-pink` | `#F28AB5` | decor, forme și accente mari |
| Roz pentru text | `--color-pink-strong` | `#B12F68` | linkuri, acțiuni și accent P2 |
| Roz pal | `--color-pink-soft` | `#FFF0F6` | fundal de stare sau card |
| Baby blue | `--color-blue` | `#91CEF3` | decor și accente mari |
| Albastru pentru text | `--color-blue-strong` | `#20658E` | linkuri, P1 și acțiuni secundare |
| Albastru pal | `--color-blue-soft` | `#EAF7FF` | hover, carduri și secțiuni |
| Lila | `--color-lilac` | `#A695E8` | accent vizual secundar, folosit rar |
| Lila pal | `--color-lilac-soft` | `#F3F0FF` | fundal opțional pentru activități |
| Mentă | `--color-mint` | `#83CDBB` | accent pentru igienă |
| Mentă pală | `--color-mint-soft` | `#EAF8F4` | fundal P3 |
| Succes | `--color-success` | `#20785D` | rezultat corect, împreună cu icon și text |
| Fundal succes | `--color-success-soft` | `#E9F8F0` | mesaj pozitiv |
| Eroare | `--color-error` | `#B93855` | eroare, împreună cu icon și text |
| Fundal eroare | `--color-error-soft` | `#FFF0F2` | feedback corectabil |
| Focus | `--color-focus` | `#6946C6` | contur vizibil pentru tastatură |

### Culori de modul

| Modul | Culoare de accent | Ton pal pentru fundal |
|---|---:|---:|
| Oase | `#20658E` | `#EAF7FF` |
| Mușchi | `#B12F68` | `#FFF0F6` |
| Igienă | `#287568` | `#EAF8F4` |
| Adaptări | `#586A36` | `#F2F6E9` |

Tonurile pastelate sunt potrivite pentru suprafețe și ornamente, nu pentru text mic. Accentele întunecate sunt folosite pe suprafețe albe/pastelate. Perechile principale de text din implementarea curentă au fost calculate pentru contrast de cel puțin 4.5:1: ink/paper 11.88:1, roz puternic/roz pal 5.48:1, albastru puternic/albastru pal 5.81:1, mentă închisă/mentă pală 5.02:1 și verde/verde pal 5.42:1. Recalculați contrastul când schimbați culorile sau suprafețele.

Nu codificați corectitudinea numai prin culoare: verdictul include etichetă textuală și pictogramă. Verificați contrastul textului și al componentelor interactive după ce sunt adăugate în module.

## 3. Tipografie

Nu se încarcă fonturi de la servicii externe. Stack-ul local actual oferă fallback fără cerere de rețea și păstrează caracterele românești:

```css
--font-body: "Trebuchet MS", system-ui, sans-serif;
--font-display: "Trebuchet MS", system-ui, sans-serif;
```

Trebuchet MS oferă forme deschise și prietenoase pe Windows; sistemele fără acest font folosesc fontul UI local. Folosiți greutăți 400 pentru text, 700 pentru accent și 800–900 pentru titluri scurte. Evitați textul lung cu majuscule, italicele decorative și fonturile script.

| Element | Dimensiune CSS | Greutate | Line-height |
|---|---:|---:|---:|
| Text de bază | `16px` / `1rem` | 400 | `1.65` |
| Text secundar | `15px` / `0.9375rem` | 400–700 | `1.5–1.65` |
| Etichetă mică | `13px` / `0.8125rem` | 700–900 | `1.4` |
| Text introductiv | `18–19.2px` / `1.125–1.2rem` | 400 | `1.65–1.7` |
| Titlu card | `23.2px` / `1.45rem` | 800 | `1.2` |
| H1 pagină secundară | `clamp(32px, 5vw, 52px)` | 800 | `1.15` |
| H1 hero | `clamp(37.6px, 6.6vw, 73.6px)` | 800 | `1.05` |
| H2 secțiune | `clamp(27.2px, 4vw, 37.6px)` | 800 | `1.15` |

Folosiți `text-wrap: balance` pentru titluri și `text-wrap: pretty` pentru paragrafe unde browserul oferă suport. Nu micsorați instrucțiunile sau etichetele esențiale sub 13px.

## 4. Grilă, spațiere și dimensiuni

- Unitatea de bază este `8px`; folosiți pași de `4px` pentru ajustări fine: `4, 8, 12, 16, 24, 32, 40, 48, 64px`.
- Lățimea maximă a conținutului: `1160px`; shell-ul păstrează minimum `20px` pe fiecare latură, cu spațiere fluidă.
- Header desktop: minimum `76px` înălțime; padding lateral fluid `clamp(16px, 5vw, 72px)`.
- Spațiul vertical al paginii: fluid între `40px` și `88px` pe desktop; mobil `24px` sus și `48px` jos.
- Hero pe pagina Acasă: ocupă lățimea containerului (`1160px` maximum), cu text în stânga și ilustrație în dreapta; padding fluid `20–72px`, colțuri `32px` pe desktop și `24px` pe telefon.
- Grila modulelor: 4 coloane peste `1000px`, 2 coloane până la `1000px`, 1 coloană până la `480px`; spațiu `16–18px`.
- Card modul: minimum `245px` înălțime pe desktop și `210px` pe mobil; padding `18–22px`.
- Țintele pentru pointer și tastare vizibilă: minimum `44×44px`; butonul principal are minimum `52px` înălțime.
- Nu folosiți lățimi fixe pentru text sau zone interactive dacă pot produce overflow la zoom 200%.

### Breakpoint-uri CSS

| Prag | Comportament |
|---:|---|
| `1000px` | modulele trec la 2 coloane; header-ul se aliniază sus dacă navigarea ocupă mai multe rânduri |
| `850px` | ilustrația hero trece sub text și secțiunea misiunilor se stivuiește |
| `680px` | header-ul afișează butonul Meniu; pagina trece la padding mobil |
| `480px` | cardurile trec la o singură coloană; titlul hero folosește o scară optimizată pentru telefon |

Layoutul trebuie să funcționeze începând de la `320px`; viewportul-țintă pentru telefon rămâne `360px`.

## 5. Forme, borduri și umbre

| Element | Rază |
|---|---:|
| Control mic / badge | `12px` (`--radius-sm`) |
| Control și panou | `18px` (`--radius-md`) |
| Card | `24px` (`--radius-card`) |
| Buton pill | `999px` (`--radius-pill`) |

Conturul standard este `1px solid #DCE8F3`; accentul de modul poate folosi o bandă de `5px` în partea de sus a cardului. Umbrele sunt moi, reci și discrete: card `0 12px 30px rgb(52 92 126 / 9%)`, hover `0 18px 38px rgb(52 92 126 / 15%)`. Butonul roz poate folosi o umbră colorată slabă. Nu combinați mai multe umbre grele pe același element.

## 6. Componente vizuale

### Header și navigare

Header alb translucid, contur fin și blur discret; logo text cu marcă pătrată în gradient roz–albastru. Linkurile sunt pill-uri cu minimum 44px înălțime; starea curentă are fundal roz pal și text roz închis. Sub `680px`, butonul „Meniu” extinde sau închide navigarea, cu `aria-expanded` sincronizat. Linkurile rămân accesibile cu tastatura.

### Hero

Card lat cu gradient liniar roz pal–alb–baby blue, colțuri mari și două forme circulare ornamentale. Pe desktop, textul de bun venit este în stânga și ilustrația originală în dreapta; sub `850px`, ilustrația trece sub text. Titlul închis la culoare este cel mai proeminent. Descrierea are lățime maximă și contrast bun. Acțiunea principală este roz închis, cu text alb, formă pill și săgeată; a doua acțiune duce la cele patru misiuni. Ilustrația este un PNG cu transparență stocat local în `src/assets/brand/hero-home.png` și are descriere alternativă în HTML.

### Cardurile modulelor

Carduri albe cu strat pastelat, accent superior colorat, număr mic, titlu, descriere și link de acțiune. Fiecare modul are accent distinct, dar roz și baby blue rămân culori de brand comune. Ornamentul circular este decorativ și nu poartă informație. Cardul se ridică cu maximum `5px` la hover; nu folosiți mișcare care deplasează conținutul sau elemente focalizate.

### Feedback pentru jocuri

Stilul viitoarelor stări se bazează pe tokenurile existente: succes verde, eroare roșu-roz, indiciu albastru sau lila. Mesajul include explicație textuală; contrastul, iconul și starea de focus trebuie să rămână distincte și fără animații flash.

## 7. Mișcare și stări interactive

- Tranziții pentru hover/focus: `150–180ms`, easing implicit sau `ease-out`.
- Hover pe card: ridicare până la `5px`; hover pe buton: ridicare `2px`; la apăsare revine la poziția inițială.
- Nu animați layoutul sau dimensiunile textului; folosiți transform, opacity sau culoare.
- Starea de focus tastatură: contur `3px solid #6946C6`, offset `4px`.
- `prefers-reduced-motion: reduce` oprește derularea lină și reduce tranzițiile/animațiile la minimum.
- Niciun flash, animație repetitivă obligatorie, sunet automat sau efect care întârzie navigarea.

## 8. Accesibilitate și localizare

- Textul de bază este minimum `16px`; ținte tactile minimum `44×44px`.
- Raport de contrast țintă: `4.5:1` pentru text normal și `3:1` pentru text mare și componente UI relevante.
- Nu folosiți pasteluri ca text pe alb; utilizați accentul întunecat corespunzător.
- `:focus-visible` este prezent la nivel global și nu trebuie eliminat de CSS-ul modulelor.
- Păstrați textul și pictogramele aliniate, etichete vizibile, stări anunțabile și funcționare la zoom 200%.
- Nu folosiți doar roz/albastru pentru a diferenția două opțiuni: adăugați titlu, pictogramă sau tipar.
- Toate etichetele și caracterele folosesc limba română cu diacritice.
- Fonturile și stilurile locale se livrează împreună cu aplicația; nu se fac cereri către servicii de font sau media la terți.

## 9. Organizarea CSS

- `tokens.css`: culori, fonturi, tipografie, raze, umbre, lățimi și unități reutilizabile.
- `global.css`: reset minim, corpul paginii, elemente tipografice, focus, selecție și skip-link.
- `layout.css`: shell, hero, carduri, pagini, responsive și stările de bază ale componentelor.
- `motion.css`: preferințe comune de mișcare redusă.
- CSS-ul fiecărui produs rămâne în fișierul modulului (`bones.css`, `muscles.css`, `hygiene.css`, `adaptations.css`) și folosește prefixul propriu, de exemplu `.bones-*`.
- Modulele consumă tokenurile globale; nu redefiniesc culorile de brand și nu resetează focusul.

## 10. Criterii vizuale înainte de predare

1. Verificați dimensiuni `360×800`, `768×1024`, `1366×768` și zoom 200%.
2. Confirmați lipsa scrollului orizontal și păstrarea ordinii vizuale la toate breakpoint-urile.
3. Navigați doar cu tastatura și verificați focusul la fiecare control.
4. Verificați contrastul după ce se adaugă scenele și stările reale de joc.
5. Activați `prefers-reduced-motion` și confirmați că activitățile rămân inteligibile.
6. Revizuiți ilustrațiile pentru vârsta publicului și corectitudinea biologică; paleta nu înlocuiește revizia de conținut.

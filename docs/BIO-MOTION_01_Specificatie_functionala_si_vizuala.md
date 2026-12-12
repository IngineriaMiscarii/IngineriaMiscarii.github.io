# BIO-MOTION — Specificație funcțională, pedagogică și vizuală
**Subtitlu:** Descoperă știința mișcării!  
**Versiune:** 1.0 — proiect de implementare, 12 decembrie 2026  
**Beneficiari:** elevii clasei a VII-a, disciplina Biologie  
**Context:** Toolkit cu sens – Instruire Asistată de Calculator, misiunea Competențe STEAM (accent STEM). Echipa: patru membri.  
**Document asociat:** `BIO-MOTION_02_Arhitectura_tehnica_si_ierarhia_fisierelor.md`

> Acest document definește ce trebuie construit, nu afirmă că site-ul a fost deja realizat sau testat. Este specificația actualizată conform celor patru produse asumate de echipă: oase, mușchi, igienă, adaptări. Propuneri noi sunt marcate ca atare.

## 1. Viziune și obiectiv

BIO-MOTION va fi un site educațional în limba română, accesibil fără cont, care transformă unitatea „Locomoția. Sisteme care asigură mișcarea organismelor” într-o experiență de explorare, joc și experiment virtual. Nu este o simplă prezentare de anatomie și nu este un joc în care elevul câștigă numai ghicind. Fiecare activitate explică relația dintre structură, funcție, mișcare și mediu, oferind feedback imediat și posibilitatea de a reîncerca.

Întrebarea centrală: **Cum permit oasele, mușchii și articulațiile mișcarea, cum le protejăm și cum se adaptează organismele la medii diferite?**

### 1.1. Cele patru produse

| Produs / responsabil | Titlu pe site | Obiectiv | Rezultat |
|---|---|---|---|
| P1 / S1 | Oase — Detectivul scheletului | Recunoaște, localizează și clasifică oasele | Schelet reconstruit; etichete asociate, explicații structură–funcție |
| P2 / S2 | Mușchi — Motorul corpului | Explică acțiunea coordonată a mușchilor și articulațiilor | Simulări controlate și predicții verificate |
| P3 / S3 | Igienă — Protejează-ți mișcarea | Identifică obiceiuri de protecție și răspunsuri prudente la accidentări | Decizii argumentate în scenarii |
| P4 / S4 | Adaptări — Mișcarea în natură | Compară 30 de animale în trei medii, explicând adaptările | Asocieri între organism, mișcare și structură |

### 1.2. Legătura cu unitatea din manual

| Lecție | Acoperire |
|---|---|
| L1. Locomoția. Scheletul și tipurile de oase | P1, jocurile de reconstrucție și identificare |
| L2. Structura și compoziția oaselor | P1, mini-atlas interactiv (extensie recomandată pentru acoperire curriculară) |
| L3. Tipuri de mușchi. Proprietățile mușchilor | P2, introducere interactivă și simulatoare |
| L4. Relația mușchi–oase–articulații în realizarea mișcării | P2, toate simulatoarele; legătură cu P1 |
| L5. Igiena sistemului locomotor | P3, postura, prevenție, prim ajutor |
| L6. Coordonarea organismului | P2, secvență nervoasă simplificată (extensie recomandată; nu este un al cincilea produs) |
| L7. Adaptări ale locomoției la diferite medii | P4, explorare și joc |
| Recapitulare și evaluare | Feedback pe module + recapitulare comună opțională |

### 1.3. Competențe STEAM urmărite

- **Science:** observarea și compararea structurilor biologice; explicarea relației structură–funcție.
- **Technology:** interacțiune cu modele digitale, simulare, explorare controlată; utilizare responsabilă a resurselor.
- **Engineering:** interpretarea unui sistem mecanic (pârghie, ax de rotație, acționare prin tracțiune); opțional proiectare inspirată din natură.
- **Arts:** ilustrații anatomice lizibile și consecvente, design vizual al mediilor naturale, hartă ilustrată a organismelor.
- **Mathematics:** citirea unghiului articular în grade, compararea pozițiilor și distribuției calitative a sarcinii; compararea proporțiilor și interpretarea unor rezultate. Nu se introduc calcule medicale sau forțe numerice inventate.
- **Transversal:** gândire critică, încercare–feedback–revizuire, autonomie, colaborare în perechi.

## 2. Arhitectura experienței elevului

```mermaid
flowchart TD
    H["Acasă — BIO-MOTION"] --> O["P1 Oase"]
    H --> M["P2 Mușchi"]
    H --> I["P3 Igienă"]
    H --> A["P4 Adaptări"]
    O --> O1["Construiește scheletul"]
    O --> O2["Identifică oasele"]
    O --> O3["Explorează structura"]
    M --> M1["Simulează articulații"]
    M --> M2["Coordonare și tipuri de mușchi"]
    I --> I1["Postură și coloană"]
    I --> I2["Traumatisme și trusă"]
    A --> A1["Terestru"]
    A --> A2["Acvatic"]
    A --> A3["Aerian"]
```

Ordine sugerată, fără blocarea accesului: P1 → P2 → P3 → P4. Fiecare produs poate fi folosit independent, pentru recapitulare. La finalul fiecăruia: rezultat, două idei esențiale, „Reîncearcă”, „Continuă”, „Acasă”.

### 2.1. Pagini și navigare

| Pagină | Rută propusă | Conținut |
|---|---|---|
| Acasă | `/#/` | Introducere, 4 module, progres local |
| Mini-ghid | `/#/ghid` | Cum se joacă, materiale, accesibilitate, timp |
| Recapitulare | `/#/recapitulare` | Transfer interdisciplinar (extensie recomandată) |
| Surse | `/#/surse` | Credite, licențe, autori, avertismente |
| P1 | `/#/oase` | 3 carduri de activitate |
| Joc schelet | `/#/oase/schelet` | Puzzle ilustrat |
| Joc etichete | `/#/oase/etichete` | Regiuni anatomice |
| Structură os | `/#/oase/structura` | Atlas și comparație |
| P2 | `/#/muschi` | Introducere + selector de articulații |
| Simulator | `/#/muschi/simulator` | Cot, genunchi, gleznă, umăr |
| Coordonare | `/#/muschi/coordonare` | Tipuri, proprietăți, sistem nervos |
| P3 | `/#/igiena` | Selector de teme |
| Rucsac | `/#/igiena/rucsac` | Experiment postural |
| Coloană | `/#/igiena/coloana` | Curbe, forme, comportamente |
| Traumatisme | `/#/igiena/traumatisme` | Cazuri aleatorii |
| Trusă | `/#/igiena/trusa` | Joc de decizie |
| P4 | `/#/adaptari` | Selector vizual al mediilor |
| Mediu | `/#/adaptari/terestru`, `/#/adaptari/acvatic`, `/#/adaptari/aerian` | Introducere, 10 animale |
| Joc mediu | `/#/adaptari/:mediu/joc` | Asocieri și explicații |

### 2.2. Ecranul principal (desktop)

- Header: logo BIO-MOTION, Acasă, cele patru module, Ghid, Surse. Pe telefon, meniu compact.
- Hero: ilustrație originală a unei siluete umane în mișcare, oase și mușchi sugerați; animale în plan secund. Titlu mare, subtitlu, buton „Începe explorarea” care deschide P1.
- Patru carduri mari, cu ilustrație distinctă și titlu: schelet, articulație/mușchi, rucsac și trusă, natură. Fiecare are o descriere scurtă, durată și progres.
- Indicator de progres pentru fiecare modul (nicio notă publică). Progresul rămâne pe dispozitiv dacă browserul permite.
- Footer: echipa, context academic, surse și opțiunea „Resetare progres” cu confirmare.

### 2.3. Sistem vizual

Stil propus: ilustrație 2D vectorială originală, simplificată dar corectă anatomic, cu aspect de laborator modern și energie jucăușă potrivită pentru 12–14 ani. Identitatea vizuală folosește roz pudrat și baby blue, fundaluri luminoase, forme rotunjite și accente suficient de închise pentru lizibilitate. Textul este în limba română cu diacritice. Nu reproduceți o interfață proprietară.

| Element | Paletă propusă | Motivație |
|---|---|---|
| Fundal general | #F7FBFF | alb rece, luminos |
| Text principal | #23364B | contrast și lizibilitate |
| Roz de identitate | #F28AB5; accent text #B12F68; tintă #FFF0F6 | energie, invitație la explorare |
| Baby blue | #91CEF3; accent text #20658E; tintă #EAF7FF | calm și legătura cu știința |
| P1 Oase | #20658E, baby blue | atlas și structură |
| P2 Mușchi | #B12F68, roz pudrat | energie și mișcare |
| P3 Igienă | #287568, mentă pală #EAF8F4 | grijă și prevenție |
| P4 Adaptări | #586A36, verde pal #F2F6E9 | natură |
| Corect / incorect | #20785D / #B93855, mereu cu icon și text | culoarea singură nu transmite verdictul |

Tipografie: stack local `"Trebuchet MS", system-ui, sans-serif`, fără font încărcat automat de la o terță parte; titluri 26–40 px pe pagini și hero fluid până la circa 74 px, corp 16–18 px, etichete minimum 13 px. Spațiere în multipli de 4–8 px; raze de 12–24 px; ținte tactile de minimum 44 px. Suport de la 320 px, țintă de conținut mobil 360 px, tabletă și desktop. Nicio animație cu flash, nicio derulare forțată, setare `prefers-reduced-motion` și buton „Sari peste introducere”. Fără sunete obligatorii. Specificația completă: `docs/sistem-vizual-si-stiluri.md`.

## 3. P1 — Oase: Detectivul scheletului

### 3.1. Introducere

Atlas de 2–3 minute: rolurile scheletului (susținere, protecție, mișcare, depozit mineral, formarea celulelor sangvine în măduva roșie). Schelet axial (craniu, coloană, coaste, stern) versus apendicular (centuri, membre). Butoane „Construiește”, „Etichetează”, „Structura osului”. Icon per regiune, exemplu completat și instrucțiuni vizibile.

### 3.2. Jocul 1 — Construiește scheletul

**Scop:** elevul poziționează vizual oasele principale într-o siluetă umană frontală din stânga. În dreapta se află piesele de os în ordine amestecată. Pe mobil: silueta deasupra și tava de piese dedesubt, fără a obliga elevul să deruleze în timpul unui drag.

**Ecran:** sus titlul, trei inimi, 0/N piese, mod exersare (opțional); stânga siluetă neutră cu zone țintă discret conturate; dreapta tavă cu piese individuale, fiecare accesibilă prin click/touch/keyboard. În partea inferioară: instrucțiuni, feedback, „Indiciu”, „Reîncepe”. Zona de joc SVG trebuie să rămână coerentă la redimensionare.

**Conținut minim (10–16 ținte, grupuri acolo unde simplificarea este pedagogică):**

| Piesă sau grup | Destinație | Feedback scurt |
|---|---|---|
| Craniu | cap | Protejează creierul. |
| Mandibulă | parte inferioară a craniului | Permite mișcarea maxilarului inferior. |
| Coloană vertebrală | axul trunchiului | Susține trunchiul și protejează măduva spinării. |
| Coaste | cutie toracică | Protejează organele toracelui. |
| Stern | torace anterior | Participă la formarea cutiei toracice. |
| Clavicule | centură scapulară | Leagă centura de trunchi. |
| Humerus (pereche) | brațe | Osul brațului. |
| Radius și ulna (pereche) | antebrațe | Permit mișcări ale antebrațului. |
| Oasele mâinilor | mâini | Permit mișcări fine. |
| Oasele bazinului | pelvis | Transmit sarcina spre membrele inferioare. |
| Femur (pereche) | coapse | Os lung implicat în susținere și locomoție. |
| Patela (rotula) | genunchi | Participă la mecanica genunchiului. |
| Tibie și fibulă (pereche) | gambe | Susțin și stabilizează segmentul inferior. |
| Oasele picioarelor | picioare | Sprijin și propulsie. |

Omoplații pot fi explorați în vederea posterioară a jocului 2; nu se inventează poziții vizibile frontal. Pentru grupuri/perechi, o piesă se apreciază ca o unitate; dacă se separă stânga și dreapta, se creează ID-uri și ținte distincte. Stânga/dreapta anatomică se raportează la corp, nu la observator; se indică explicit.

**Mecanică și flux obligatoriu:**

1. Jocul inițializează 3 vieți, lista amestecată și zero ținte completate. Instrucțiune: „Alege un os și așază-l în locul potrivit”.
2. Elevul selectează/trage piesa; zonele valide se evidențiază neutru.
3. Dacă ținta este corectă: piesa se fixează, nu mai este disponibilă și oferă o informație despre funcție. Progresul crește exact cu 1. Inimile nu se consumă.
4. Dacă este țintă greșită: piesa revine în tavă, se scade o singură viață, se afișează un mesaj informativ („Femurul este osul coapsei. Caută segmentul de deasupra genunchiului.”), nu doar „Greșit”.
5. Dacă elevul anulează tragerea, cade în afara țintelor sau încearcă o piesă deja completată: nu se scade viață.
6. La zero vieți, jocul se oprește. Se arată rezultatul și un indiciu; buton explicit „Începe din nou” inițializează 3 vieți, ordine nouă, schelet gol. Nu se pierde progresul altor jocuri.
7. După completarea tuturor țintelor: „Felicitări! Ai reconstruit scheletul!” cu rezultat și două idei de recapitulare. Fără efecte intermitente.
8. Se recomandă și mod de învățare fără limită de vieți, ales înainte de joc, pentru elevii care au nevoie de sprijin. Modul provocare rămâne cel cu 3 vieți.

Scriere feedback: o singură propoziție utilă la fiecare răspuns, buton de citire a detaliului. Piesele se pot selecta și apoi alege destinația; același flux funcționează cu Tab/Enter, nu doar drag.

### 3.3. Jocul 2 — Numește oasele

**Scop:** consolidarea vocabularului prin asocierea numelui osului cu o zonă precisă. Diferență față de primul joc: elevul mută etichete text, nu imagini. Se arată o regiune în detaliu și o listă de nume amestecate în stânga (pe mobil dedesubt). Liniile de ghidare indică ținte fără suprapuneri.

| Regiune | Etichete de exemplu |
|---|---|
| Cap | frontal, parietal, temporal, occipital, maxilar, mandibulă (alegeți vedere laterală adecvată) |
| Trunchi | cervicale, toracale, lombare, sacru; stern, coaste |
| Centura scapulară și membrul superior | claviculă, scapulă/omoplat, humerus, radius, ulna/cubitus, carpiene, metacarpiene, falange |
| Bazin și membrul inferior | iliac (os coxal reprezentat adecvat), femur, patelă/rotulă, tibie, fibulă/peroneu, tarsiene, metatarsiene, falange |

Pentru regiuni cu multe etichete, împărțiți în subrunde de 4–6. Sinonimele se afișează ca o singură etichetă, nu două răspunsuri concurente. 3 vieți pe rundă de regiune, reîncercare la zero, progres cumulativ al regiunilor completate. Repetarea unei regiuni nu modifică starea altora. După final: fișă vizuală cu toate denumirile.

### 3.4. Mini-atlas structura osului (recomandat)

Secțiune desenată a unui os lung cu hotspoturi: periost, compactă, spongioasă, cavitate medulară, măduvă, cartilaj articular; diafiză și epifize. Carduri pentru tipuri de oase (lungi, scurte, late, neregulate): exemple, formă și rol. Comparație calitativă colagen/minerale; nu presupune că osul este integral mineral sau fără viață. Activitate: asociază structura cu rolul și citește explicația. Nu necesită experimente chimice. 

**Criterii de acceptare P1:** identificatori unici, piese SVG corecte, nicio dublă penalizare, joc terminabil cu mouse/touch/tastatură, viață 0 blochează acțiunile, restart corect, etichete fără ambiguitate, toate regiunile validate.

## 4. P2 — Mușchi: Motorul corpului

### 4.1. Introducere

Explicare scurtă prin trei carduri: muscular striat scheletic (mișcare voluntară în multe situații), neted (organe), cardiac (inimă). Proprietăți: excitabilitate, contractilitate, extensibilitate, elasticitate. Tendonul transmite forța produsă de mușchi la os; ligamentele stabilizează articulațiile. Mușchii scheletici produc tracțiune; nu împing oasele. Articulația permite mișcarea, nu o generează singură.

### 4.2. Simulatorul articulațiilor

**Layout:** selector de articulații în stânga/sus, scena SVG în centru (oase ivory, tendoane, mușchi colorați), panou cu nume și explicații în dreapta. Controale: slider unghi, butoane „Flexie”, „Extensie” (sau perechea de mișcări adecvată), „Redă lent”, „Pauză”, „Reset”, opțional „Arată denumiri”. Indicator numeric în grade cu referință explicată.

| Articulație | Mișcare simplificată | Mușchi/grupuri exemplificate | Vedere |
|---|---|---|---|
| Cot | flexie / extensie | biceps brahial (exemplu de flexor), triceps brahial | lateral |
| Genunchi | flexie / extensie | ischiogambieri, cvadriceps | lateral |
| Gleznă | dorsiflexie / flexie plantară | tibial anterior, triceps sural | lateral |
| Umăr | abducție / adducție | deltoidul (porțiunea mijlocie), grupuri adductoare ilustrative | frontal |

Nu se pretinde că o pereche de mușchi reprezintă toți participanții sau că în orice situație antagonistul este complet inactiv; co-contracția există. Vizualizarea reprezintă un model simplificat al mișcării active. La umăr nu se folosește un model de balama exact echivalent cotului; se prezintă un singur plan.

**Animație:** articulația este pivotul; segmentul distal se rotește rigid; originea și inserția reprezentativă sunt atașate de oase; tendoanele urmăresc punctele de inserție; corpul muscular își modifică lungimea vizuală și grosimea schematică. Un slider conține unghiul de la poziția inițială; limitele scenei sunt convenții demonstrative, nu valori clinice sau sfaturi pentru mobilitatea elevului. Starea de activare se leagă de acțiunea simulată, nu exclusiv de unghi; dacă glisorul este staționar, precizați că desenul arată lungime, nu măsurarea contracției reale. Nu se introduc valori EMG, forțe sau activări procentuale fictive.

**Experiența:** elevul prezice care grup scurtează și în ce direcție se deplasează segmentul, apoi verifică folosind sliderul/butonul. Feedback: text, săgeată, evidențiere, explicarea diferenței. Fiecare articulație are cel puțin o întrebare de predicție. Exemplu pentru cot: „Când flexăm activ cotul, ce grup muscular produce tracțiunea principală în schema aceasta?” Biceps/flexori; la extensie activă, triceps/extensori.

**Componenta matematică:** compară poziții de 0°, 45°, 90° în scena cotului (definite ca unghiuri de flexie față de extensia schematică), calculează variația între două valori; nu măsura sau compara corpuri reale. Subliniază axa, pârghia și brațul mecanic. Opțional card de transfer: „Ce se întâmplă dacă punctul de tracțiune se mută în model?” fără formule biologice false.

### 4.3. Coordonarea organismului (recomandat)

Animație pe pași controlată de elev: intenție/comandă în sistemul nervos → semnal transmis către mușchi → contracție → mișcare → feedback senzorial. Exemplu: ridicarea unei cărți. O întrebare diferențiază comanda nervoasă și execuția musculară. Reflexele pot fi explicate separat, fără efectuarea de teste fizice. 

**Criterii P2:** fiecare pivot rămâne fix, inserțiile se deplasează coerent, sliderul și butoanele schimbă aceeași stare, pauza funcționează, etichetele corecte, animațiile se pot opri, feedbackul explică acțiunea, acces prin tastatură.

## 5. P3 — Elemente de igienă: Protejează-ți mișcarea

### 5.1. Principiu medical și pedagogic obligatoriu

Site-ul este pentru elevi, nu pentru stabilirea unui diagnostic sau recomandarea unui tratament personalizat. Nu arătați că purtarea rucsacului pe un umăr produce instantaneu ori sigur scolioză structurală. Poate produce solicitare asimetrică, disconfort și compensări temporare ale posturii. Scolioza idiopatică nu este atribuită posturii incorecte, alimentației sau lipsei sportului. Cifoza toracică și lordoza lombară sunt curburi fiziologice; hipercifoza și hiperlordoza desemnează accentuarea curburii. Unele probleme au cauze structurale sau multifactoriale. Nu asociați o deformare cu un obicei drept cauză diagnostică unică și nu prescrieți automat un sport pentru corectarea ei. Recomandările de kinetoterapie, exerciții sau sport în afecțiuni diagnosticate sunt individualizate de specialist. Sursele de mai jos trebuie revizuite cu profesorul.

### 5.2. Ecran de selecție

Patru carduri recomandate: „Cum porți rucsacul?”, „Înțelege coloana”, „Accident pe terenul de sport”, „Trusa de prim ajutor”. În plus, carduri scurte de prevenție: pauze de mișcare la birou, activitate fizică adecvată, încălzire, încălțăminte potrivită, alternarea pozițiilor. Ton neutru, fără a stigmatiza elevii cu dizabilități sau afecțiuni.

### 5.3. Simulator Rucsac

Personaj ilustrat văzut din spate (cu o vedere laterală opțională), coloană schematică suprapusă; rucsac lângă personaj. Elevul trage rucsacul la: umăr stâng, umăr drept, ambii umeri. Selector accesibil cu aceleași trei opțiuni. Fără rucsac = stare inițială. Greutatea poate avea categorii „ușor/încărcat”, fără afirmații numerice de forțe individualizate.

| Configurație | Vizual | Feedback |
|---|---|---|
| Fără rucsac | poziție neutră | Coloana are curburi fiziologice; oamenii nu sunt perfect simetrici. |
| Un umăr | înclinare/compensare temporară schematică; săgeți asimetrice | Sarcina este distribuită inegal și poate solicita musculatura. |
| Ambii umeri, bretele reglate | distribuție mai echilibrată | Folosește ambele bretele și reglează rucsacul aproape de corp. |
| Încărcat excesiv (opțional) | săgeată de sarcină accentuată | Elimină obiectele inutile; cere ajutor când apare disconfort. |

Animația de 250–500 ms transformă postura și săgețile, nu diagnostichează. La scoaterea rucsacului scena revine la starea neutră. Text permanent: „Model schematic al posturii în timpul purtării, nu model de diagnostic al scoliozei.” Întrebare finală: „Ce alegere distribuie mai echilibrat sarcina și de ce?”

### 5.4. Jocul Coloana

Cadrul 1: patru carduri de comparație, cu vedere din spate **și** laterală: coloană cu curburi fiziologice, scolioză (deviere laterală tridimensională), hipercifoză, hiperlordoză. Elevul potrivește întâi descrierea vizuală cu cardul corect, fără a diagnostica oameni reali.

Cadrul 2: comportamente și prevenție. Se potrivește fiecare situație cotidiană cu o îmbunătățire, nu cu o boală inevitabilă:

| Situație | Alegere sănătoasă | Explicație |
|---|---|---|
| Rucsacul pe un umăr | Ambele bretele ajustate | Reducerea încărcării asimetrice. |
| Mult timp în aceeași poziție | Pauze regulate și schimbarea poziției | Confort și reducerea solicitării prelungite. |
| Încălțăminte incomodă | Încălțăminte adecvată activității | Sprijin și confort. |
| Durere persistentă/deformare observată | Vorbește cu adultul și consultă personal medical | Necesită evaluare, nu autodiagnostic. |

Cadrul 3: activități fizice generale și rolul specialistului. Înotul, mersul, sportul adecvat și exercițiile pot avea beneficii generale, dar nu sunt tratament universal pentru fiecare curbură. Cardul de alegere pentru o afecțiune confirmată: „evaluare și plan individualizat de specialist”. Indicați diferența între prevenția disconfortului și tratament.

### 5.5. Traumatisme și Trusa de prim ajutor

Cele două activități folosesc aceleași cazuri și ilustrații coerente, dar răspund unor obiective diferite: prima identifică noțiunile (entorsă: leziune ligamentară; luxație: deplasarea suprafețelor articulare; fractură: discontinuitate osoasă), a doua alege decizii sigure. Diagnosticul fictiv este furnizat în textul scenariului; nu cere elevului să diferențieze o fractură de o entorsă numai după aspect. Real, pot fi necesare consultul și imagistica.

**Ecran:** teren de sport ilustrat, coleg accidentat, detaliu schematic al piciorului/gleznei/genunchiului; alege aleatoriu unul dintre cele trei cazuri, fără repetiție până la epuizarea lor. Evitați reprezentări grafice înfricoșătoare. Buton „Caz nou”, explicație și 6 obiecte reprezentate prin imagini cu etichete:
1. compresă rece învelită într-un prosop;
2. fașă elastică;
3. atelă improvizată / suport moale (distingeți între suport și manevră);
4. unguent încălzitor;
5. telefon pentru a solicita ajutor (numărul 112 în urgențe);
6. bandaj excesiv de strâns.

**Regulă universală:** elevul oprește activitatea, anunță un adult/profesor, nu pune greutate pe membrul afectat, nu forțează sau îndreaptă membrul. Scenariul explică gradul de urgență. Jocul fixează acțiunile obligatorii înainte de alegerea obiectelor. Telefonul este un obiect virtual, nu inițiază apel real.

| Caz fictiv, cu context precizat | Acțiuni potrivite în simulare | Acțiuni nepotrivite |
|---|---|---|
| Entorsă ușoară, deja evaluată în scenariu, fără semne alarmante | Repaus/protecție, rece învelit cu ajutorul adultului; fașă doar dacă adultul știe să aplice corect și fără strângere | Căldură, masaj, reluarea forțată a sportului, bandaj strâns |
| Suspiciune de luxație, deformare și durere semnificativă | Cheamă adultul; menține poziția găsită și susține fără manipulare; solicită asistență urgentă (112 când situația impune) | Repoziționare, tragere, masaj, strângere |
| Suspiciune de fractură închisă, durere severă și deformare, membru ce nu poate fi folosit | Cheamă adultul și ajutor medical urgent; suport moale fără forțare; apel 112 în situația de urgență descrisă | Îndreptarea osului, mers forțat, bandaj strâns, aplicarea unei atele rigide de către elev neinstruit |

Important: nu impuneți artificial „exact trei obiecte” când conduita depinde de context. Se poate selecta 2–3 în scenariile proiectate pentru acel număr, dar validarea trebuie să respecte seturile de răspunsuri definite și condițiile (obligatoriu / opțional cu adult / nepotrivit). Un obiect util unui adult instruit nu devine automat obligația copilului. La semne alarmante sau incertitudine, adultul solicită evaluare urgentă; jocul nu folosește numerele britanice din surse, ci 112 pentru România. Nu se recomandă medicamente.

**Flux:** elevul bifează sau mută obiecte într-o trusă; confirmă; primește explicație pentru fiecare obiect selectat și fiecare opțiune obligatorie omisă. Dacă alege o acțiune periculoasă, se explică imediat de ce și se oferă reîncercare; nu se simulează daune fizice sau „moarte”. Jocul nu folosește vieți pentru decizii medicale. În final, „Ai identificat cum să ceri ajutor și să protejezi colegul” după corectare.

**Criterii P3:** text verificat din surse autorizate; rucsacul nu este prezentat drept cauză a scoliozei; curburile normale sunt diferențiate de cele accentuate; nicio autodiagnoză; nicio manevră de reducere/îndreptare; 112 doar în contexte motivate; toate ramurile testate; feedback clar, non-punitiv; validare de profesor/specialist înainte de distribuire.

## 6. P4 — Adaptarea la mediile de viață: Mișcarea în natură

### 6.1. Intrare și tranziții

Pagina inițială ilustrează o secțiune de peisaj în trei straturi: cer în partea de sus, teren la mijloc, apă în partea de jos. Trei butoane mari (Aerian, Terestru, Acvatic). Când un mediu este ales:

- Terestru: camera virtuală rămâne în planul central și fundalul se apropie ușor.
- Acvatic: perspectiva pare să coboare sub apă, cu un strat de lumină și bule discrete.
- Aerian: perspectiva urcă spre cer, fundal cu nori și siluete de zburătoare.
- Durata propusă: 600–900 ms, o singură animație, fără flash; buton de oprire/sărire și alternativă crossfade sau trecere instantanee pentru mișcare redusă. Nu se blochează navigarea, nu se folosește scrollul paginii ca joc.
- Starea URL indică mediul; după reîncărcare se deschide mediul respectiv fără animație obligatorie.

### 6.2. Introducere în mediu

2–3 carduri scurte, explicând ce provocări impune mediul: sprijin și frecare pe uscat; rezistență și flotabilitate în apă; portanță și control în aer. Nu afirmați că toate animalele se deplasează exclusiv într-un singur mediu. Clasificarea este după locomoția exemplificată. Fundalurile nu sunt hărți biogeografice, iar speciile dintr-un mediu nu sunt sugerate ca provenind toate din același habitat.

### 6.3. Atlas propus: 30 reprezentanți

Pentru fiecare: imagine originală/licențiată, nume, mișcare exemplificată, adaptarea-cheie, explicație și sursă verificată la implementare. Datele de mai jos sunt schema editorială; înainte de publicare documentați fiecare specie din surse zoologice sau manuale și verificați desenul. Evitați enunțurile absolute.

#### Terestru

| Animal | Tip de locomoție exemplificat | Adaptare-cheie |
|---|---|---|
| Ghepard | alergare rapidă | coloană flexibilă, membre lungi |
| Cangur | salturi | membre posterioare puternice, coadă de echilibru |
| Cal | mers și galop | membre alungite, copite |
| Elefant | mers | membre robuste pentru susținerea masei |
| Șarpe | târâre undulatorie | musculatură axială, solzi ventrali |
| Șopârlă | mers/alergare | membre și coadă ce pot contribui la echilibru |
| Iepure | salturi | membre posterioare lungi și puternice |
| Râmă | deplasare peristaltică | mușchi circulari/longitudinali și cheți |
| Furnică | mers | șase picioare articulate, exoschelet |
| Melc terestru | alunecare | picior muscular și mucus |

#### Acvatic

| Animal | Tip de locomoție exemplificat | Adaptare-cheie |
|---|---|---|
| Rechin | înot prin ondularea corpului/cozii | corp hidrodinamic și înotătoare |
| Delfin | înot cu mișcări verticale ale cozii | coadă cu lobi orizontali |
| Broască țestoasă marină | înot | membre anterioare transformate în înotătoare |
| Pinguin | înot sub apă | aripi adaptate propulsiei acvatice |
| Calmar | propulsie cu jet | expulzarea apei prin sifon |
| Meduză | pulsarea umbrelei | contracții ale umbrelei |
| Caracatiță | deplasare cu brațele/jet | brațe flexibile și sifon |
| Focă adevărată (Phocidae) | înot | corp alungit și membre adaptate înotului |
| Cal de mare | înot lent | înotătoare dorsală cu mișcări rapide |
| Crab | mers pe substrat | picioare articulate |

#### Aerian

| Animal | Tip de locomoție exemplificat | Adaptare-cheie |
|---|---|---|
| Acvilă | planare | aripi largi pentru portanță |
| Colibri | zbor staționar | bătăi rapide și cinematica aripilor |
| Rândunică | zbor activ agil | aripi alungite, coadă bifurcată |
| Liliac | zbor activ | membrană susținută de degete alungite |
| Fluture | zbor activ | două perechi de aripi cu solzi |
| Libelulă | zbor manevrabil | două perechi de aripi controlabile |
| Albină | zbor activ | două perechi de aripi cuplate în zbor |
| Bufniță | zbor silențios | pene specializate care reduc zgomotul |
| Albatros | planare dinamică | aripi lungi, exploatarea vântului |
| Veveriță zburătoare | planare, nu zbor activ | membrană cutanată între membre |

### 6.4. Interacțiunea principală

Atlas cu 10 carduri (5×2 desktop, 2×5 mobil, fluid). Elevul poate explora orice animal; cardul deschide ilustrație, mișcare, adaptare și motiv. Jocul începe prin buton după explorare.

**Modul joc:** 10 animale per mediu, organizate în două runde de câte 5 pentru reducerea încărcării. Pentru fiecare animal, elevul potrivește A) mișcarea exemplificată și B) adaptarea. Tipurile de mișcare pot fi reutilizabile (mai multe animale înoată/zboară), deci nu eliminați automat o categorie când este folosită o dată. Permiteți răspunsuri alternative corecte documentate sau formulați întrebarea cu „în exemplul din atlas”. Adaptările pot fi similare; folosiți descrieri suficient de specifice, evitați ghicitul. Asocieri prin drag, click și tastatură.

După fiecare răspuns: imagine/text de confirmare și relația „structură → funcție → mediu”. La răspuns greșit, indiciu și reîncercare. Recomandarea este mod fără vieți sau opțional 3 vieți, separat de evaluarea formativă. Feedbackul este mai important decât scorul rapid. La final: X/10 animale, X/20 asocieri corecte, puncte de recapitulare; scorul de finalizat cu corectare este distinct de încercările inițiale.

Provocare STEM de transfer (opțional): „Imaginează un dispozitiv inspirat de înotătoarele unui animal sau de aripile unei păsări. Explică legătura dintre formă și funcție.” Nu se solicită date personale sau încărcare de fișiere.

**Criterii P4:** toate mediile deschise, 10 animale valide în fiecare, tranziții întreruptibile, două runde, categorii care se pot repeta, feedback pentru ambele asocieri, nu se blochează navigarea, accesibilitate la mișcare redusă.

## 7. Reguli comune de joc, feedback, progres

- P1: trei vieți per joc/rundă; progres numeric; restart local. P2: simulare și predicții; fără vieți. P3: feedback non-punitiv. P4: asocieri, scor și reîncercare. Nicio obligație de a termina toate modulele.
- Verificările folosesc ID-uri stabile, nu coordonate pixel-perfect sau text tradus. Ținte în SVG cu toleranțe și selectare explicită, nu doar suprapunere vizuală. 
- O singură acțiune de confirmare produce un singur verdict; fără penalizări la anulare sau scroll.
- La greșeală: indicație scurtă, nu ironie; la succes: mesaj textual și icon. Nu folosiți scor ca notă școlară.
- Păstrați progresul local la finalul activității, nu toate acțiunile și nu identitatea elevului. Afișați „Progresul este salvat numai pe acest dispozitiv” și opțiune resetare confirmată. În navigare dintr-un joc incomplet, întrebați dacă e cazul dacă elevul chiar vrea să părăsească runda; nu îl blocați.
- Fără clasamente publice, autentificare, formulare cu date de sănătate, profilare, reclamă, telemetrie sau media de la terți încărcată automat.
- Timp propus: P1 25–35 min, P2 20–30 min, P3 25–35 min, P4 30–45 min, aproximativ 100–145 min (4 sesiuni). Nu impuneți limită de timp.

## 8. Mini-ghid, accesibilitate și evaluare

Ghidul site-ului se adresează elevului: „Alege modulul, citește instrucțiunea, încearcă, verifică explicația. Poți reveni oricând.” Necesare: browser pe telefon, tabletă sau computer, internet la prima încărcare; tastatură/mouse sau touch. Nu promiteți offline complet fără implementare; furnizați alternativă tipăribilă după elaborarea materialelor.

Criterii: navigare cu Tab, focus vizibil, butoane semantice, etichete, feedback anunțat discret prin aria-live, descrieri text pentru ilustrații, alternative pentru drag și animație redusă, zoom 200%, text lizibil, testare reală pe mobil și desktop. Fără flash și animații repetitive nedorite.

Evaluare formativă: 1) activitate de diagnostic (opțional, 4 întrebări), 2) feedback continuu, 3) recapitulare finală opțională ca pagină comună, nu al cincilea produs individual. Exemple de transfer: „De ce un mușchi nu împinge osul?”, „Cum reducem solicitarea rucsacului?”, „Cum ajută forma corpului unui pește la înot?”. Evidențiați diferența dintre recunoașterea denumirilor și explicarea mecanismului.

## 9. Echipa, integrare și documentarea IAC

- S1 — proprietar P1: seturi de oase, vectori anatomici, puzzle, etichete, atlas.
- S2 — proprietar P2: rig-uri SVG anatomice, modele de mișcare, explicații, coordonare.
- S3 — proprietar P3: ilustrații posturale și scenarii, feedback, verificare medicală.
- S4 — proprietar P4: scene de mediu, catalog 30 animale, asocieri, tranziții.
- Responsabilitate comună: shell, design tokens, accesibilitate, mini-ghid, surse, testare, documentare. Fiecare are o piesă identificabilă și 2–3 dovezi proprii.
- Connect: discuții reale cu colegi/profesor/elevi (dacă este posibil cu acordul profesorului), fără a inventa feedback; consemnați întrebarea, ce ați înțeles și efectul asupra produsului.
- Reflect: comparați site static informativ cu interactiv, discutați alternative, dificultăți și decizii; faptul că nevoia de înțelegere este presupusă rămâne explicit până la confirmare.
- Affect: testați prototipul, notați versiunea, rolul testerului, utilizat versus doar consultat, probleme și modificări. Nu declarați eficiența pentru elevi dacă au testat numai colegii.
- Distribuție: un link HTTPS și cod QR către site, verificate după publicare; mini-ghid; credite. Predare conform fișei IAC: 6 ianuarie 2027, dacă termenul nu se modifică.

### 9.1. Priorități de implementare

**MVP obligatoriu:** pagina Acasă, patru module și toate jocurile descrise de echipă (P1 două jocuri; P2 simulator cel puțin cot/genunchi/gleznă/umăr; P3 rucsac/coloană/traumatisme/trusă; P4 3 medii × 10 animale și joc), instrucțiuni, navigare, feedback, surse, mobil și tastatură. Structura și coordonarea sunt extensii recomandate pentru acoperirea L2/L6; implementați-le ca mini-pagini simple înainte de predare dacă doriți acoperirea integrală. Recapitularea comună și opțiunile vizuale avansate pot fi adăugate după stabilizarea jocurilor.

Ordine: scheletul aplicației și un prototip pe fiecare modul → validare date/ilustrații → jocuri complete → integrare → testare → revizuire → publicare. Nu cheltuiți primele zile pe efectele cinematografice; prioritatea este corectitudinea și funcționalitatea.

## 10. Surse de verificare

Context: tematica IAC 2026–2027 și fișa Connect–Reflect–Affect furnizate echipei; unitatea IV din cuprinsul manualului furnizat (pp. 66–82; completați metadatele manualului la implementare). Aceste documente nu trebuie publicate ca atare fără permisiune.

Surse medicale consultate pentru corectarea specificației (12.12.2026):
- NHS, [Scoliosis](https://www.nhs.uk/conditions/scoliosis/) — cauze și distincții.
- NHS, [Kyphosis](https://www.nhs.uk/conditions/kyphosis/) — forme posturale și structurale.
- American Academy of Pediatrics, [School Backpack Safety](https://www.healthychildren.org/English/safety-prevention/at-play/Pages/backpack-safety.aspx) — rucsac, distribuție, disconfort.
- NHS, [Sprains and strains](https://www.nhs.uk/conditions/sprains-and-strains/) — protecție, rece învelit, compresie prudentă, semne de alarmă.
- British Red Cross, [Broken bones and fractures](https://www.redcross.org.uk/first-aid/learn-first-aid/broken-bone) — susținere fără manipulare, incertitudinea diagnosticului.
- Comisia Europeană, [112 — numărul de urgență al UE](https://digital-strategy.ec.europa.eu/ro/policies/112).
- MDN, [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) — alternativa pentru animații.

În produsul final, fiecare fișă/animație trebuie să aibă referințe specifice și credite pentru ilustrații; verificați manualul, surse anatomice și zoologice. Nicio ilustrație copiată din manual fără permisiune. Conținutul final de prim ajutor trebuie validat cu un cadru competent înainte de publicare.

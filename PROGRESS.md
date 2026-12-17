# Progrés

Actualització: 16 de desembre de 2026, vespre.

## Completat en aquesta sessió

- Versió estable local 0.2.1, amb 0.2.0 conservada. `npm --prefix frontend run study` a `http://localhost:4178/`. Desenvolupament al port 5178 i publicació local a carpetes versionades. No hi havia repositori Git a l’arrel; cap desplegament públic.
- Separació dels cinc estats editorials i de la verificació normativa. La publicació només inclou les referències seleccionades. Indicadors de desenvolupament i progrés personal, cercador, favorits, notes, últim accés, resolucions, repàs espaiat, historial, novetats i cinc modalitats de simulacre o repàs. Es manté la fórmula i les reserves no sumen.
- IndexedDB, esquema 2: migració dels identificadors i respostes antigues, diari temporal a `localStorage`, protecció contra escriptures desfasades, exportació, importació confirmada, còpia manual i recuperació de l’estat previ.
- T19 parcial: `t19-l01-xarxa-escomesa`, primera lliçó amb 10 preguntes, 5 targetes i exercici. Les quatre preguntes locals tenen verificació parcial. El canvi reglamentari anunciat el 4/12/2026 és una aprovació inicial. Totals: 19 temes amb contingut (18 complets), 103 lliçons, 1.390 preguntes, 1.370 aptes per als simulacres, 562 targetes i 103 exercicis. No s’han regenerat els temes anteriors.

## Fitxers d’aquesta sessió

- `frontend/{package.json,package-lock.json,vite.config.ts,index.html,study.mjs,release.mjs}`, `frontend/src/{App.tsx,Study.tsx,index.css,vite-env.d.ts,content/,exam/,progress/}`, `frontend/tests/components.test.mjs`.
- `scripts/{publication.mjs,validate_content.mjs,test_study.py}`, `datasets/{syllabus,review,updates}.json`, `content/especific/tema-19/`, `question-bank/especific/tema-19/`, `flashcards/especific/tema-19/`.
- `.gitignore`, `README.md`, `PROGRESS.md`, `COVERAGE.md`, `ROADMAP.md`, `ERRATA.md` i `SOURCES.md`.

## Comprovacions de la versió d’estudi

- `node scripts/validate_content.mjs`, `node scripts/test_score.mjs` (7 casos), proves territorials Python (4), proves de frontend (38), TypeScript, Vite i diagnòstics de l’editor correctes. No hi ha cap ordre de lint al paquet. Avís no bloquejant de fragments de més de 500 kB.
- `scripts/test_study.py`, Chrome amb perfil temporal: arrencada local, els 40 temes (primera lliçó de cada tema publicat i pàgines pendents), test, acumulatiu, exercici, solució, notes, favorits, cerca, targetes, simulacre, historial, reinici de servidor i navegador, exportació, importació amb cancel·lació i confirmació, còpia anterior i manual, comprovació d’amplada de quatre pantalles a 360 px. Cap error de consola en aquest recorregut. `PREVIOUS=0.2.0 CANDIDATE=1` ha conservat marques i notes en incorporar la lliçó 19.
- Incidències corregides: el port de Vite habitual estava ocupat per una altra aplicació i una navegació immediata podia interrompre l’últim desament de targeta. No s’han aturat serveis aliens. El canvi de port implica un origen diferent: per traslladar progrés antic, vegeu `README.md`.

## Sessió anterior: temes 13–18

- Annex C1-04, temes 13–18 contrastats amb `source-documents/Bases.pdf`. Afegides 38 lliçons (32 subtemes i 6 fitxes), 500 preguntes (320 individuals i 180 acumulades), 190 targetes i 38 exercicis amb solució. Cada fitxa té cinc targetes pròpies i un únic banc de 30 preguntes. No s’han regenerat els temes 1–12 ni s’ha canviat l’esquema del progrés.
- T13: nou lliçons i fitxa. Capitalitat comarcal confirmada. Atles Leaflet local amb 11 polígons, 989 fitxes de vies i espais (928 traces) i 347 equipaments seleccionats (346 punts). Cerca, capes, filtres, fitxa, origen, examen de vuit preguntes de mapa addicionals i pràctica professional amb tres avisos ficticis.
- T14: cinc lliçons i fitxa; deu laboratoris SVG d’Ohm, potència, energia, sèrie, paral·lel, mixt, Joule, conversions, CA i mesures. T15: cinc lliçons i fitxa amb esquemes d’identificació i REBT, incloses les sobretensions.
- T16: cinc lliçons i fitxa; càlculs d’il·luminància, consum i estalvi. T17 i T18: quatre lliçons i fitxa cadascun, quatre casos d’avaries i quatre de connectivitat. Tot el treball pràctic és virtual.

## Fitxers nous o modificats

- `content/especific/`, `question-bank/especific/` i `flashcards/especific/`, temes 13 a 18, i `datasets/syllabus.json`.
- `source-documents/territori/`, `datasets/territori/`, `scripts/territori.py`, `scripts/requirements-territori.txt`, `scripts/test_territori.py`, `scripts/validate_content.mjs`.
- `frontend/package.json`, `frontend/package-lock.json`, `frontend/src/App.tsx`, `frontend/src/index.css`, `frontend/src/atlas/`, `frontend/src/t14/`, `frontend/src/t16/`, `frontend/src/t17/`, `frontend/src/t18/`, `frontend/tests/components.test.mjs`.
- `PROGRESS.md`, `COVERAGE.md`, `SOURCES.md`, `ERRATA.md` i `ROADMAP.md`.

## Sessió anterior

- Tema 8 redactat: cinc lliçons, 70 preguntes i 25 flashcards. La Llei 29/2010 inclou l'Ajuntament. El Decret 76/2020, no. El registre i la notificació es remeten al tema 7.
- Tema 9 redactat: cinc lliçons, 70 preguntes i 25 flashcards. La Llei 19/2014 inclou l'ens local. L'article 23 català i l'article 15 estatal no es fusionen.
- Tema 10 redactat: vuit lliçons, 100 preguntes i 40 flashcards. Font: text refós de l'Estatut bàsic de l'empleat públic, BOE-A-2015-11719. L'actualització publicada el 25/11/2026 és en vigor des del 26/11/2026 i modifica l'article 49. No se'n transcriuen les durades. Cap import salarial és real.
- Tema 11 redactat: cinc lliçons, 70 preguntes i 25 flashcards. Fonts: Reial decret legislatiu 2/2004, Reial decret 500/1990 i Ordre EHA/3565/2008, amb l'Ordre HAP/419/2014. Cap import del pressupost de Mataró. El títol d'una reparació no tanca el capítol.
- Tema 12 redactat: cinc lliçons, 70 preguntes i 25 flashcards. Font: Llei 17/2015, capítols I a III. Consolidat en vigor des del 18/03/2023. La disposició transitòria primera s'ha llegit al castellà del BOE. El pla i el conveni de Mataró no s'han oberts.
- Correcció puntual, amb els mateixos identificadors, de les preguntes del padró (`t03-ac-q04`, `t03-ac-q08`, `t03-ac-q12`, `t03-ac-q27`) i de la composició del Parlament (`t05-ac-q08`, `t05-ac-q25`, `t05-ac-q30`). També les fitxes i la flashcard del padró.
- Els exemples dels temes 8 a 10 són de manteniment d'edificis, instal·lacions, equipaments i via pública. L'annex és el C1-04.
- El validador comprova que cada test acumulat i cada fitxa tinguin 30 preguntes i que l'explicació de les incorrectes no inclogui la clau correcta. Aquesta comprovació és estructural.

## Completat abans

- Temes 1 a 7, amb fitxa i test acumulat de trenta preguntes cadascun.

## Pendent

- Lleis orgàniques no obertes i text castellà oficial dels fonaments 59 i 61.
- Tornar a obrir el PDF del ROM per a l'article 71.3.d.
- Nombre de comissaris, advocats generals i Estatut del Tribunal.
- Llei 40/2015, esquemes nacionals, Llei 6/2020, catàleg de l'AOC i seu electrònica municipal.
- Completar el tema 19 i redactar els temes 20 a 40.
- Modificació de les bases generals de l'1 de desembre de 2022.
- Tallers dels blocs següents, supòsits globals, col·leccions fixes de simulacres i substitució per anul·lació. Revisió visual i accessibilitat en dispositius reals.

## Fonts consultades avui

- T13: Ajuntament de Mataró, cartografia, portal de dades obertes i estudi ambiental del pla de mobilitat; Idescat i capacitats WMS de l’ICGC. Registre detallat: `datasets/territori/fonts.json`.
- T14–18: NIST, OpenStax, manuals d’electricitat, BOE (REBT i normativa aplicable), INSST, CTE, Generalitat, EIA, FOA, Cisco, IBM i RFC. Referències i límits de les lectures a `SOURCES.md` i a les lliçons.
- Llei 29/2010, consolidat BOE-A-2010-13843. Decret 76/2020, articles 1 a 3. Reial decret 203/2021, articles 1 i 2. Llei 39/2015, articles 9 a 12, 17, 26 i 27.
- Llei 19/2014, BOE-A-2015-470. Llei 19/2013, articles 2, 15 i 16. Reglament (UE) 2016/679, considerant 26 i article 4. Llei orgànica 3/2018, articles 1 i 2.
- El portal jurídic no ha retornat el cos català consolidat de la Llei 29/2010. La Llei 19/2014 s'ha llegit al consolidat castellà del BOE.

## Comprovacions anteriors (fins al tema 18)

- `node scripts/validate_content.mjs` i `node scripts/test_score.mjs` després d’integrar cada tema: 102 lliçons, 1.380 preguntes, 557 targetes, 40 temes registrats, 7 casos de puntuació correctes. Identificadors únics de lliçons, preguntes i targetes. La validació estructural no és una revisió jurídica ni una certificació de cada resposta.
- `python -B scripts/test_territori.py`: quatre proves superades (empremtes, punts, cens, exercicis i associacions del banc). Importació local reproduïble segons `SOURCES.md`.
- `npm --prefix frontend test`: 34 proves superades (27 unitàries i 7 de components, amb DOM simulat, etiquetes, Leaflet i IndexedDB aïllada). S’ha simulat una amplada de 320 px, sense comprovar el disseny en navegador ni certificar l’accessibilitat.
- `npm --prefix frontend run build`: TypeScript i Vite correctes. Sense errors al diagnòstic de l’editor.

## Errors detectats

Fitxers municipals: 62 fitxes de directori sense geometria utilitzable, un registre sense nom llarg exclòs i dos duplicats retirats. WFS consultat no disponible. Vegeu `ERRATA.md`. Corregits enunciats repetits durant l’elaboració del T13. Vite avisa de fragments de més de 500 kB; npm informa de quatre avisos de dependències (dos baixos i dos moderats). Node 23 avisa que l’eliminació de tipus a les proves és experimental.

Cap correcció silenciosa de cites. L'article 3.b continua parlant d'incapacitació. El ROM 71.3.d no s'ha tornat a llegir. Els esquemes nacionals no s'han obert.

## Verificació pendent

Lleis orgàniques de la Constitució, castellà oficial dels fonaments 59 i 61, ROM 71.3.d, comissaris, Llei 40/2015, resta del Reglament i de la Llei orgànica 3/2018, llei catalana de funció pública, imports retributius de la llei de pressupostos, edat de jubilació del règim aplicable a la plaça, pressupost i bases d'execució de Mataró, Llei orgànica 2/2012 sencera, Llei de contractes, Llei 5/2008 i pla d'igualtat de Mataró.

## Següent tasca

Tema 19, lliçó 2: cabal, pressió i pèrdues de càrrega. Contrastar les unitats i les condicions de subministrament del DB HS 4 abans de redactar els exemples. Preparar després la fitxa i el test acumulatiu de 30 preguntes. Revisar el reglament d’aigua quan hi hagi publicació definitiva.

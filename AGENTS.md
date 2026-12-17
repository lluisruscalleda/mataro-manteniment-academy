# AGENTS.md — Acadèmia de Manteniment de Mataró

Normes de treball per a qualsevol sessió en aquest repositori. La convocatòria és la de tècnic especialista de manteniment, subgrup C1, annex C1-04, codi 48, Servei de Manteniment, Ajuntament de Mataró, expedient 2026/000036705.

## Idioma i rigor

- Interfície, lliçons, preguntes i documentació en català.
- La terminologia tècnica anglesa habitual es manté i s'explica la primera vegada (`LED`, `PoE`, `COP`, `GMAO`).
- Separa obligació legal, recomanació tècnica, bona pràctica, valor orientatiu, hipòtesi d'un exercici i ampliació pedagògica.
- No inventis articles, terminis, freqüències d'inspecció, percentatges, adreces, coordenades ni resultats de càlcul.
- Si una dada no s'ha pogut obrir a la font oficial, marca-la pendent de verificació. Les discrepàncies dels apunts es documenten a `ERRATA.md`, no es corregeixen en silenci.
- Els exercicis són simulacions. No ensenyis a intervenir instal·lacions en tensió, a forçar panys, a entrar en espais confinats ni a fer treballs en altura reals.

## Fonts

1. Bases específiques (`source-documents/Bases.pdf`) i bases generals ordinàries (`source-documents/BGRALS-ple-2022-04-07.pdf`), amb la reserva de la modificació de 2022 explicada a `ERRATA.md`.
2. Legislació i normativa tècnica oficial.
3. Documentació de l'Ajuntament de Mataró.
4. Apunts ODT, només com a material de partida.
5. Guies d'organismes públics i manuals fiables.

No generis preguntes d'examen a partir de l'apunts de contractació administrativa. No tractis el pressupost municipal (tema 11) i el pressupost d'obra (tema 34) com si fossin el mateix.

## Temari

- Oficial: general 1-11 i específic 12-40, amb els enunciats literals de `datasets/syllabus.json`.
- Blocs pedagògics de la interfície: 1-12, 13, 14-18, 19-24, 25-28, 29-31, 32-34, 35-39, 40.
- Cada tema es divideix en lliçons. Una lliçó no es marca feta si només en té el títol.

Cada lliçó porta els apartats `## A.` a `## J.` definits a l'encàrrec del curs: objectius, introducció, teoria, visuals, aplicació al lloc, exemple resolt, exercici, test, preguntes obertes i resum. Els blocs `:::hint`, `:::solution`, `:::model-answer` i `:::callout-info` / `warning` / `legal` han de quedar ocults o destacats a la interfície.

Cada subtema: mínim 10 preguntes, quatre opcions, una de correcta, explicació de totes les opcions, dificultat (orientativament 30 % bàsic, 40 % intermedi, 30 % avançat) i font. Cada tema, quan estigui desenvolupat: test acumulatiu d'almenys 30 preguntes, fitxa de repàs i mínim 5 flashcards per lliçó.

## Prova teòrica

Implementació de preparació, amb el matís de `ERRATA.md`: 20 preguntes puntuables, 2 de reserva que no puntuen alhora, màxim 10, mínim 5, `Q = (A - E/4) × P / N` amb N = 20. En blanc o resposta múltiple: no compta. No imposis una durada oficial.

## Arquitectura

El contingut viu fora del codi: `content/`, `question-bank/`, `flashcards/`, `practical-cases/`, `exams/`, `datasets/`. El frontend només el llegeix. Persistència local del progrés, amb exportació JSON. Sense claus d'API i sense generar les preguntes en el moment d'estudiar.

Després de cada unitat de contingut: actualitza `PROGRESS.md` i `COVERAGE.md`, i executa `node scripts/validate_content.mjs`.

## Què no es dona per tancat

Consulta `PROGRESS.md`. El projecte no està complet mentre la matriu de cobertura no tingui els 40 temes amb teoria, preguntes, exercicis i normativa verificada.


## Protocol d'execució eficient

- Treballa de manera autònoma i silenciosa.
- No narris les accions intermèdies ni anunciïs cada pas.
- No mostris diffs, fragments de codi modificats ni continguts complets dels fitxers, llevat que sigui imprescindible.
- Agrupa les modificacions i operacions relacionades sempre que sigui possible.
- Evita lectures repetides de fitxers que no hagin canviat.
- Evita consultes, comprovacions i execucions redundants.
- Minimitza les sortides de terminal i els missatges intermedis.
- Executa les validacions conjuntament al final de cada bloc de treball coherent.
- No interrompis l'execució excepte davant d'un bloqueig real o una decisió crítica.
- Optimitza el consum de tokens, les crides a eines i les operacions d'entrada/sortida, sense comprometre la qualitat.
- Presenta únicament un resum final concís amb els resultats, les validacions, les incidències i les tasques pendents.
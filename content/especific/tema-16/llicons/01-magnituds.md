---
id: t16-l01-magnituds
topic: 16
scope: specific
title: "De la font a la mirada: magnituds fotomètriques"
officialFragment: "Il·luminació. Conceptes bàsics de luminotècnia, il·luminació d'interiors."
estimatedMinutes: 45
difficulty: basic
status: redactada
sources:
  - "INSHT (INSST), Iluminación en el puesto de trabajo (2015), §§ 2.1–2.5, p. 5–12: magnituds i contrast · https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=5"
  - "INSHT (INSST), Iluminación en el puesto de trabajo (2015), § 3, p. 12–13: distància i cosinus · https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=12"
  - "INSHT (INSST), Iluminación en el puesto de trabajo (2015), p. 32–38: mesures i enlluernament · https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=32"
  - "RD 1890/2008, Reglament, art. 3.2, 3.3 i 3.21–22: eficàcia, flux i uniformitats · https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#a3"
---

# De la font a la mirada: magnituds fotomètriques

:::callout-info
**C1-04 · Tema 16.** Nucli oficial: conceptes bàsics de luminotècnia. Ampliació de càlcul: angle sòlid, projecció i incidència obliqua. Tots els casos són ficticis i es resolen només sobre paper, sense manipular instal·lacions.
:::

## A. Objectius d'aprenentatge

- Escollir la magnitud segons què es vol descriure.
- Interpretar lm, cd, lx i cd/m².
- Separar un valor puntual d’una mitjana i justificar les simplificacions.

## B. Introducció des de zero

Una font envia llum en diferents direccions. Una part arriba al paper; només una fracció de la llum reflectida arriba a qui el llegeix. L’etiqueta de la font, el full i l’ull corresponen a preguntes diferents. Una làmina negra i una blanca poden rebre la mateixa llum i semblar molt diferents.

## C. Teoria completa

### Quina quantitat, cap on i sobre què?

El **flux lluminós Φ**, en lúmens (lm), quantifica la potència radiant ponderada segons la sensibilitat visual humana de referència. No és la potència elèctrica absorbida en watts (W). La **intensitat lluminosa I** descriu com es reparteix el flux per direccions. Una corba fotomètrica permet llegir-la en una direcció concreta. Si indica cd per mil lúmens, no són encara candeles absolutes.

**Ampliació.** Dins d’un con, `I mitjana = Φcon / Ω`. Φcon és el flux del con (lm), Ω el seu angle sòlid positiu (estereoradiants, sr), una mesura de l’obertura a l’espai. El resultat és en candeles (cd, equivalents a lm/sr). Amb 300 lm dins de 0,5 sr s’obtenen 600 cd de mitjana. Només representa cada direcció si la distribució és uniforme: no s’hi posa el flux de fora del con ni l’angle pla en graus.

La **il·luminància E** és la densitat de flux incident. `E mitjana = Φincident / S`: lúmens que arriben efectivament a una regió dividits per la seva superfície positiva S en m². Un lux (lx) és un lumen per metre quadrat. Si 900 lm arriben a 3 m², la mitjana és 300 lx, encara que algun punt sigui fosc. Error típic: usar tot el flux emès o afirmar que cada punt rep 300 lx.

### Què es veu?

La **luminància L** caracteritza, en una direcció, la llum emesa o reflectida per unitat d’àrea aparent. En el model de superfície uniforme, `L = I / Sap`: intensitat cap a l’observador en cd i àrea projectada perpendicularment a la mirada en m², positiva. Amb 18 cd i 0,06 m² aparents, L és 300 cd/m². Amb luminància no uniforme és una mitjana aparent. No s’ha de dividir pel total de paret si només es veu un rètol inclinat. No equival a la sensació subjectiva de brillantor.

El **contrast** depèn de la diferència entre objecte i fons: el reflex d’una finestra pot velar el text malgrat una E suficient. El luxímetre informa de la llum incident al pla; el luminancímetre, de la llum en una direcció de visió.

### Ampliació: aportació directa d’una font puntual

`E = I · cos(θ) / d²`. I és la intensitat en cd cap al punt, d la distància directa positiva en metres, θ l’angle entre la normal al pla i la direcció cap a la font (0° a 90°), i E s’expressa en lx. El cosinus és adimensional. Suposem una font petita respecte de d, sense obstacles, reflexions ni altres aportacions. Amb 800 cd, 2 m i 60°, el cosinus val 0,5 i resulten 100 lx. No confonguis l’angle amb el que forma el raig amb el pla, ni l’altura vertical amb la distància obliqua.

## D. Recursos visuals

| Pregunta | Magnitud | Dada pertinent |
|---|---|---|
| Quanta llum surt? | Φ, lm | Flux total declarat |
| Cap a la taula? | I, cd | Corba en aquella direcció |
| Què hi arriba? | E, lx | Lectura al pla |
| Què envia el full cap a mi? | L, cd/m² | Direcció i superfície aparent |

## E. Aplicació al lloc de treball

A l’arxiu, dues ofertes declaren 4.000 lm per lluminària. La primera concentra llum al centre; la segona en reparteix als prestatges. Per reduir errors de lectura de lloms convé demanar el mapa vertical d’il·luminàncies i la valoració de reflexos des de la posició de lectura. No es pot triar només pels lúmens.

## F. Exemple resolt

Un expedient atribueix 1.200 cd en la direcció normal a un punt situat a 2 m. Primer comprovem que la font es tracta com a puntual. Com que el cosinus de 0° és 1, l’aportació és 1.200 dividit per 4: **300 lx**. Si la distància passa a 4 m sense canviar direcció ni angle, són 1.200 dividit per 16: **75 lx**. Doblar la distància redueix aquesta component a una quarta part; no prediu la llum total de la sala.

## G. Exercici pràctic independent

En una maqueta, 480 dels 800 lm emesos arriben a un panell de 1,2 m². La intensitat reflectida cap al públic és 24 cd i la superfície aparent, 0,8 m². Calcula les dues magnituds de superfície i explica si es coneix el punt més fosc.

:::hint
Separa superfície receptora real i superfície vista. Descarta la llum que no arriba.
:::

:::solution
La mitjana incident és 480 / 1,2 = **400 lx**. La luminància mitjana aparent és 24 / 0,8 = **30 cd/m²**. No hi ha mapa per obtenir el mínim. Es valora triar flux incident, àrea adequada i unitats; usar 800 lm comptaria llum perduda. També es pot representar el recorregut del flux abans de dividir.
:::

## H. Test individual per subtema

Deu preguntes amb quatre opcions i una única resposta correcta: `question-bank/especific/tema-16/t16-l01-magnituds.json`.

## I. Preguntes de desenvolupament

1. Què pot canviar amb la mateixa quantitat total de lúmens?

:::model-answer
Una òptica pot redistribuir-los, variant les candeles cap a un punt i els luxs que hi arriben.

**Criteri de correcció:** Diferencia total, direcció i recepció.
:::

2. Com poden dues cartolines tenir els mateixos luxs i luminàncies diferents?

:::model-answer
Amb igual llum incident, reflectàncies i distribucions angulars diferents canvien la llum retornada a l’observador.

**Criteri de correcció:** Relaciona reflexió i direcció.
:::

3. Per què no aplicaries directament la llei de la distància a un sostre lluminós proper?

:::model-answer
L’extensió de la font no és negligible i cada zona presenta una distància i un angle propis. Cal un model distribuït o dades fotomètriques adequades.

**Criteri de correcció:** Esmenta la hipòtesi que falla i una alternativa.
:::

## J. Resum i memorització

**Flux → direcció → recepció → mirada.** Memoritzar lm, cd, lx i cd/m² en aquest ordre evita barrejar la fitxa de la font amb el pla de treball. Pregunta d’examen: què falta per convertir lúmens totals en una mitjana útil?

Repàs actiu: respon les cinc targetes de la lliçó abans de consultar-ne el revers.

### Fonts consultades

- [INSHT (INSST), Iluminación en el puesto de trabajo (2015), §§ 2.1–2.5, p. 5–12: magnituds i contrast](https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=5)
- [INSHT (INSST), Iluminación en el puesto de trabajo (2015), § 3, p. 12–13: distància i cosinus](https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=12)
- [INSHT (INSST), Iluminación en el puesto de trabajo (2015), p. 32–38: mesures i enlluernament](https://www.insst.es/documents/94886/789635/Iluminacion+en+el+puesto+de+trabajo.pdf/9f9299b8-ec3c-449e-81af-2f178848fd0a?t=1605802874413#page=32)
- [RD 1890/2008, Reglament, art. 3.2, 3.3 i 3.21–22: eficàcia, flux i uniformitats](https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#a3)

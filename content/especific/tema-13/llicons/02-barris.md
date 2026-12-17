---
id: t13-l02-barris
topic: 13
scope: specific
title: "Els barris de Mataró"
officialFragment: "Coneixement del municipi de Mataró: carrers, places, parcs, edificis municipals, etc."
estimatedMinutes: 45
difficulty: basic
status: redactada
sources:
  - "https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip"
  - "https://www.mataro.cat/ca/temes/urbanisme/imatges-i-documents/20191010_eae_mataro.pdf"
  - "https://dadesobertes.mataro.cat/equipaments_tots.csv"
---

## A. Objectius d'aprenentatge

Reconèixer els onze polígons municipals, situar els sectors urbans i interpretar una assignació espacial.

## B. Introducció des de zero

El nom d’un centre cívic pot descriure la població a qui presta servei. El punt del seu accés cartografiat, en canvi, té una posició concreta. No són dues maneres equivalents de definir un barri.

## C. Teoria completa

El fitxer municipal de barris conté onze geometries. La columna NOM_BARRIS dona els noms de la taula, aquí amb majúscules normalitzades. El Palau-Escorxador és una sola entitat en aquesta capa. El sector nord i el sector sud de Cerdanyola tampoc no s’han de comptar com dos polígons.

La figura 4-12 del pla de mobilitat i el seu comentari situen el nucli antic a la plana i expliquen l’expansió en quadrícula. Cap als turons, la forma dels barris s’adapta a terrenys més accidentats i guanyen importància els eixos d’accés. La Via d’Europa i la ronda de Barceló ajuden a llegir la connexió muntanya-port; la ronda de Rafael Estrany és una referència per a Rocafonda. No se’n dedueix una ruta practicable avui.

**Com llegir el filtre.** El fitxer SHP (format vectorial Shapefile) usa ETRS89 / UTM 31N, coordenades planes en metres. Per superposar-lo al directori s’ha transformat a coordenades geogràfiques. Es comprova si el punt és interior o si una part de la línia coincideix amb el polígon. Un límit pot tocar una via sense que tota la via pertanyi a un barri; una adreça a prop de la ratlla exigeix contrastar el portal. La data HTTP del fitxer és del 2023, no una certificació de vigència.

**Fonts consultades el 16/12/2026:** [Límit dels barris de Mataró](https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip) · [Pla de mobilitat urbana sostenible. Estudi ambiental estratègic](https://www.mataro.cat/ca/temes/urbanisme/imatges-i-documents/20191010_eae_mataro.pdf) · [Equipaments · DS_EQUIP01](https://dadesobertes.mataro.cat/equipaments_tots.csv).

## D. Recursos visuals

Lectura urbana orientativa | Noms de la capa municipal
---|---
Nucli històric | Centre
Expansió sobre la plana | Eixample, Pla d'en Boet, El Palau-Escorxador
Sector occidental | Cerdanyola, Peramàs, La Llàntia
Sector central interior | Cirera
Sector nord i nord-est | Els Molins, Vista Alegre, Rocafonda

## E. Aplicació al lloc de treball

Per preparar rondes, filtra primer per barri i després per equipament. Conserva els identificadors dels centres encara que comparteixin polígon. Les agrupacions de la taula són una ajuda de memòria, no districtes administratius.

## F. Exemple resolt

Cerca «Centre Cívic Pla d’en Boet». El directori diu carrer de Juan Sebastián Elcano, 6. El punt cau dins l’Eixample a la capa descarregada. Conserva el nom del centre i anota per separat el resultat espacial. No corregeixis el topònim ni canviïs l’adscripció del servei.

## G. Exercici pràctic independent

**Avís fictici.** Classifica els punts de les biblioteques Pompeu Fabra i Antoni Comas. Explica com verificaries un canvi de límits.

Entrega una nota breu amb les comprovacions, la decisió i què queda pendent. No pressuposis drets d'accés ni responsabilitats pel nom de l'equipament.

:::hint Pista
Confondre una zona de servei amb un polígon desvirtua el filtre.
:::

:::solution Resolució raonada
El passatge de Can Bonminyó, 6 dona Peramàs per al punt de la Pompeu Fabra; el carrer d’Enric Prat de la Riba, 110 dona El Palau-Escorxador per a l’Antoni Comas. Repetiria la intersecció amb la capa nova i conservaria versió i data de cada resultat.

**Autocorrecció:** comprova si has identificat el lloc sense ambigüitats, justificat la decisió i assenyalat el límit de les dades. També pots aportar una fitxa d'inventari simulada amb aquests tres camps.
:::

## H. Test individual per subtema

Resol les 10 preguntes al peu de la lliçó. Revisa les opcions errònies amb l’atles i les fonts indicades.

## I. Preguntes de desenvolupament

1. Què representa El Palau-Escorxador a la capa? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 1
Un dels onze polígons de barri, no dues files diferents. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
2. Per què no pots assignar un barri llegint només el nom del centre? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 2
El punt del Centre Cívic Pla d’en Boet cau a l’Eixample a la intersecció calculada. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
3. Què canvia de la plana als turons? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 3
De la trama més regular de la plana es passa a barris adaptats al relleu, amb accessos condicionats pels pendents. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::

## J. Resum i memorització

Cerdanyola, Peramàs i La Llàntia formen el grup occidental de l’esquema. Una intersecció espacial no equival a l’adscripció administrativa d’un servei.

Repassa les cinc targetes. Error a evitar: confondre una zona de servei amb un polígon desvirtua el filtre.

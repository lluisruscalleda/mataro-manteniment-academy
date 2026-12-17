---
id: t13-l04-places
topic: 13
scope: specific
title: "Places i espais públics"
officialFragment: "Coneixement del municipi de Mataró: carrers, places, parcs, edificis municipals, etc."
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "https://dadesobertes.mataro.cat/carrer.csv"
  - "https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip"
  - "https://www.mataro.cat/sites/re-natura/la-riera-de-sant-simo"
---

## A. Objectius d'aprenentatge

Identificar places per les vies que hi contacten i localitzar un element dins un espai amb diversos accessos.

## B. Introducció des de zero

Una plaça pot tenir més d’un itinerari d’entrada i més d’un costat amb mobiliari. L’objectiu és poder descriure el lloc perquè una segona persona el reconegui sense interpretar el dibuix com una planta d’obra.

## C. Teoria completa

**Tres lectures.** Primer comprova el nom complet. Després identifica els eixos que toquen la traça, i finalment concreta un costat o un accés. Una plaça pot tenir al CSV una geometria lineal, no un recinte tancat. Les interseccions següents es calculen entre traces del mateix CSV, sense afegir un radi de proximitat.

Al Centre, la plaça Gran contacta amb el carrer de Santa Maria i el carrer d’En Palau. La plaça de l’Ajuntament també toca aquest últim, però es distingeix pel contacte amb el carrer El Carreró. La plaça de Santa Maria es relaciona amb el carrer Nou. A l’Eixample, la plaça de Cuba toca el carrer de Cuba i el de Sant Cugat; la de les Tereses, el de Sant Josep i el de Montserrat. El carrer de Santa Teresa és comú a la traça de les Tereses i a la de Santa Anna.

En altres sectors, la plaça de Manuel Serra i Xifra relaciona el Camí del Mig amb les avingudes de la Gatassa i de Lluís Companys. La plaça de Sant Simó relaciona l’avinguda del Maresme, el Camí Ral i la riera. Un contacte geomètric no acredita que un vehicle hi pugui passar ni que hi hagi un gual accessible.

**Fonts consultades el 16/12/2026:** [Carrers · DS_CARRER01](https://dadesobertes.mataro.cat/carrer.csv) · [Límit dels barris de Mataró](https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip) · [La riera de Sant Simó](https://www.mataro.cat/sites/re-natura/la-riera-de-sant-simo).

## D. Recursos visuals

Nom llarg | Barris que talla la traça | Exemple de contacte amb un altre eix
---|---|---
Plaça de l'Ajuntament | Centre | Carrer El Carreró
Plaça Gran | Centre | Carrer de Magí de Vilallonga
Plaça de Santa Maria | Centre | Carrer Nou
Plaça de Cuba | Eixample | Carrer de Cuba
Plaça de les Tereses | Eixample | Carrer de la Concepció
Plaça de Santa Anna | Eixample | Carrer de Barcelona
Plaça de Manuel Serra i Xifra | Pla d'en Boet, Peramàs | Avinguda de la Gatassa
Plaça de Sant Simó | El Palau-Escorxador | Avinguda del Maresme

## E. Aplicació al lloc de treball

En una incidència fictícia de paviment registra la plaça, el vial de referència, l’itinerari de pas afectat, l’abast observat i l’actiu. No donis per fet que la xarxa sota el paviment correspon al mateix gestor.

## F. Exemple resolt

«A prop del carrer d’En Palau» admet dues places de l’exemple. Si l’avís precisa «també hi arriba El Carreró», la intersecció de les dues pistes identifica la plaça de l’Ajuntament entre les candidates. Encara falta el costat del desperfecte.

## G. Exercici pràctic independent

**Avís fictici.** Has de diferenciar una rajola solta a la plaça de Cuba d’una altra a la de les Tereses. Totes dues notes diuen «carrer del Deu de Gener». Proposa una segona referència per a cadascuna.

Entrega una nota breu amb les comprovacions, la decisió i què queda pendent. No pressuposis drets d'accés ni responsabilitats pel nom de l'equipament.

:::hint Pista
Confondre una via compartida amb un identificador únic genera falsos duplicats.
:::

:::solution Resolució raonada
El carrer del Deu de Gener toca les dues traces. Contrasta el carrer de Sant Cugat per a Cuba i el de Sant Josep per a les Tereses. Conserva dues ordres si els punts són diferents; demana la posició exacta abans de tancar la localització.

**Autocorrecció:** comprova si has identificat el lloc sense ambigüitats, justificat la decisió i assenyalat el límit de les dades. També pots aportar una fitxa d'inventari simulada amb aquests tres camps.
:::

## H. Test individual per subtema

Resol les 10 preguntes al peu de la lliçó. Revisa les opcions errònies amb l’atles i les fonts indicades.

## I. Preguntes de desenvolupament

1. Com distingiries plaça Gran i plaça de l’Ajuntament? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 1
Totes dues contacten amb el carrer d’En Palau. El Carreró identifica la de l’Ajuntament entre les dues. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
2. Què situa la plaça de Sant Simó? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 2
El Camí Ral, la riera de Sant Simó i l’avinguda del Maresme contacten amb la seva traça. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
3. Quin problema presenta el carrer del Deu de Gener? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 3
Contacta amb les places de Cuba i de les Tereses i no les distingeix per si sol. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::

## J. Resum i memorització

La traça municipal no és el perímetre del paviment ni l’inventari de mobiliari. Anota plaça, costat, via de referència i element afectat.

Repassa les cinc targetes. Error a evitar: confondre una via compartida amb un identificador únic genera falsos duplicats.

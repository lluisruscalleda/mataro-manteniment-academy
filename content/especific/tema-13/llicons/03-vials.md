---
id: t13-l03-vials
topic: 13
scope: specific
title: "Carrers, vies urbanes i nomenclàtor"
officialFragment: "Coneixement del municipi de Mataró: carrers, places, parcs, edificis municipals, etc."
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "https://serveisweb.mataro.cat/GeoMat/Nomenclator/"
  - "https://mapes.mataro.cat/"
  - "https://dadesobertes.mataro.cat/carrer.csv"
  - "https://www.mataro.cat/ca/temes/urbanisme/imatges-i-documents/20191010_eae_mataro.pdf"
  - "https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip"
---

## A. Objectius d'aprenentatge

Interpretar el nom llarg i el codi d’un vial, distingir tipus de via i reconstruir els grans eixos.

## B. Introducció des de zero

Un carrer és un objecte lineal. Una adreça afegeix un portal i una ordre de treball encara necessita concretar l’actiu afectat. Un punt qualsevol de la línia no resol aquesta cadena.

## C. Teoria completa

**Dues consultes complementàries.** El Catàleg de Nomenclàtor Oficial permet estudiar la denominació i la història del vial. La taula de carrers aporta CODI, TIPUSVIA_LLARG, NOM_CURT, NOM_LLARG i WKT (*Well-Known Text*, representació textual de geometries). El nom llarg conserva articles i preposicions. L’atles admet cerques sense accents però mostra el nom publicat. Una línia pot constar de diversos fragments. Sense traça vàlida només es mostra la fitxa.

**Eixos.** Segons el pla de mobilitat, l’avinguda del Maresme i el Camí Ral són referències paral·leles a la costa. Un altre itinerari transversal associa el Camí del Mig, el Camí de la Geganta, la ronda d’Alfons X i la carretera de Mata. L’eix Europa–Barceló connecta muntanya i port. La ronda de Miguel de Cervantes segueix la direcció de la riera de Sant Simó. Són esquemes d’orientació, no instruccions de circulació.

**Tipus i funció.** «Via d’Europa» és la forma del CSV encara que el text del pla parli d’avinguda Europa. El Passeig Marítim no és l’avinguda del Maresme. «Carrer La Riera» és el nom llarg de la via, mentre que l’adreça municipal s’escriu «La Riera, 48». Mantén les dues grafies en els camps corresponents.

**Fonts consultades el 16/12/2026:** [Catàleg de Nomenclàtor Oficial](https://serveisweb.mataro.cat/GeoMat/Nomenclator/) · [Geoportal](https://mapes.mataro.cat/) · [Carrers · DS_CARRER01](https://dadesobertes.mataro.cat/carrer.csv) · [Pla de mobilitat urbana sostenible. Estudi ambiental estratègic](https://www.mataro.cat/ca/temes/urbanisme/imatges-i-documents/20191010_eae_mataro.pdf) · [Límit dels barris de Mataró](https://serveisweb.mataro.cat/visorSIG/images/RecursosVisor/SSIT/minisite/descarrega_productes/t_c_limit_barris.zip).

## D. Recursos visuals

Nom llarg | Barris que talla la traça | Exemple de contacte amb un altre eix
---|---|---
Carrer de Barcelona | Eixample, Centre | Carrer Muralla de Sant Llorenç
Avinguda del Maresme | Pla d'en Boet, El Palau-Escorxador | Riera d'Argentona
Ronda de Barceló | Eixample | Carrer dels Germans Thos i Codina
Passeig Marítim | Eixample, El Palau-Escorxador | Passeig del Callao
Camí del Mig | Pla d'en Boet, Eixample, Peramàs | Carrer d'Antoni Díaz Conde
Camí de la Geganta | Eixample, Cirera, Peramàs, Els Molins | Avinguda del Corregiment de Mataró
Via d'Europa | Cirera, Cerdanyola, Peramàs | Passatge de l'Aneto
Camí Ral | Pla d'en Boet, Eixample, Centre, El Palau-Escorxador | Carrer de Josep Abril
Carrer La Riera | Eixample, Centre | Carrer d'Argentona

## E. Aplicació al lloc de treball

Si una brigada rep dues ordres al mateix carrer, compara portal, costat, element i data abans de fusionar-les. El codi de via no és el codi de l’actiu.

## F. Exemple resolt

Per localitzar «Cami del Mig», normalitza els accents només per cercar. Recuperes Camí del Mig, codi 730. La traça té part al Pla d’en Boet, a l’Eixample i a Peramàs. Un sol barri no decideix el punt de treball; demana el tram.

## G. Exercici pràctic independent

**Avís fictici.** Un comunicat diu «La Riera» i un altre «riera de Sant Simó, Camí Ral». Decideix si els pots unificar i especifica les dades que falten.

Entrega una nota breu amb les comprovacions, la decisió i què queda pendent. No pressuposis drets d'accés ni responsabilitats pel nom de l'equipament.

:::hint Pista
Confondre un nom de carrer amb un curs d’aigua pot desplaçar l’avís.
:::

:::solution Resolució raonada
No els fusionis. Cerca Carrer La Riera i demana portal o cruïlla per al primer. En el segon contrasta plaça de Sant Simó, Camí Ral i riera, i demana l’element exacte. Separa els dos identificadors fins a tenir evidències.

**Autocorrecció:** comprova si has identificat el lloc sense ambigüitats, justificat la decisió i assenyalat el límit de les dades. També pots aportar una fitxa d'inventari simulada amb aquests tres camps.
:::

## H. Test individual per subtema

Resol les 10 preguntes al peu de la lliçó. Revisa les opcions errònies amb l’atles i les fonts indicades.

## I. Preguntes de desenvolupament

1. Quina diferència hi ha entre codi de via i portal? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 1
El codi 730 identifica el Camí del Mig; no és un número de finca. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
2. Com reconstruiries l’eix entre muntanya i port? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 2
L’esquema Europa–Barceló relaciona la Via d’Europa i la ronda de Barceló; no garanteix un trajecte directe. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::
3. Quines vies serveixen per orientar-se en paral·lel a la costa? Justifica la resposta amb una referència de la lliçó.

:::model-answer Resposta i criteri 3
L’avinguda del Maresme i el Camí Ral són dos eixos diferents en aquesta direcció. Es valora la identificació precisa i que s’expliqui com es comprova amb l’esquema o la font, sense extrapolar el resultat.
:::

## J. Resum i memorització

El WKT representa la geometria; pot contenir diversos fragments de línia. Normalitza per cercar i conserva el nom llarg municipal per documentar.

Repassa les cinc targetes. Error a evitar: confondre un nom de carrer amb un curs d’aigua pot desplaçar l’avís.

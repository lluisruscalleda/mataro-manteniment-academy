---
id: t14-l02-ohm-conductancia-mesura
topic: 14
scope: specific
title: "Resistència, conductància, llei d’Ohm i instruments"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 45
difficulty: basic
status: redactada
sources:
  - "OpenStax, College Physics 2e, §20.2 https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"
  - "All About Circuits, Conductance https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/"
  - "NIST SP 811, cap. 4, unitats SI i prefixos https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
  - "OpenStax, College Physics 2e, §21.4 https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters"
  - "NIST, Metric (SI) Prefixes https://www.nist.gov/pml/owm/metric-si-prefixes"
  - "OpenStax, College Physics 2e, §21.1 https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel"
---

# Resistència, conductància, llei d’Ohm i instruments

La resistència i la conductància són magnituds. Els instruments ideals amplien el tema per aprendre a interpretar esquemes.

## A. Objectius d'aprenentatge

- Aplicar Ohm i justificar-ne els límits.
- Relacionar ohms i siemens.
- Identificar què representa cada indicador virtual.

## B. Introducció des de zero

Amb una mateixa tensió, dos receptors no han de prendre el mateix corrent. El que en deixa passar menys presenta més resistència. La conductància descriu la mateixa relació des del punt de vista de la facilitat de pas.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

### Una recta que passa per l'origen

En corrent continu (CC), per a un resistor òhmic a temperatura estable, **U = R · I**. La caiguda U (V) creix proporcionalment amb la intensitat I (A); R és la resistència en ohms (Ω). Per exemple, 40 Ω amb 0,3 A donen 12 V. No és una llei universal de tots els receptors: si l'escalfament canvia R o la característica és corba, una sola parella de valors no prediu tot el funcionament.

- **I = U / R** indica quant corrent correspon a una tensió amb R positiva: 12 V / 40 Ω = 0,3 A. Amb R nul·la el quocient no és finit; el model no serveix.
- **R = U / I** (I no nul·la) dona la resistència al punt considerat: 12 V / 0,3 A = 40 Ω. No calculis 12 / 300 si el visor indica 300 mA. Per comprovar la proporcionalitat, compara diversos punts en les mateixes condicions.
- **G = 1 / R** per a R finita positiva. La conductància G en siemens (S) mesura amperes per volt. Per a 40 Ω dona 0,025 S o 25 mS. Si G és positiva, **R = 1 / G**: 0,025 S donen 40 Ω, no 0,04 Ω. En el mateix model **I = G · U**: 0,025 S per 12 V donen 0,3 A. No confonguis S (siemens) amb s (segon).

### Llegir un esquema, no intervenir

Un node és un conjunt de punts units per conductors ideals al mateix potencial. Una branca és un trajecte entre nodes. El símbol V compara dos nodes: el voltímetre ideal té resistència infinita i no deriva corrent. El símbol A compta el corrent que recorre una branca: l'amperímetre ideal té resistència nul·la i no hi afegeix caiguda. Els instruments reals poden modificar la magnitud observada. Una pantalla amb més decimals no garanteix més exactitud.

Al taller virtual l'ohmímetre només informa de la resistència d'un element aïllat del model, sense font. Un multímetre és un indicador multifunció: llegeix la magnitud i la unitat seleccionades abans d'interpretar la xifra.

## D. Recursos visuals

| Indicador virtual | Referència en el dibuix | Lectura |
| --- | --- | --- |
| Voltímetre | Dos nodes, en paral·lel amb el receptor | U en V |
| Amperímetre | Una branca, en sèrie amb el receptor | I en A |
| Ohmímetre | Resistor aïllat i sense alimentació | R en Ω |
| Quocient I/U | Mateix receptor amb U no nul·la: 2 A / 4 V | G = 0,5 S |

## E. Aplicació al lloc de treball

Dues fitxes fictícies d'enllumenat indiquen 1 kΩ i 1 mS. Poden descriure el mateix resistor. Comprovar les unitats evita duplicar incidències. En un equip amb electrònica, el responsable tècnic ha de validar si el model lineal és aplicable.

## F. Exemple resolt

Un resistor virtual presenta 150 mA a 6 V i 300 mA a 12 V. És compatible amb Ohm? Què prediu el model a 9 V?

:::hint
Compara U/I en cada punt, no les diferències entre les lectures.
:::

:::solution
Les intensitats són 0,15 i 0,30 A. Els dos quocients, 6/0,15 i 12/0,30, donen 40 Ω. Són compatibles amb proporcionalitat, sense demostrar-la per a tota tensió. A 9 V, I = 9/40 = 0,225 A. També 25 mS per 9 V donen 225 mA.
:::

## G. Exercici pràctic independent

Un receptor simulat dona 5 V amb 10 mA i 10 V amb 15 mA. Troba R i G en cada punt, valora si són constants i identifica l'indicador que compara dos nodes.

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
Compara els corrents: s'han doblat amb la tensió?
:::

:::solution
Primer punt: 5/0,010 = 500 Ω; 1/500 = 2 mS. Segon: 10/0,015 ≈ 666,67 Ω; 0,015/10 = 1,5 mS. La relació no és constant; no es poden predir 20 mA a 10 V. El voltímetre compara els potencials.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-14/t14-l02-ohm-conductancia-mesura.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Quina pendent té la gràfica d'I en funció d'U per a un resistor òhmic?

:::model-answer
La pendent és G, en A/V. Amb els eixos invertits seria R, en V/A.

Criteri de correcció: identificar eixos i unitats.
:::

2. Per què els dos instruments ideals tenen resistències oposades?

:::model-answer
El voltímetre no ha de desviar corrent i l'amperímetre no ha d'afegir caiguda de tensió.

Criteri de correcció: explicar els dos efectes de càrrega.
:::

3. Què pots concloure de la parella 0 V i 0 A?

:::model-answer
No determina R: el quocient és indeterminat i qualsevol resistor finit positiu és compatible amb el punt.

Criteri de correcció: evitar assignar zero ohms automàticament.
:::

## J. Resum i memorització

- Ohm implica proporcionalitat sota condicions constants.
- Més R implica menys G.
- V compara nodes i A representa corrent de branca.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l02-ohm-conductancia-mesura.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [OpenStax, College Physics 2e, §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)
- [All About Circuits, Conductance](https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/)
- [NIST SP 811, cap. 4, unitats SI i prefixos](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes)
- [OpenStax, College Physics 2e, §21.4](https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters)
- [NIST, Metric (SI) Prefixes](https://www.nist.gov/pml/owm/metric-si-prefixes)
- [OpenStax, College Physics 2e, §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel)

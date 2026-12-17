---
id: t14-l06-fitxa-repas
topic: 14
scope: specific
title: "Fitxa de repàs del tema 14"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 35
difficulty: intermediate
status: redactada
sources:
  - "NIST SP 811, cap. 4, unitats SI i prefixos https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
  - "NIST, Metric (SI) Prefixes https://www.nist.gov/pml/owm/metric-si-prefixes"
  - "OpenStax, College Physics 2e, §20.1 https://openstax.org/books/college-physics-2e/pages/20-1-current"
  - "OpenStax, College Physics 2e, §19.1 https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference"
  - "OpenStax, College Physics 2e, §20.2 https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"
  - "All About Circuits, Conductance https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/"
  - "OpenStax, College Physics 2e, §21.4 https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters"
  - "OpenStax, College Physics 2e, §20.4 https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"
  - "OpenStax, College Physics 2e, §21.1 https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel"
  - "OpenStax, College Physics 2e, §16.2 https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations"
  - "OpenStax, College Physics 2e, §20.5 https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current"
  - "Schneider Electric, Electrical Installation Guide, Definition of Power Factor https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor"
  - "Schneider Electric, Electrical Installation Guide, Installed apparent power https://www.electrical-installation.org/enwiki/Installed_apparent_power_(kVA)"
  - "All About Circuits, Three-phase Y and Delta Configurations https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/"
  - "Schneider Electric, Electrical Installation Guide, Definition of reactive power https://www.electrical-installation.org/enwiki/Definition_of_reactive_power"
---

# Fitxa de repàs del tema 14

Síntesi del tema oficial i de les ampliacions de càlcul. El test acumulat és únic i independent dels cinc tests individuals.

## A. Objectius d'aprenentatge

- Escollir la relació física abans de substituir valors.
- Detectar informes dimensionalment incoherents.
- Resoldre un balanç i defensar les hipòtesis.

## B. Introducció des de zero

En un informe, «12» no és una dada elèctrica suficient. Cal saber si correspon a volts, amperes o watts, si és valor de pic o eficaç i a quina part del model es refereix. La mateixa disciplina resol bona part de les preguntes amb distractors numèrics.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

### Ruta de decisió

1. **Identifica l'objecte.** Càrrega en C o Ah; corrent en A; tensió entre nodes en V. Si el registre dona 18 C en 6 s, el corrent mitjà és 3 A. Si es transfereixen 36 J per aquests 18 C a tensió constant, la caiguda és 2 V.
2. **Normalitza.** 3.000 mA són 3 A, 2 kΩ són 2.000 Ω i 15 min són 900 s o 0,25 h. El prefix només escala una unitat: no converteix amperes en watts.
3. **Identifica el model.** En CC òhmic, 2 V i 3 A donen 2/3 Ω i la inversa dona 1,5 S. En sèrie se sumen ohms; en paral·lel, siemens. En un mixt, escriu els parèntesis abans de reduir. No apliquis a una sola branca el corrent del conjunt.
4. **Tria el temps.** A 2 V i 3 A constants s'absorbeixen 6 W. En 15 min són 1,5 Wh o 5.400 J. Si és un resistor ideal, tot és dissipació Joule: 3² · (2/3) · 900 = 5.400 J. No donis graus sense un model tèrmic.
5. **Si és CA, identifica l'ona.** A 50 Hz el cicle dura 20 ms. Un pic sinusoidal de 10√2 V correspon a 10 V eficaços. En monofàsic, 10 V i 2 A eficaços donen 20 VA; amb FP 0,6 són 12 W. En trifàsic equilibrat sinusoidal, amb aquests mateixos valors de línia, serien 20√3 VA i 12√3 W. No confonguis el desfasament de càrrega amb els 120° entre fases.
6. **Valida.** El voltímetre virtual compara nodes, l'amperímetre informa d'una branca i l'ohmímetre representa un element aïllat. Si una lectura contradiu el balanç, revisa unitats i hipòtesis abans d'atribuir el resultat a un defecte.

## D. Recursos visuals

| Si demanen… | Busca… | Desconfia de… |
| --- | --- | --- |
| Intensitat mitjana | Càrrega neta i interval | Mitjana simple de trams desiguals |
| Ohms equivalents | Nodes i camins | Sumatori de resistors en paral·lel |
| Energia activa | Watts i durada | Multiplicar VA per temps i etiquetar-ho Wh |
| Potència trifàsica | Equilibri i dades de línia | Aplicar √3 dos cops |
| Freqüència | Durada del cicle complet | Confondre ms i s |

## E. Aplicació al lloc de treball

En comparar dos centres ficticis, documenta la font de les dades, l'interval i si la magnitud és activa o aparent. Això evita comparar kW d'un instant amb kWh mensuals. Una discrepància s'eleva al responsable de les dades; per si sola no permet diagnosticar l'equip.

## F. Exemple resolt

Un model de CC de 18 V alimenta 3 Ω en sèrie amb 6 Ω i 12 Ω en paral·lel. L'informe diu que el corrent total és 3 A i el consum en 30 min és 27 Wh. Audita les dues dades.

:::hint
Les dues xifres poden ser coherents entre elles però incompatibles amb la xarxa.
:::

:::solution
El bloc val 4 Ω i el total 7 Ω. I = 18/7 ≈ 2,571 A, no 3 A. La potència és 324/7 W i en mitja hora s'acumulen 162/7 ≈ 23,14 Wh. Els 27 Wh provenen d'usar els 3 A incorrectes. Amb 72/7 V al bloc, les branques porten 12/7 i 6/7 A i el balanç tanca.
:::

## G. Exercici pràctic independent

En un dia virtual, un receptor monofàsic de 200 V i 3 A eficaços, FP 0,75, funciona 40 min. Un altre receptor resistiu de CC de 20 Ω a 10 V funciona 2 h. Calcula els Wh actius de cadascun i el total en kWh i J. És suficient saber que el primer aparell és de 600 VA?

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
Treballa per separat: aparent i activa per al primer; Ohm i Joule per al segon.
:::

:::solution
En CA, 600 VA per 0,75 donen 450 W. En 2/3 h són 300 Wh. En CC, 10²/20 = 5 W; en 2 h són 10 Wh. Total: 310 Wh, 0,310 kWh o 1.116.000 J. Comprovació: 450 · 2.400 + 5 · 7.200 = 1.116.000 J. Sense FP o lectura activa, els VA no determinen el consum.
:::

## H. Test individual per subtema

Test acumulat únic de 30 preguntes noves: `question-bank/especific/tema-14/t14-acumulat.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Com descartaries un resultat de 10 Ω per a 10 Ω i 20 Ω en paral·lel?

:::model-answer
La branca addicional aporta conductància positiva; l'equivalent ha de ser inferior a 10 Ω. El valor és 20/3 Ω.

Criteri de correcció: justificar el límit i verificar-lo.
:::

2. És contradictori que un registre indiqui zero amperes de mitjana i joules positius?

:::model-answer
No. Una sinusoide sobre cicles complets té mitjana nul·la però valor eficaç positiu i dissipa energia en un resistor.

Criteri de correcció: diferenciar mitjana i valor eficaç amb una hipòtesi explícita.
:::

3. Què falta per interpretar «400 V, 5 A» com a potència activa?

:::model-answer
Cal conèixer el règim, si són valors eficaços, el sistema de fases, l'equilibri i el FP en CA; en CC estable n'hi ha prou si corresponen al mateix receptor.

Criteri de correcció: contrastar els dos règims i identificar les dades que falten.
:::

## J. Resum i memorització

- Magnitud, unitat, model, càlcul i comprovació, en aquest ordre.
- No arrodoneixis abans del balanç.
- Una dada coherent amb una altra pot provenir del mateix error.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l06-fitxa-repas.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [NIST SP 811, cap. 4, unitats SI i prefixos](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes)
- [NIST, Metric (SI) Prefixes](https://www.nist.gov/pml/owm/metric-si-prefixes)
- [OpenStax, College Physics 2e, §20.1](https://openstax.org/books/college-physics-2e/pages/20-1-current)
- [OpenStax, College Physics 2e, §19.1](https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference)
- [OpenStax, College Physics 2e, §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)
- [All About Circuits, Conductance](https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/)
- [OpenStax, College Physics 2e, §21.4](https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters)
- [OpenStax, College Physics 2e, §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)
- [OpenStax, College Physics 2e, §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel)
- [OpenStax, College Physics 2e, §16.2](https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations)
- [OpenStax, College Physics 2e, §20.5](https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current)
- [Schneider Electric, Electrical Installation Guide, Definition of Power Factor](https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor)
- [Schneider Electric, Electrical Installation Guide, Installed apparent power](https://www.electrical-installation.org/enwiki/Installed_apparent_power_(kVA))
- [All About Circuits, Three-phase Y and Delta Configurations](https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/)
- [Schneider Electric, Electrical Installation Guide, Definition of reactive power](https://www.electrical-installation.org/enwiki/Definition_of_reactive_power)

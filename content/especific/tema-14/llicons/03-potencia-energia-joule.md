---
id: t14-l03-potencia-energia-joule
topic: 14
scope: specific
title: "Potència, energia i efecte Joule"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "OpenStax, College Physics 2e, §20.4 https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"
  - "OpenStax, College Physics 2e, §20.2 https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"
  - "NIST SP 811, cap. 4, unitats SI i prefixos https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
---

# Potència, energia i efecte Joule

Potència i energia formen part de les magnituds generals. El balanç per franges i l'efecte tèrmic són aplicacions.

## A. Objectius d'aprenentatge

- Diferenciar W, Wh, kWh i J.
- Calcular l'energia per trams.
- Raonar l'efecte de variar R a corrent o tensió constants.

## B. Introducció des de zero

Una sala virtual pot consumir la mateixa energia amb un equip potent durant poca estona o amb un de modest durant més temps. La potència descriu la rapidesa de la transformació; l'energia en mesura l'acumulació.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

### Potència absorbida

**P mitjana = E / t**: l'energia E (J) transferida en un interval t positiu (s) dividida per la durada dona watts (W). Si es transfereixen 600 J en 30 s, la potència mitjana és 20 W. No assegura que en cada segon es transfereixin 20 J. En CC estable, per a un receptor i amb el corrent entrant pel terminal de potencial més alt, **P = U · I**: caiguda U en V per intensitat I en A. A 12 V i 2 A s'absorbeixen 24 W. En alterna no s'identifica automàticament el producte dels valors eficaços amb els watts.

### Energia acumulada

**E = P · t** amb potència constant o mitjana del mateix interval. Amb W i s s'obtenen J: 24 W durant 120 s donen 2.880 J. Amb W i hores s'obtenen watts hora (Wh): 24 W per 2 h donen 48 Wh. Amb quilowatts i hores s'obtenen quilowatts hora (kWh): 0,024 kW per 2 h donen 0,048 kWh. No és kW/h: el temps multiplica.

Un kWh són 1.000 W durant 3.600 s, és a dir, 3.600.000 J o 3,6 MJ. Per exemple, 0,5 kWh equivalen a 1,8 MJ. Si P varia, suma les energies parcials: 1 kW durant 1 h i 0,5 kW durant 2 h donen 2 kWh, no 1,5 kWh. Per a un comptador acumulatiu sense reinici resta lectura inicial de final: de 75 a 76,5 kWh hi ha 1,5 kWh. La lectura final no és el consum del període.

### Efecte Joule

La resistència transforma energia elèctrica en energia tèrmica. En un resistor òhmic de R constant (Ω) en CC, substituir la llei d'Ohm dona dues expressions de la mateixa potència dissipada:

- **P = I² · R**, útil amb corrent conegut. A 2 A i 6 Ω, 4 · 6 = 24 W. A corrent fix, doblar R dobla P.
- **P = U² / R**, útil amb tensió coneguda i R positiva. Amb 12 V i 6 Ω, 144/6 = 24 W. A tensió fixa, doblar R redueix P a la meitat.

**E tèrmica = I² · R · t** (J) amb intensitat constant (A), resistència constant i durada en segons. Amb 2 A, 6 Ω i 10 s són 240 J. També val per a corrent eficaç del mateix interval i R constant. No oblidis el quadrat ni interpretis el resultat com a graus de temperatura: falten capacitat tèrmica i intercanvis amb l'entorn.

## D. Recursos visuals

| Registre | Què expressa | Exemple coherent |
| --- | --- | --- |
| Wattímetre virtual | Potència activa | 500 W |
| Comptador d'energia | Consum acumulat en 30 min a 500 W constants | 250 Wh |
| Balanç tèrmic ideal | Si tota aquesta energia es dissipa | 900.000 J |

## E. Aplicació al lloc de treball

En un poliesportiu fictici la potència nominal i l'horari d'obertura només donen un escenari de consum. Cal distingir temps real de funcionament i pauses. El personal responsable revisa les diferències amb el registre abans d'atribuir-les a una avaria.

## F. Exemple resolt

Un calefactor ideal de 24 Ω rep 48 V durant 15 min. Quina potència dissipa i quina energia indica el comptador?

:::hint
Calcula primer el corrent i expressa el quart d'hora de dues maneres.
:::

:::solution
1. I = 48/24 = 2 A. P = 48 · 2 = 96 W, també 2² · 24.
2. En 0,25 h s'acumulen 24 Wh, és a dir, 0,024 kWh.
3. En segons: 96 · 900 = 86.400 J. La conversió de 0,024 kWh confirma el balanç.
:::

## G. Exercici pràctic independent

Un registre virtual d'un resistor de 5 Ω dona 3 A durant 2 min i 1 A durant 6 min. Calcula l'energia tèrmica total i la potència mitjana. Explica per què no serveix elevar al quadrat el corrent mitjà.

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
Calcula els joules de cada tram abans de dividir per la durada total.
:::

:::solution
Primer tram: 9 · 5 · 120 = 5.400 J. Segon: 1 · 5 · 360 = 1.800 J. Total: 7.200 J o 2 Wh. En 480 s la mitjana és 15 W. El corrent mitjà d'1,5 A donaria només 11,25 W: el quadrat de la mitjana no és la mitjana dels quadrats. Alternativa: pondera 45 W i 5 W pel temps respectiu.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-14/t14-l03-potencia-energia-joule.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Per què doblar I quadruplica l'escalfament energètic?

:::model-answer
Amb la mateixa durada i resistència, el terme que canvia és I²: el factor és quatre.

Criteri de correcció: mantenir fixes R i t i parlar d'energia, no de temperatura.
:::

2. Pot un equip de menys watts consumir més energia?

:::model-answer
Sí. 100 W durant 4 h són 400 Wh; 300 W durant 1 h són 300 Wh.

Criteri de correcció: justificar amb un parell de durades i unitats.
:::

3. Quan és útil conèixer la tensió en lloc del corrent?

:::model-answer
Per a un resistor òhmic conegut i una font de tensió constant, el quadrat de la tensió dividit per R dona P sense calcular abans I.

Criteri de correcció: indicar el model i la dependència inversa amb R.
:::

## J. Resum i memorització

- W és J/s, mentre que Wh és energia.
- Suma energies dels intervals, no potències successives.
- Abans de variar R, especifica si fixes U o I.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l03-potencia-energia-joule.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [OpenStax, College Physics 2e, §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)
- [OpenStax, College Physics 2e, §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)
- [NIST SP 811, cap. 4, unitats SI i prefixos](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes)

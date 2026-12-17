---
id: t14-l04-serie-parallel-mixtos
topic: 14
scope: specific
title: "Resistors en sèrie, en paral·lel i en circuits mixtos"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 50
difficulty: intermediate
status: redactada
sources:
  - "OpenStax, College Physics 2e, §21.1 https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel"
  - "OpenStax, College Physics 2e, §20.2 https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"
  - "All About Circuits, Conductance https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/"
  - "OpenStax, College Physics 2e, §20.4 https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"
---

# Resistors en sèrie, en paral·lel i en circuits mixtos

Les associacions de resistors són una ampliació de càlcul per consolidar les magnituds elèctriques del tema.

## A. Objectius d'aprenentatge

- Reconèixer connexions pels nodes.
- Reduir un circuit mixt i reconstruir-ne les branques.
- Verificar tensions, intensitats i potències.

## B. Introducció des de zero

La posició d'un símbol al paper no determina la connexió. Cal identificar on es pot dividir el corrent. Dos resistors alineats poden tenir una derivació al mig i no estar en sèrie. Dos de dibuixats lluny poden compartir els dos nodes i estar en paral·lel.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

Treballarem amb CC estacionari, font de tensió ideal, conductors sense caiguda i resistències positives, finites i constants en Ω. U designa volts, I amperes, Rₑ la resistència equivalent vista des dels dos terminals del conjunt. Substituir el conjunt per Rₑ conserva el corrent total a la mateixa tensió, però amaga el repartiment intern.

### Sèrie: només un camí

Si no hi ha derivació entre els elements, tots porten el mateix corrent. **Rₑ = R₁ + R₂**; amb 4 i 8 Ω són 12 Ω. A 24 V, el corrent únic és 24/12 = 2 A. **U₁ = I · R₁** dona 8 V i **U₂ = I · R₂** dona 16 V. **U = U₁ + U₂** comprova els 24 V de la font. No reparteixis la tensió a parts iguals si les resistències no són iguals. Amb més elements es continua la suma.

### Paral·lel: mateixos dos nodes

La tensió és comuna. Se sumen conductàncies: **1/Rₑ = 1/R₁ + 1/R₂** i s'afegeix un recíproc per cada branca addicional. Amb 6 i 3 Ω, 1/6 + 1/3 = 0,5 S, de manera que Rₑ és 2 Ω. No et quedis amb la suma en siemens. Només per a dues branques, **Rₑ = (R₁ · R₂)/(R₁ + R₂)**: 18/9 = 2 Ω. El resultat ha de ser inferior al menor resistor.

En cada branca **Iᵢ = U/Rᵢ**: amb 12 V, 12/6 = 2 A i 12/3 = 4 A. A la bifurcació no s'acumula càrrega: **I = I₁ + I₂** dona 6 A. No apliquis els 6 A a cada branca. Comprovació independent: 12 V / 2 Ω = 6 A.

### Mixt: de dins cap enfora i retorn

La notació **R₁ + (R₂ ∥ R₃)** descriu una sèrie amb un bloc paral·lel. Amb 2 Ω, 6 Ω i 3 Ω, el bloc equival a 2 Ω i el total a 4 Ω. A 12 V passen 3 A per R₁, que pren 6 V. Queden 6 V al bloc i, per tant, 1 i 2 A a les branques. L'error típic és aplicar els 12 V a cadascuna. Si no hi ha cap parell realment en sèrie o en paral·lel, no forcis aquesta reducció.

## D. Recursos visuals

| Esquema entre A i B | Invariant | Comprovació |
| --- | --- | --- |
| A — R₁ — R₂ — B | Mateix I | Rₑ superior al màxim |
| A — (R₁ ∥ R₂) — B | Mateixa U | Rₑ inferior al mínim |
| A — R₁ — (R₂ ∥ R₃) — B | I total per R₁ | Els corrents de R₂ i R₃ sumen el de R₁ |

## E. Aplicació al lloc de treball

En un inventari municipal simulat s'afegeix una branca al model d'una font ideal. L'equivalent baixa i el corrent total creix, però cada branca anterior manté la tensió. No és una predicció de la capacitat real de l'equip: caldria que el responsable en revisés les limitacions.

## F. Exemple resolt

Font virtual de 30 V i xarxa de 3 Ω en sèrie amb dues branques de 12 Ω i 6 Ω. Calcula els corrents i verifica la potència.

:::hint
Primer resol el bloc que comparteix nodes. A la tornada, resta la caiguda de la sèrie.
:::

:::solution
1. El paral·lel val 72/18 = 4 Ω. Total: 7 Ω. I = 30/7 A.
2. La sèrie pren 90/7 V i el bloc 120/7 V. Les branques porten 10/7 i 20/7 A: sumen 30/7 A.
3. La font lliura 900/7 W ≈ 128,57 W. Els tres resistors dissipen respectivament 2.700/49, 1.200/49 i 2.400/49 W, que sumen 6.300/49 W, el mateix valor.
:::

## G. Exercici pràctic independent

Entre els nodes de 20 V hi ha una branca de 10 Ω i una altra formada per 3 Ω i 2 Ω en sèrie. Calcula l'equivalent, els tres corrents de resistor i les tres caigudes. Què canviaria si la branca de 10 Ω desaparegués del model?

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
Aquí la sèrie és interior, a diferència de l'exemple anterior.
:::

:::solution
La sèrie suma 5 Ω; 10 ∥ 5 dona 50/15 = 10/3 Ω. A la primera branca hi ha 2 A i 20 V. Per tots dos resistors de la segona passen 4 A: les caigudes són 12 i 8 V. Total 6 A; alternativament, 20/6 = 10/3 Ω. Sense la primera branca, el total baixa a 4 A i la segona manté els seus valors perquè la font és ideal.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-14/t14-l04-serie-parallel-mixtos.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Quina condició invalida la sèrie aparent de dos resistors?

:::model-answer
Una bifurcació activa al node intermedi permet corrents diferents.

Criteri de correcció: identificar el node i la possible desviació de corrent.
:::

2. Per què el paral·lel de dues resistències positives és menor que totes dues?

:::model-answer
La suma de conductàncies supera cada conductància individual i el recíproc inverteix l'ordre.

Criteri de correcció: argumentar amb valors positius i recíprocs.
:::

3. Com detectes un error en reconstruir un mixt?

:::model-answer
Comprovo que les intensitats de les branques sumin la total i que les caigudes de cada camí sumin la tensió de la font.

Criteri de correcció: incloure comprovacions de corrent i de tensió.
:::

## J. Resum i memorització

- Sèrie: I comuna i tensions additives.
- Paral·lel: U comuna i corrents additius.
- Mixt: redueix blocs, recupera valors i verifica el balanç.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l04-serie-parallel-mixtos.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [OpenStax, College Physics 2e, §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel)
- [OpenStax, College Physics 2e, §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)
- [All About Circuits, Conductance](https://www.allaboutcircuits.com/textbook/direct-current/chpt-5/conductance/)
- [OpenStax, College Physics 2e, §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)

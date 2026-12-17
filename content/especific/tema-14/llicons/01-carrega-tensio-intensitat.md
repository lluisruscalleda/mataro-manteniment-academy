---
id: t14-l01-carrega-tensio-intensitat
topic: 14
scope: specific
title: "Càrrega, tensió, intensitat i unitats"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 40
difficulty: basic
status: redactada
sources:
  - "OpenStax, College Physics 2e, §20.1 https://openstax.org/books/college-physics-2e/pages/20-1-current"
  - "OpenStax, College Physics 2e, §19.1 https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference"
  - "NIST SP 811, cap. 4, unitats SI i prefixos https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes"
  - "NIST, Metric (SI) Prefixes https://www.nist.gov/pml/owm/metric-si-prefixes"
  - "OpenStax, College Physics 2e, §20.4 https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"
---

# Càrrega, tensió, intensitat i unitats

El tema oficial demana magnituds i unitats. La lectura de registres per intervals és una aplicació didàctica.

## A. Objectius d'aprenentatge

- Distingir càrrega, corrent i diferència de potencial.
- Convertir prefixos i intervals de temps.
- Justificar una lectura amb les dimensions correctes.

## B. Introducció des de zero

En una secció del conductor virtual passen 6 coulombs en 3 segons. Els 6 coulombs indiquen quantitat de càrrega; els 2 coulombs per segon indiquen ritme de pas. Per saber quanta energia es transfereix també cal conèixer la tensió entre els extrems del receptor.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

### Què es compta?

La càrrega elèctrica Q és una propietat de la matèria amb signe. S'expressa en coulombs (C). Els electrons tenen càrrega negativa. En un metall, el sentit convencional del corrent és oposat al desplaçament net dels electrons. En règim estacionari no es perd càrrega dins el receptor: es transfereix energia.

**I mitjana = ΔQ / Δt.** La intensitat mitjana I, en amperes (A), compta la càrrega neta ΔQ (C) que travessa una secció en l'interval positiu Δt (s), segons un sentit escollit. Amb 15 C en 5 s obtenim 3 A. A la inversa, **ΔQ = I · Δt** amb I constant o mitjana de l'interval: 0,2 A durant 30 s transporten 6 C. No extrapolïs una lectura instantània si el corrent varia. Un ampere hora (Ah) és càrrega: 1 A durant 3.600 s equival a 3.600 C, no a una energia.

### Què canvia entre dos punts?

La tensió U és diferència de potencial. **U = ΔEₚ / q** expressa el canvi d'energia potencial elèctrica ΔEₚ (joules, J) per càrrega de prova q (C, no nul·la) entre dues posicions en un camp electrostàtic. Un augment de 12 J per a +3 C dona +4 volts (V); en invertir l'ordre dels punts, −4 V. Un potencial sol necessita referència.

En els exercicis amb un receptor passiu prendrem la caiguda U i la càrrega transferida en sentit convencional com a quantitats positives. Amb tensió constant, **E = U · Q** dona l'energia cedida en J: 5 V per 2 C donen 10 J. No confonguis aquesta energia positiva amb la variació negativa d'energia potencial de la càrrega que baixa de potencial. Una font ideal en circuit obert pot mantenir tensió sense corrent.

### Escala del Sistema Internacional (SI)

El prefix multiplica la unitat: micro (µ) per 10⁻⁶, mil·li (m) per 10⁻³, quilo (k) per 10³ i mega (M) per 10⁶. Per passar de diverses escales a una altra de la mateixa magnitud, desfés primer el prefix inicial i divideix pel factor final: 0,002 kA són 2 A o 2.000 mA. No canviïs m per M: hi ha un factor de mil milions. El temps requereix una altra regla: 1 min són 60 s i 1 h són 60 min.

## D. Recursos visuals

| Magnitud | Pregunta | Unitat i equivalència |
| --- | --- | --- |
| Càrrega | Quanta n'ha passat? | C, equivalent a A·s |
| Corrent | A quin ritme? | A, equivalent a C/s |
| Tensió | Quanta energia per càrrega? | V, equivalent a J/C |
| Energia | Quina transferència total? | J, equivalent a V·C |

## E. Aplicació al lloc de treball

Un registre fictici d'una biblioteca mostra 500 mA i un altre 0,5 A. Normalitzar-los evita una falsa alarma. Abans d'unificar-los, el responsable ha de verificar que descriuen el mateix canal, sentit i interval; una mitjana i un màxim poden coincidir numèricament.

## F. Exemple resolt

Un visor de corrent continu mostra 250 mA constants durant 2 min i una caiguda de 12 V. Quanta càrrega passa i quanta energia rep el receptor?

:::hint
Passa a amperes i segons. Calcula primer els coulombs.
:::

:::solution
1. 250 mA són 0,25 A i 2 min són 120 s.
2. Q = 0,25 · 120 = 30 C.
3. E = 12 · 30 = 360 J. Comprovació: 360 J / 30 C recupera 12 V. Multiplicar per 2 sense convertir els minuts donaria una càrrega seixanta vegades massa petita.
:::

## G. Exercici pràctic independent

En un panell virtual passen 8 C en els primers 4 s i 4 C en els 8 s següents, en el mateix sentit. Calcula les dues intensitats mitjanes, la global i l'energia cedida amb 3 V constants.

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
Els trams no duren igual. Comença per sumar les càrregues.
:::

:::solution
Els trams donen 8/4 = 2 A i 4/8 = 0,5 A. Globalment, 12 C en 12 s donen 1 A, no la semisuma d'1,25 A. L'energia és 3 · 12 = 36 J. També pots sumar 24 J i 12 J.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-14/t14-l01-carrega-tensio-intensitat.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Què canvia si inverteixes els punts de referència de la tensió?

:::model-answer
Canvia el signe de la diferència de potencial, però no el seu mòdul.

Criteri de correcció: especificar ordre, signe i mòdul.
:::

2. Per què la càrrega no explica tota sola el consum energètic?

:::model-answer
Un coulomb que travessa una caiguda de 9 V cedeix 9 J; amb 3 V en cedeix 3.

Criteri de correcció: relacionar dos valors de tensió amb la mateixa càrrega.
:::

3. Com distingiries zero corrent de zero tensió?

:::model-answer
En un circuit obert ideal no hi ha pas de càrrega pel tall, però hi pot haver tensió entre els seus extrems.

Criteri de correcció: distingir el camí del corrent dels dos punts de potencial.
:::

## J. Resum i memorització

- C és quantitat, A és ritme i V és energia per càrrega.
- Tria el sentit abans d'interpretar el signe.
- No sumis mitjanes sense tenir en compte la durada.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l01-carrega-tensio-intensitat.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [OpenStax, College Physics 2e, §20.1](https://openstax.org/books/college-physics-2e/pages/20-1-current)
- [OpenStax, College Physics 2e, §19.1](https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference)
- [NIST SP 811, cap. 4, unitats SI i prefixos](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes)
- [NIST, Metric (SI) Prefixes](https://www.nist.gov/pml/owm/metric-si-prefixes)
- [OpenStax, College Physics 2e, §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)

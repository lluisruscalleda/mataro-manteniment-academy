---
id: t14-l05-alterna-fases-potencies
topic: 14
scope: specific
title: "CC i CA, freqüència, fases i factor de potència"
officialFragment: "Instal·lacions elèctriques (I). Conceptes generals. Magnituds i unitats."
estimatedMinutes: 55
difficulty: advanced
status: redactada
sources:
  - "OpenStax, College Physics 2e, §20.5 https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current"
  - "OpenStax, College Physics 2e, §16.2 https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations"
  - "Schneider Electric, Electrical Installation Guide, Definition of Power Factor https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor"
  - "Schneider Electric, Electrical Installation Guide, Definition of reactive power https://www.electrical-installation.org/enwiki/Definition_of_reactive_power"
  - "Schneider Electric, Electrical Installation Guide, Installed apparent power https://www.electrical-installation.org/enwiki/Installed_apparent_power_(kVA)"
  - "All About Circuits, Three-phase Y and Delta Configurations https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/"
  - "OpenStax, College Physics 2e, §20.4 https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"
---

# CC i CA, freqüència, fases i factor de potència

La freqüència i les magnituds de corrent altern desenvolupen el tema. El triangle de potències i el trifàsic equilibrat en són ampliacions pedagògiques.

## A. Objectius d'aprenentatge

- Llegir període, pic i valor eficaç.
- Distingir potències activa, aparent i reactiva.
- Escollir dades de línia i interpretar el factor de potència.

## B. Introducció des de zero

Una ona alterna pot tenir mitjana nul·la però escalfar un resistor: quan s'inverteix el corrent, el seu quadrat continua sent positiu. Per això no n'hi ha prou de llegir una mitjana o un pic.

:::callout-warning
Simulació exclusivament virtual. Totes les dades són fictícies. Els esquemes representen models de càlcul, no instruccions de muntatge ni d'intervenció en instal·lacions.
:::

## C. Teoria completa

### Temps i amplitud

El corrent continu (CC) conserva el sentit; en els exemples estacionaris també és constant. El corrent altern (CA) canvia de sentit periòdicament. El període T és el temps d'un cicle complet, en segons (s). La freqüència **f = 1/T** compta cicles per segon en hertzs (Hz), per a T positiu. Amb 20 ms, T és 0,020 s i f és 50 Hz. Inversament, **T = 1/f** amb f positiva: 25 Hz donen 0,04 s. No comptis un semicicle com un cicle ni atribueixis un període únic a un senyal constant.

El valor eficaç o RMS (*root mean square*, arrel de la mitjana dels quadrats) produeix el mateix efecte tèrmic en un resistor que el valor continu equivalent. Per a una sinusoide pura centrada en zero, **Uef = Upic/√2** i **Ief = Ipic/√2**, amb tensions en V i intensitats en A. Pics de 100 V i de 10 A donen aproximadament 70,71 V i 7,07 A eficaços. El pic es mesura des de zero, no entre els dos extrems de l'ona. No apliquis aquest divisor a qualsevol forma d'ona.

### Tres magnituds diferents

En endavant U i I són valors eficaços. La potència activa P (W) és la mitjana de la potència instantània. L'aparent S (voltamperes, VA) expressa l'exigència conjunta de tensió i corrent. En monofàsic **S = U · I**: 200 V i 5 A donen 1.000 VA, no necessàriament 1.000 W. Aquí S és una magnitud, no el símbol de la unitat siemens.

El factor de potència **FP = P/S**, sense unitats, requereix S positiva i escales coherents. En un receptor consumidor pren valors entre 0 i 1. Amb 800 W i 1.000 VA dona 0,8. Inversament, **P = S · FP**: 1.000 VA per 0,8 donen 800 W. No és el rendiment, que compara la sortida útil amb l'entrada activa.

En règim sinusoidal pur, **FP = cos φ**, on φ és el desfasament entre tensió i corrent de fase; a 60° val 0,5. Amb distorsió, el cosinus del desfasament de la fonamental pot no donar el factor total. La potència reactiva Q (var, voltampere reactiu) descriu l'intercanvi periòdic amb els camps elèctrics i magnètics; no és càrrega en C. En aquest model sinusoidal **Q = S · sin φ**: amb 1.000 VA i +30° són +500 var (convenció inductiva positiva, corrent endarrerit). Un corrent avançat dona signe negatiu. **S² = P² + Q²**: per a 800 W i 600 var, l'arrel de 640.000 + 360.000 dona 1.000 VA, no 1.400. Del triangle sol no es dedueix el signe de Q.

### Una fase o tres?

Un sistema trifàsic simètric té tres tensions sinusoidals de fase iguals en valor eficaç i separades 120°. Això no és φ. En estrella equilibrada, la tensió entre línies **Uₗ = √3 · Uf** amb Uf entre fase i neutre (V): 230 V donen uns 398,37 V, no exactament 400. La intensitat de línia coincideix amb la de fase en estrella.

En trifàsic sinusoidal equilibrat, **S = √3 · Uₗ · Iₗ** i **P = √3 · Uₗ · Iₗ · FP**, amb Uₗ entre fases (V), Iₗ de línia (A) i el total de les tres fases en VA i W respectivament. A 400 V, 10 A i FP 0,8 resulten 6.928,20 VA i 5.542,56 W. No tornis a multiplicar per tres. En desequilibri cal estudiar les fases per separat i sumar les seves potències actives.

## D. Recursos visuals

| Dada | Unitat | Lectura correcta |
| --- | --- | --- |
| Freqüència | Hz | Cicles per segon |
| Potència activa P | W | Energia neta per temps |
| Potència aparent S | VA | Producte eficaç en monofàsic |
| Potència reactiva Q | var | Intercanvi en quadratura en règim sinusoidal |
| Factor de potència | Sense unitat | Fracció activa de l'aparent |

## E. Aplicació al lloc de treball

En una fitxa fictícia d'un ventilador hi consten kVA i hores de marxa. Per estimar kWh cal la potència activa elèctrica, no la potència mecànica de sortida. El responsable ha de comprovar les condicions de càrrega abans d'usar un factor de potència nominal.

## F. Exemple resolt

Un receptor monofàsic sinusoidal inductiu té 230 V, 4 A i FP 0,8. Quines són les tres potències i quina energia activa absorbeix en 90 min constants?

:::hint
Comença pels VA. Calcula el catet que falta del triangle i tria el signe.
:::

:::solution
1. S = 230 · 4 = 920 VA. P = 920 · 0,8 = 736 W.
2. Q és l'arrel positiva de 920² − 736²: 552 var.
3. 736 W durant 1,5 h donen 1.104 Wh o 1,104 kWh. Fer servir 920 com a watts sobreestimaria el consum.
:::

## G. Exercici pràctic independent

Un registre trifàsic equilibrat sinusoidal mostra 400 V entre fases, 5 A de línia, 50 Hz i FP 0,75. Troba T, S, P i l'energia activa en dues hores. Es pot saber si el corrent s'endarrereix?

Lliura el raonament i el resultat amb unitats. Conserva les xifres intermèdies i arrodoneix només al final. Es valoren la tria del model, el càlcul i la comprovació.

:::hint
La tensió ja és de línia. Conserva √3 fins al final.
:::

:::solution
T = 1/50 = 0,020 s. S = 2.000√3 VA ≈ 3.464,10 VA. P = 1.500√3 W ≈ 2.598,08 W. En dues hores, 3√3 kWh ≈ 5,196 kWh. També es pot comprovar P dividint primer la tensió de línia per √3 en un model equivalent en estrella i sumant les tres fases. El FP no distingeix avançament de retard.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-14/t14-l05-alterna-fases-potencies.json`. Justifica la tria abans de consultar la correcció de cada opció.

## I. Preguntes de desenvolupament

1. Per què no és nul el valor eficaç d'una sinusoide no nul·la de mitjana zero?

:::model-answer
La mitjana ordinària cancel·la signes; la dels quadrats no. L'arrel restitueix la unitat original.

Criteri de correcció: explicar la cancel·lació i l'efecte tèrmic.
:::

2. Amb la mateixa P i U monofàsiques, què passa quan baixa el FP positiu?

:::model-answer
Com que P és U per I per FP, cal més intensitat per transmetre els mateixos watts.

Criteri de correcció: mantenir P i U fixes i deduir la dependència inversa.
:::

3. Per què cal saber si els volts són de fase o de línia?

:::model-answer
En estrella equilibrada difereixen en un factor √3. La fórmula trifàsica amb √3 demana la tensió entre fases.

Criteri de correcció: identificar tensió, equilibri i factor.
:::

## J. Resum i memorització

- Període en segons i freqüència en hertzs.
- Pic dividit per √2 només per a sinusoides centrades.
- Tria W per als kWh, VA per a l'aparent i var per a la reactiva.
- Trifàsic equilibrat: dades de línia i un únic factor √3.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-14/t14-l05-alterna-fases-potencies.json` sense mirar el revers.

**Fonts tècniques consultades** (els exemples i les preguntes són propis):

- [OpenStax, College Physics 2e, §20.5](https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current)
- [OpenStax, College Physics 2e, §16.2](https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations)
- [Schneider Electric, Electrical Installation Guide, Definition of Power Factor](https://www.electrical-installation.org/enwiki/Definition_of_Power_Factor)
- [Schneider Electric, Electrical Installation Guide, Definition of reactive power](https://www.electrical-installation.org/enwiki/Definition_of_reactive_power)
- [Schneider Electric, Electrical Installation Guide, Installed apparent power](https://www.electrical-installation.org/enwiki/Installed_apparent_power_(kVA))
- [All About Circuits, Three-phase Y and Delta Configurations](https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/three-phase-y-delta-configurations/)
- [OpenStax, College Physics 2e, §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)

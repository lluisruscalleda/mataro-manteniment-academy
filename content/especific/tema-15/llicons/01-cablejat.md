---
id: t15-l01-cablejat
topic: 15
scope: specific
title: "Cablejat: conductors, aïllaments, seccions i identificació"
officialFragment: "Elements de les instal·lacions: cablejat"
estimatedMinutes: 40
difficulty: basic
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-01, definicions de cable, conductor, coberta i aïllaments; ITC-BT-19, 2.2.1–2.2.4 i 2.3. Lectura de fitxes, sense dimensionament."
---

# Cablejat: conductors, aïllaments, seccions i identificació

## A. Objectius d'aprenentatge

- Reconèixer les parts d'un cable en un dibuix i les seves funcions.
- Interpretar colors, unitats i designacions sense confondre identificació i seguretat.
- Raonar per què una secció no determina tota sola la intensitat admissible.

## B. Introducció des de zero

En una fitxa de magatzem, «coure», «2,5 mm²», «blau clar» i «450/750 V» poden descriure el mateix article. Responen a quatre preguntes diferents: de què és, quina secció té, com s'identifica i quina tensió té assignada. Cap d'aquestes dades diu si ara hi circula corrent.

## C. Teoria completa

### Del metall al conjunt

El **conductor** és la part que condueix el corrent. Pot ser un fil o un conjunt de fils que actuen com un sol conductor. L'**aïllament del cable** és el conjunt de materials que suporta la tensió. La **coberta**, quan n'hi ha, és un revestiment tubular continu i uniforme; pot ser metàl·lica o no. Una coberta estanca protegeix de la penetració d'aigua. No s'ha de deduir l'estanquitat de qualsevol coberta.

Un cable unipolar té un sol conductor aïllat; un multiconductor en té més d'un. No comptis els fils elementals de l'ànima flexible com si fossin conductors diferents. En instal·lacions interiors, la ITC-BT-19, 2.2.1, preveu coure o alumini i aïllament, amb l'excepció del muntatge sobre aïlladors que remet a la ITC-BT-20.

**Aïllament principal:** protegeix les parts actives. **Suplementari:** independent, protegeix si falla el principal. Junts constitueixen el doble aïllament. El **reforçat** ofereix protecció equivalent al doble per les seves característiques mecàniques i elèctriques. Dues capes visibles no acrediten dues funcions de seguretat.

### Identificació en corrent altern

| Funció | Color de l'aïllament segons la ITC-BT-19, 2.2.4 | Lectura |
| --- | --- | --- |
| Fase (L) | Marró o negre; també gris quan cal distingir tres fases | Conductor actiu |
| Neutre (N) | Blau clar | També és actiu i pot transportar energia |
| Protecció (PE) | Verd-groc bicolor | Funció de seguretat, no de retorn de servei |

La regla del blau clar inclou el conductor de fase per al qual es prevegi el pas posterior a neutre. Per tant, ni tan sols una identificació conforme justifica donar un conductor per segur. Una contradicció amb el plànol és una incidència pendent de verificació.

### Secció i límits de la lectura

La secció nominal s'expressa en mil·límetres quadrats (mm²); és una magnitud d'àrea del conductor, no el diàmetre del cable amb aïllament. La tensió assignada s'expressa en volts (V) i la intensitat admissible en amperes (A).

La caiguda de tensió entre origen i ús i l'escalfament admissible són comprovacions diferents. La primera té en compte els receptors susceptibles de funcionar simultàniament. La segona depèn, entre altres factors, de l'aïllament, els conductors carregats, l'agrupament, la temperatura i el mètode d'instal·lació. La taula 1 de la ITC-BT-19 tracta l'aire a 40 °C, no totes les situacions. En interiors, llevat de justificació per càlcul, el neutre té com a mínim la secció de les fases pels possibles desequilibris i harmònics (components del corrent a múltiples de la freqüència fonamental). El PE té criteris propis a l'apartat 2.3.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-01, definicions de cable, conductor, coberta i aïllaments; ITC-BT-19, 2.2.1–2.2.4 i 2.3. Lectura de fitxes, sense dimensionament.
:::

## D. Recursos visuals

```mermaid
flowchart LR
  A["Cable de l'exemple"] --> B["Coberta exterior comuna"]
  A --> C["Dos conductors aïllats"]
  C --> D["Metall: condueix el corrent"]
  C --> E["Aïllament individual: suporta la tensió"]
```

És un esquema de parts d'un exemple, no una exigència de coberta comuna per a qualsevol cable.

## E. Aplicació al lloc de treball

En digitalitzar l'inventari d'una biblioteca, separa material, secció, tensió assignada, funció indicada i origen de la dada. Com a bona pràctica, conserva les dues versions d'una discrepància entre llegenda i fitxa. Corregir el plànol per intuïció podria ocultar una identificació errònia.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

Un tall dibuixat mostra dos nuclis de coure amb aïllaments marró i blau clar, dins d'una coberta. La llegenda indica «L, N; 1,5 mm² cadascun».

1. Hi ha dos conductors: cable multiconductor. La coberta comuna no és un tercer conductor del circuit.
2. Els colors concorden amb la llegenda de fase i neutre. Tots dos són actius.
3. La secció correspon a cada conductor. No es pot convertir en una intensitat sense les condicions d'instal·lació ni deduir si el conjunt de la instal·lació disposa de PE.

## G. Exercici pràctic independent

Una fitxa d'un centre cívic diu «Al; 4 mm²; 450/750 V; verd-groc; N». Redacta una línia d'inventari corregint les unitats si cal, identifica la incoherència i cita dues dades que falten per interpretar el comportament tèrmic.

:::hint
Separa la funció declarada de la que suggereix el color. Fixa't en les unitats per classificar les magnituds.
:::

:::solution
Alumini; secció nominal 4 mm²; tensió assignada 450/750 V. El verd-groc identifica PE i contradiu N. Cal registrar la discrepància i derivar-la, sense reassignar cap funció real. Falten, per exemple, temperatura ambient i agrupament; també serien vàlids l'aïllament i el mètode d'instal·lació. Es valora distingir les tres dades, la contradicció i dos condicionants; no s'accepta deduir amperes dels mm².
:::

## H. Test individual per subtema

Test de 10 preguntes amb correcció raonada: `question-bank/especific/tema-15/t15-l01-cablejat.json`.

## I. Preguntes de desenvolupament

1. Per què un conductor de molts fils no implica un cable multiconductor?

:::model-answer
Els fils poden formar una sola ànima conductora flexible. El que es compta són els conductors, no els fils elementals.

**Criteri de correcció:** Diferenciar ànima, fils i conductor aïllat.
:::

2. Què diferencia una coberta estanca d'un aïllament reforçat?

:::model-answer
La primera protegeix contra l'entrada d'aigua; el segon proporciona protecció equivalent al doble aïllament. Una propietat no acredita l'altra.

**Criteri de correcció:** Indicar les dues funcions i no deduir equivalència.
:::

3. Què falta quan una fitxa només dona la secció?

:::model-answer
Cal conèixer les condicions tèrmiques i d'instal·lació i considerar també la caiguda de tensió amb les càrregues simultànies. La fitxa sola no permet validar la línia.

**Criteri de correcció:** Esmentar dos condicionants i distingir les dues comprovacions.
:::

## J. Resum i memorització

- Metall: conducció. Aïllament: tensió. Coberta: revestiment.
- L i N són actius. PE és protecció. El color identifica, no verifica.
- mm², V i A responen a preguntes diferents.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l01-cablejat.json` abans de consultar-ne el revers.

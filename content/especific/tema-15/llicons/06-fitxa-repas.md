---
id: t15-l06-fitxa-repas
topic: 15
scope: specific
title: "Fitxa de repàs del tema 15"
officialFragment: "Instal·lacions elèctriques (II). Elements de les instal·lacions: cablejat, tubs i canals, proteccions contra sobreintensitats i sobretensions, proteccions contra contactes directes i indirectes."
estimatedMinutes: 35
difficulty: intermediate
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-01, terminologia; ITC-BT-08, 1.1–1.2; ITC-BT-17, 1.2–1.3; ITC-BT-18, 1–3; ITC-BT-19, 2.2–2.3; ITC-BT-20, 2.1–2.2; ITC-BT-21, 1.1, 2.1, 3 i 4.1; ITC-BT-22, 1.1; ITC-BT-23, 1–4; ITC-BT-24, 2–4. Fitxa i test acumulat únic."
---

# Fitxa de repàs del tema 15

## A. Objectius d'aprenentatge

- Reconstruir les funcions de cada element a partir de la llegenda d'un expedient.
- Escollir la protecció pel fenomen descrit i rebutjar conclusions sense evidència.
- Revisar les excepcions del tema abans del test acumulat.

## B. Introducció des de zero

En una pregunta llarga, subratlla primer el fet determinant: part accessible, defecte, magnitud, recorregut o aparell. A continuació, pregunta't què protegeix cada element i què falta per acreditar. Aquesta és una estratègia d'estudi, no un protocol d'intervenció.

## C. Teoria completa

**Llegenda:** L és la fase, N és el neutre, PE és el conductor de protecció, IP indica el grau de protecció de l'envolupant i DPS designa el dispositiu de protecció contra sobretensions. TT i TN-C són esquemes de connexió a terra: en TT la presa de les masses és separada de la de l'alimentació; en TN-C el neutre i la protecció comparteixen conductor.

| Pista d'examen | Identificació i límit | ITC-BT |
| --- | --- | --- |
| mm², 450/750 V, verd-groc | Secció, tensió assignada i PE; no indiquen intensitat ni absència de tensió | 01, 19 |
| Marró o negre, gris si es distingeixen tres fases; blau clar | Fases i neutre, tots actius; reserva del blau per al pas futur a neutre | 19 |
| Tub, registre, safata | 15 m entre registres en recta de tub, màxim tres corbes en angle entre registres; safata amb cable amb coberta | 20, 21 |
| Canal amb tapa | IP4X o superior i eina: s'admet conductor aïllat 450/750 V; si falla un criteri, coberta estanca i mínim 300/500 V | 20, 21 |
| Excés per demanda o curtcircuit franc | Límit admissible o poder de tall; automàtic o fusible adequat, no diferencial simple | 01, 17, 22 |
| Impuls de xarxa | DPS i suport a impuls coordinats; el llamp directe en queda fora | 23 |
| Accés a part activa | Risc directe; aïllament o barrera. Diferencial ≤ 30 mA només complementari | 24 |
| Massa en tensió per defecte | Risc indirecte; exemple TT amb PE, presa i tall coordinat. Alternativa: classe II | 08, 18, 24 |

**Excepcions que canvien la resposta.** Una protecció comuna contra curtcircuits en derivacions no elimina la de sobrecàrrega de cadascuna. Una línia aèria aïllada amb pantalla metàl·lica a terra als dos extrems s'assimila a subterrània. Una situació natural pot esdevenir controlada per conveniència. Una protecció diferencial per grups pot substituir la general si cobreix tots els circuits, però en TN-C no s'admet el diferencial.

**Categories a 230/400 V:** IV, comptador a l'origen, 6 kV; III, quadre fix, 4 kV; II, eina portàtil, 2,5 kV; I, electrònica molt sensible, 1,5 kV. Són valors de suport a impuls de la taula 1, no tensions normals de servei ni calibres.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-01, terminologia; ITC-BT-08, 1.1–1.2; ITC-BT-17, 1.2–1.3; ITC-BT-18, 1–3; ITC-BT-19, 2.2–2.3; ITC-BT-20, 2.1–2.2; ITC-BT-21, 1.1, 2.1, 3 i 4.1; ITC-BT-22, 1.1; ITC-BT-23, 1–4; ITC-BT-24, 2–4. Fitxa i test acumulat únic.
:::

## D. Recursos visuals

```mermaid
flowchart TD
  A["Quina dada aporta el cas?"] --> B["Excés de corrent: sobreintensitat"]
  A --> C["Pic de tensió: sobretensió transitòria"]
  A --> D["Suma dels actius no nul·la: residual"]
  A --> E["Part accessible: risc de contacte"]
  B --> F["Magnetotèrmic o fusible adequat"]
  C --> G["DPS coordinat"]
  D --> H["Funció diferencial"]
  E --> I["Activa o massa en defecte?"]
```

Les branques són preguntes de classificació, no fenòmens excloents: un defecte pot comportar més d'un risc.

## E. Aplicació al lloc de treball

Model de nota de manteniment: «Espai i ús afectat; fet comunicat; element identificat al plànol; risc possible; dada no acreditada; avís al responsable». És una bona pràctica de redacció. Evita escriure «avaria resolta» perquè una protecció hagi actuat.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

En un equipament fictici hi ha una canal IP4X amb tapa sense eina i conductor sense coberta. El registre també descriu un impuls de xarxa i un diferencial de 30 mA. Algú conclou que «el diferencial ho cobreix tot».

1. Canal: la tapa obliga a considerar el supòsit de coberta estanca; el grau IP no basta.
2. Impuls: correspon estudiar la protecció contra transitòries i la coordinació d'aïllaments, no la sensibilitat diferencial.
3. Contactes: el diferencial pot complementar la protecció contra directes. No corregeix la canal ni limita el pic de tensió. Tampoc queda provada cap relació causal entre els dos fets.

## G. Exercici pràctic independent

Expedient de magatzem: A, croquis «N verd-groc»; B, excés de corrent per receptors sans amb retorn íntegre pel neutre; C, carcassa d'una màquina TT sota tensió per fallada d'aïllament; D, comptador a l'origen d'una xarxa 230/400 V. Escriu una classificació per lletra, la protecció o dada pertinent i una conclusió que no es pugui extreure.

:::hint
Pensa, respectivament, en color, balanç de corrents, part afectada i suport a impuls.
:::

:::solution
A: incoherència entre N i color de PE; no es pot assignar una funció real sense verificació. B: sobrecàrrega, funció d'automàtic o fusible adequat; no cal que hi hagi desequilibri diferencial. C: risc indirecte; cal acreditar PE, terra i tall coordinat, sense afirmar que hi hagi hagut contacte. D: IV, 6 kV de suport a impuls a la fila indicada; no és la tensió de servei. Es valora cada diagnosi documental amb la seva limitació i no es proposen maniobres.
:::

## H. Test individual per subtema

Test acumulat únic de 30 preguntes noves del tema 15: `question-bank/especific/tema-15/t15-acumulat.json`.

## I. Preguntes de desenvolupament

1. Quines confusions genera llegir només la unitat amperes?

:::model-answer
Corrent admissible, poder de tall i sensibilitat diferencial són magnituds de corrent però descriuen, respectivament, el conductor, la interrupció de defectes i el desequilibri que activa un dispositiu.

**Criteri de correcció:** Assignar les tres funcions sense equiparar-ne els valors.
:::

2. Com respondries a «tota línia aèria exigeix sempre la mateixa protecció»?

:::model-answer
Cal comprovar si és una línia assimilada a subterrània per aïllament i pantalla metàl·lica a terra als dos extrems. Fora d'aquesta equivalència, la ITC-BT-23 considera necessària la protecció atmosfèrica a l'origen en el supòsit aeri.

**Criteri de correcció:** Citar la regla, l'excepció i l'àmbit de transitòries.
:::

3. Per què PE, diferencial i envolupant no són intercanviables?

:::model-answer
El PE participa en el camí de protecció de masses, el diferencial respon al desequilibri i l'envolupant impedeix l'accés a parts actives. Cap d'aquestes descripcions implica cobrir les altres funcions.

**Criteri de correcció:** Relacionar tres elements amb tres funcions i distingir directe d'indirecte.
:::

## J. Resum i memorització

- Conductors: funció, color, secció i aïllament. Canalització: sistema, tapa, ambient i accés.
- Corrent excessiu, desequilibri i impuls de tensió són tres pistes diferents.
- Identifica la part tocada abans de classificar el contacte. No atribueixis una causa només perquè hagi actuat un dispositiu.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l06-fitxa-repas.json` abans de consultar-ne el revers.

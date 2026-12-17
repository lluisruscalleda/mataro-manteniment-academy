---
id: t17-l02-avaries-electriques
topic: 17
scope: specific
title: "Proteccions disparades, aïllament i connexions deteriorades"
officialFragment: "Manteniment d'instal·lacions elèctriques i d'il·luminació. Principals avaries i reparacions."
estimatedMinutes: 50
difficulty: intermediate
status: redactada
sources:
  - "RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-22, apartat 1.1. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-22"
  - "RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-24, apartats 3.5 i 4.1. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-24"
  - "RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-19, apartats 2.9 i 2.11. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-19"
  - "RD 614/2001, risc elèctric, art. 3. https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881#a3"
  - "RD 614/2001, risc elèctric, art. 4. https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881#a4"
  - "RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-03, apartats 3, 5 i 7. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-3"
  - "RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), art. 20. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#a2-2"
---

# Proteccions disparades, aïllament i connexions deteriorades

Interpretació de símptomes elèctrics i criteris professionals de reparació. Els patrons de fallada són hipòtesis tècniques, no diagnòstics reglamentaris.

## A. Objectius d'aprenentatge

- Diferenciar sobreintensitat, corrent diferencial i pèrdua d’aïllament.
- Raonar per què una connexió es pot escalfar sense disparar una protecció.
- Redactar una derivació que separi els fets de les hipòtesis i defineixi què cal acreditar.

## B. Introducció des de zero

«Ha saltat la llum» descriu una percepció. Pot haver fallat una única lluminària, una ordre comuna d’encesa o l’alimentació. Fins i tot si un informe identifica una protecció disparada, encara cal esbrinar per què ha actuat. Un dispar no equival a una protecció avariada.

## C. Teoria completa

### Tres fenòmens que cal separar

**Sobreintensitat.** És un corrent superior al valor de referència. Una sobrecàrrega pot aparèixer si massa receptors coincideixen en un circuit sense curtcircuit. Un curtcircuit estableix un camí de molt baixa impedància entre punts de potencial diferent i pot produir un corrent molt elevat. La ITC-BT-22, 1.1, exigeix protecció davant sobreintensitats: en sobrecàrrega cal garantir el límit admissible del conductor; en curtcircuit importa també la capacitat de tall en aquell punt. Augmentar el calibre per evitar interrupcions no és un criteri de reparació.

**Lectura tècnica.** Un interruptor automàtic magnetotèrmic combina una resposta tèrmica habitualment retardada a sobrecàrregues i una de magnètica ràpida davant corrents elevats. Una actuació més tardana amb molta demanda orienta cap a sobrecàrrega; una de sobtada també podria correspondre a un corrent transitori elevat. La durada percebuda no substitueix els resultats professionals ni identifica el punt de la fallada.

**Corrent diferencial residual.** El diferencial respon al desequilibri de corrents en el conjunt de conductors actius que supervisa. Una part del corrent pot tornar per un camí no previst. Les fuites de diversos equips poden sumar-se; humitat i deteriorament de l’aïllament són altres hipòtesis. Un diferencial pur no substitueix una protecció contra sobreintensitats. Existeixen equips combinats: si el registre no identifica la funció que ha actuat, no l’endevinis. La ITC-BT-24, 3.5, reconeix la protecció diferencial de corrent diferencial assignat de funcionament inferior o igual a 30 mA (mil·liamperes) com a complement contra contactes directes, no com a única mesura.

**Aïllament.** Els materials aïllants separen parts que no han de conduir entre si. La degradació tèrmica, mecànica o ambiental pot reduir-ne la resistència i afavorir derivacions o curtcircuits. La ITC-BT-19, 2.9, tracta resistència d’aïllament i rigidesa dielèctrica. En un informe cal identificar l’àmbit comprovat, condicions, resultat i criteri aplicable. Una simple coincidència amb la pluja no acredita una deficiència ni una ubicació.

### El punt calent i el criteri de reparació

**Model físic simplificat.** A corrent eficaç constant, la potència dissipada en una resistència és P = I² × R. Una unió deteriorada pot presentar més resistència de contacte i generar calor local sense que el corrent total superi el límit del circuit. L’escalfament pot al seu torn degradar l’aïllament. També són possibles ventilació deficient o un receptor avariat. Olor de cremat, enfosquiment i intermitències són senyals d’alerta, no proves d’una única causa.

**Resposta professional conceptual.** La ITC-BT-19, 2.11, regula les connexions; no admet la simple torsió dels conductors. L’encàrrec a l’empresa habilitada ha de perseguir una unió compatible i estable, valorar els danys tèrmics associats i recuperar la protecció i l’aïllament exigibles. Una fuita confirmada demana corregir el component o tram afectat i la causa ambiental. Una sobrecàrrega acreditada exigeix revisar l’adequació entre demanda, conductors i proteccions. Un curtcircuit confirmat exigeix eliminar l’origen del defecte i valorar-ne els danys. Cal justificació tècnica de qualsevol canvi de disseny i resultats de comprovació abans de donar la reparació per bona.

:::callout-warning
Simulació exclusivament documental. No es demana obrir equips, rearmar, reproduir avaries ni fer mesures. Davant fum o indicis de perill, prevalen l’alerta d’emergència i evitar l’exposició des d’un lloc segur, sense esperar a completar la fitxa.
:::

## D. Recursos visuals

| Fet documentat | Hipòtesi compatible | Dada que falta |
| --- | --- | --- |
| Dispar amb demanda elevada | Sobrecàrrega | Funció actuada i estudi de càrregues |
| Diferencial després de pluja | Fuita afavorida per humitat | Informe d’aïllament i abast |
| Dany tèrmic sense dispar | Resistència local elevada | Valoració d’unions i dany adjacent |
| Tot un sector apagat | Fallada comuna | Circuits afectats i estat del control |

## E. Aplicació al lloc de treball

En un centre cívic fictici es rep un avís de fum a la zona de preses. La persona receptora activa l’alerta prevista i comunica la zona que cal evitar. Ja en condicions segures, documenta hora, abast, ocupació i informació disponible. L’empresa habilitada assumeix la diagnosi i la reparació. La urgència no amplia les competències del personal municipal.

## F. Exemple resolt

Un informe fictici compara dos contactes amb el mateix corrent eficaç de 8 A (amperes). Les resistències són 0,01 i 0,05 Ω (ohms). No són valors de referència reglamentaris.

1. El factor comú és 8² = 64. La dissipació és 64 × 0,01 = 0,64 W i 64 × 0,05 = 3,2 W (watts).
2. El segon punt dissipa cinc vegades més potència amb el mateix corrent. Això explica per què l’absència d’un dispar no exclou un problema local.
3. No se’n dedueix la temperatura: també depèn de la dissipació tèrmica i de l’entorn. L’encàrrec demana avaluació de la connexió i de l’aïllament proper.

## G. Exercici pràctic independent

En un magatzem fictici, el registre indica «diferencial pur disparat» en dues tardes plujoses. A la mateixa hora hi ha diversos receptors nous en servei. No hi ha cap informe de mesures. Escriu dues hipòtesis diferents, una conclusió que rebutjaries i l’evidència per tancar el cas. Treballa només amb aquestes dades.

:::hint
Pensa en un camí de fuita i en l’efecte conjunt de diferents equips. Quin tipus de corrent detecta la protecció descrita?
:::

:::solution
Una possible entrada d’humitat pot afectar l’aïllament; també és possible una suma de fuites dels receptors nous. Cap de les dues queda confirmada. No s’ha demostrat una sobrecàrrega pel simple nombre d’equips. El gestor manté la restricció d’ús que determini el responsable preventiu i deriva el cas. Cal informe de l’empresa amb identificació de l’origen, correcció si escau, resultat sobre aïllament i protecció aplicables i condicions per recuperar el servei.

**Criteris:** dues hipòtesis diferenciades, límit de la inferència i evidència de sortida. És admissible considerar un receptor individual defectuós si es distingeix de la suma de fuites. Error habitual: donar la pluja per causa provada.
:::

## H. Test individual per subtema

Test de 10 preguntes: `question-bank/especific/tema-17/t17-l02-avaries-electriques.json`. Les explicacions distingeixen les obligacions dels criteris tècnics.

## I. Preguntes de desenvolupament

1. Per què seria insuficient anotar «automàtic espatllat»?

:::model-answer
L’actuació pot ser correcta. Cal separar tipus de dispositiu, funció activada i causa tècnica, i indicar què consta a l’informe.

**Criteri:** Diferenciar símptoma i defecte confirmat.
:::

2. Es pot descartar risc tèrmic quan la demanda no ha canviat?

:::model-answer
No. A igual corrent, una resistència de contacte més gran augmenta la potència local. La protecció de sobreintensitat no és un sensor de temperatura de cada unió.

**Criteri:** Explicar I²R i la limitació de la protecció.
:::

3. Què ha de resoldre una reparació d’aïllament amb humitat recurrent?

:::model-answer
Tant la integritat elèctrica afectada com la causa ambiental. Cal coordinar els oficis i obtenir una valoració professional amb els resultats aplicables.

**Criteri:** Incloure causa, conseqüència i comprovació.
:::

## J. Resum i memorització

- Sobreintensitat: magnitud del corrent. Diferencial: desequilibri. Aïllament: separació elèctrica.
- Cap dispar identifica per si sol la peça avariada. Cap absència de dispar demostra seguretat.
- Pregunta d’examen: si es duplica el corrent amb R constant, la potència dissipada es quadruplica.

Repassa les cinc targetes d’aquesta unitat i torna a justificar les decisions del cas sense consultar la solució.

**Fonts oficials consultades (BOE, text consolidat):**

- [RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-22, apartat 1.1](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-22)
- [RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-24, apartats 3.5 i 4.1](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-24)
- [RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-19, apartats 2.9 i 2.11](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-19)
- [RD 614/2001, risc elèctric, art. 3](https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881#a3)
- [RD 614/2001, risc elèctric, art. 4](https://www.boe.es/buscar/act.php?id=BOE-A-2001-11881#a4)
- [RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), ITC-BT-03, apartats 3, 5 i 7](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#ib-3)
- [RD 842/2002, Reglament electrotècnic per a baixa tensió (REBT), art. 20](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099#a2-2)

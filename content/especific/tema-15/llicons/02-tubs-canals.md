---
id: t15-l02-tubs-canals
topic: 15
scope: specific
title: "Canalitzacions: tubs, canals i registres"
officialFragment: "tubs i canals"
estimatedMinutes: 40
difficulty: intermediate
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-01, canalització elèctrica; ITC-BT-20, 2.1–2.2, especialment 2.2.1, 2.2.7 i 2.2.9; ITC-BT-21, 1.1, 2.1, 3.1, 3.2 i 4.1."
---

# Canalitzacions: tubs, canals i registres

## A. Objectius d'aprenentatge

- Distingir tub, canal, safata i registre a partir de la descripció.
- Relacionar la protecció del conjunt amb les característiques del cable.
- Detectar incompatibilitats en esquemes sense triar diàmetres ni executar muntatges.

## B. Introducció des de zero

Una línia d'un plànol pot representar tot un recorregut. La **canalització elèctrica** inclou els conductors i els elements de fixació i, si escau, de protecció mecànica. El tub buit és un dels seus possibles components.

## C. Teoria completa

### Llegir el sistema

- **Tub:** metàl·lic, no metàl·lic o compost. La ITC-BT-21 distingeix sistemes rígids, corbables, flexibles i enterrats. La denominació es refereix al diàmetre exterior; el fabricant declara el diàmetre interior mínim. Les unions han de conservar la protecció del sistema i la superfície interior no ha de presentar defectes lesius.
- **Canal protectora:** perfil de parets perforades o no amb tapa desmuntable. La tapa ha de quedar accessible. La protecció ha de mantenir-se en tot el sistema, d'acord amb les instruccions del fabricant.
- **Safata:** suport de cables. La ITC-BT-20, 2.2.9, preveu conductors aïllats amb coberta, unipolars o multipolars. No és una canal tancada pel fet de tenir parets laterals.
- **Registre:** facilita el pas i la retirada dels conductors; també pot fer de caixa de connexió o derivació si és adequat. No tot registre conté connexions.

### Compatibilitat documental

IP és el codi del grau de protecció de l'envolupant. En IP4X, el 4 correspon a l'entrada de cossos sòlids; la X no declara un grau davant de l'aigua. El codi no informa de si cal una eina per obrir la tapa.

| Cas del REBT | Lectura de la fitxa |
| --- | --- |
| Sota tub protector, ITC-BT-20, 2.2.1 | Tensió assignada no inferior a 450/750 V i tub segons la ITC-BT-21 |
| Canal IP4X o superior **i** tapa només amb eines, ITC-BT-21, 3.1 | S'hi admet conductor aïllat de 450/750 V; els mecanismes han de respectar la fixació del fabricant |
| Canal inferior a IP4X **o** tapa sense eines, mateix apartat | Només conductor aïllat sota coberta estanca, de tensió assignada mínima 300/500 V |

No confonguis tensió assignada i estanquitat. La taula 1 de la ITC-BT-20 és general; en els supòsits de canal anteriors s'apliquen les condicions específiques dels apartats 2.2.7 i 3.1 respectius. Si la classificació de la tapa és desconeguda, no donis el cas favorable per acreditat.

### Traçat i mantenibilitat

En tubs, el traçat segueix línies verticals, horitzontals o paral·leles a les arestes. Les corbes són contínues, sense reduccions inadmissibles. En trams rectes, la separació entre registres no supera 15 m; entre dos registres consecutius no hi ha més de tres corbes en angle. En canals el traçat indicat és preferent i la capacitat ha de permetre l'estesa i els accessoris. No s'hi traslladen automàticament les xifres dels tubs.

Els tubs metàl·lics accessibles requereixen terra i continuïtat elèctrica i no substitueixen el neutre ni el PE. Les canals conductores també requereixen terra i continuïtat; la ITC-BT-21, 4.1, remet al cas particular de canalitzacions prefabricades de la ITC-BT-18 en limitar-ne l'ús com a PE o neutre.

La ITC-BT-20, 2.1, tracta l'aïllament per a la tensió assignada més alta en circuits compartits, amb regles específiques de separació per a molt baixa tensió. En proximitat de conduccions no elèctriques, l'apartat 2.1.1 estableix almenys 3 cm entre superfícies exteriors i mesures davant calor o condensacions. La distància per si sola no resol aquests riscos. Cal facilitar inspecció, accés i identificació; si aquesta és difícil, cal plànol amb etiquetes o senyals llegibles i indelebles.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-01, canalització elèctrica; ITC-BT-20, 2.1–2.2, especialment 2.2.1, 2.2.7 i 2.2.9; ITC-BT-21, 1.1, 2.1, 3.1, 3.2 i 4.1.
:::

## D. Recursos visuals

```mermaid
flowchart TD
  A["Canal amb dades completes"] --> B{"IP4X o superior?"}
  B -->|Sí| C{"Tapa només amb eines?"}
  B -->|No| D["Coberta estanca i mínim 300/500 V"]
  C -->|Sí| E["S'admet conductor aïllat de 450/750 V"]
  C -->|No| D
```

## E. Aplicació al lloc de treball

En una reforma fictícia, una prestatgeria fixa oculta la tapa d'una canal i el plànol no distingeix dos ramals. L'informe ha de separar accessibilitat i identificació. Una etiqueta aclariria quin ramal és quin, però no alliberaria l'accés.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

Fitxa A: canal IP4X, tapa només amb eina, conductor aïllat 450/750 V sense coberta. Fitxa B: mateixa canalització declarada, però tapa sense eines.

1. La fitxa A reuneix les dues condicions de l'apartat 3.1 per admetre aquest conductor.
2. A la fitxa B, la tapa es pot obrir sense eines. Manca la coberta estanca exigida, encara que la tensió assignada superi el mínim del segon supòsit.
3. És una comparació d'una característica, no una certificació del sistema.

## G. Exercici pràctic independent

Un croquis té un tram de tub recte R1–R2 de 16 m, un altre R2–R3 amb quatre corbes en angle i una canal conductora amb tapa accessible però sense informació sobre continuïtat. Distingeix dues incompatibilitats i una dada pendent. Cita l'apartat aplicable.

:::hint
Els límits de distància i de nombre de corbes tenen supòsits diferents. El silenci d'un plànol no demostra una interrupció física.
:::

:::solution
R1–R2 supera els 15 m en recta; R2–R3 supera les tres corbes entre registres (ITC-BT-21, 2.1). A la canal cal documentar continuïtat i connexió a terra (4.1); la tapa accessible no les acredita. Es valora identificar els dos límits i distingir manca d'evidència de defecte provat.
:::

## H. Test individual per subtema

Test de 10 preguntes amb correcció raonada: `question-bank/especific/tema-15/t15-l02-tubs-canals.json`.

## I. Preguntes de desenvolupament

1. Per què el diàmetre de denominació no equival a espai útil?

:::model-answer
La denominació pren l'exterior, mentre que el fabricant declara l'interior mínim. L'espai depèn també dels conductors i accessoris.

**Criteri de correcció:** Separar les dues dimensions sense dimensionar.
:::

2. Com distingiries una canal d'una safata?

:::model-answer
La canal és un perfil amb tapa desmuntable; la safata és un suport on els conductors aïllats necessiten coberta. La perforació de la paret no decideix el tipus.

**Criteri de correcció:** Descriure la forma i una conseqüència per al cable.
:::

3. Per què no n'hi ha prou amb indicar «3 cm» al costat d'una canonada de vapor?

:::model-answer
La distància entre superfícies és un requisit, però també cal considerar temperatura i condensacions. El croquis pot no documentar aquestes proteccions.

**Criteri de correcció:** Identificar dos riscos i el límit de la dada geomètrica.
:::

## J. Resum i memorització

- Tub: diàmetre exterior de denominació; registres i corbes segons 2.1.
- Canal: comprova conjuntament IP i classificació de la tapa.
- Terra i continuïtat d'un tub metàl·lic accessible no el converteixen en PE.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l02-tubs-canals.json` abans de consultar-ne el revers.

---
id: t15-l04-sobretensions
topic: 15
scope: specific
title: "Sobretensions transitòries: origen, categories i protecció"
officialFragment: "proteccions contra sobreintensitats i sobretensions"
estimatedMinutes: 35
difficulty: intermediate
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-17, 1.2; ITC-BT-23, 1, 2.1, 2.2, 3, 3.1, 3.2 i 4, taula 1. Distinció pedagògica respecte de les sobretensions sostingudes."
---

# Sobretensions transitòries: origen, categories i protecció

## A. Objectius d'aprenentatge

- Diferenciar una sobretensió transitòria d'una sobreintensitat i d'una elevació sostinguda de tensió.
- Classificar situacions naturals i controlades amb les seves excepcions.
- Interpretar les categories de suport a impulsos sense seleccionar equips.

## B. Introducció des de zero

Un registre pot mostrar un pic molt breu de tensió després d'una commutació de xarxa. Encara que no hi hagi un excés sostingut de corrent, l'impuls pot afectar l'aïllament d'un equip. La pregunta correcta és quina tensió pot suportar l'equip i quina pot arribar-li.

## C. Teoria completa

### Abast exacte

La ITC-BT-23 tracta les **sobretensions transitòries** transmeses per la xarxa de distribució. En són exemples les associades a descàrregues atmosfèriques llunyanes, commutacions i defectes de xarxa. Dona indicacions per a línies d'alimentació principal de 230/400 V en corrent altern. No tracta l'impacte directe d'un llamp ni la protecció de senyals de mesura, control o telecomunicació.

Una tensió elevada que es manté és un fenomen diferent d'un impuls. Aquesta distinció és conceptual: no dedueixis de la ITC-BT-23 ni una durada universal ni una obligació concreta per a totes les sobretensions permanents. Un excés de corrent, en amperes, correspon a una altra magnitud. Els fenòmens poden coexistir.

### Què limita un protector?

Un dispositiu de protecció contra sobretensions (DPS) limita la sobretensió que arriba als equips. La **tensió residual** és la que encara hi pot haver durant l'impuls. La ITC-BT-23, 3.2, exigeix per als dispositius contra sobretensions d'origen atmosfèric un nivell de protecció inferior a la tensió suportada a impuls pels materials i equips previstos. També importen la ubicació, la coordinació dels aïllaments i la xarxa de terres. El DPS no substitueix el diferencial ni el magnetotèrmic.

Les quatre categories de suport dels equips no són els tres nivells de protecció en cascada (gruixuda, mitjana i fina) descrits a 2.1. La cascada redueix progressivament la sobretensió residual; les categories descriuen els equips. Un quilovolt (kV) són mil volts.

### Situació natural o controlada

- **Natural:** risc baix previst amb xarxa íntegrament subterrània. En el supòsit de 3.1, amb el suport dels equips de la taula 1, no es requereix protecció suplementària contra transitòries. S'hi assimila la línia aèria de conductors aïllats amb pantalla metàl·lica unida a terra als dos extrems.
- **Controlada per necessitat:** si l'alimentació incorpora línia aèria de conductors nus o aïllats, fora de l'equivalència anterior, es considera necessària protecció d'origen atmosfèric a l'origen. La ITC preveu protecció a l'edifici o a la línia aèria prou a prop de l'origen.
- **Controlada per conveniència:** fins i tot en situació natural pot convenir protecció addicional per continuïtat del servei, valor dels equips o pèrdues irreparables. No converteix qualsevol edifici municipal en un cas obligatori pel sol fet de ser públic.

L'apartat 4 admet suports inferiors als de la taula si el risc és acceptable en situació natural o si la protecció és adequada en situació controlada. L'excepció s'ha de justificar: no es pressuposa.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-17, 1.2; ITC-BT-23, 1, 2.1, 2.2, 3, 3.1, 3.2 i 4, taula 1. Distinció pedagògica respecte de les sobretensions sostingudes.
:::

## D. Recursos visuals

**Lectura de la taula 1 de la ITC-BT-23:** fila de 230/400 V trifàsic o 230 V monofàsic. Els valors són de suport a impuls, no de servei.

| Categoria | Exemple de la ITC | Suport |
| --- | --- | --- |
| IV | Comptador a l'origen, abans del quadre | 6 kV |
| III | Armari de distribució, aparellatge fix | 4 kV |
| II | Eina portàtil o electrodomèstic | 2,5 kV |
| I | Ordinador o electrònica molt sensible amb protecció externa prevista | 1,5 kV |

```mermaid
flowchart LR
  A["Impuls de xarxa"] --> B["Limitació coordinada"]
  B --> C["Tensió residual"]
  C --> D["Equip amb suport a impuls declarat"]
```

## E. Aplicació al lloc de treball

En un arxiu municipal fictici amb equips de digitalització, l'informe pot recomanar estudiar la protecció de l'alimentació per evitar pèrdues irreparables. Si també s'han malmès ports de dades, cal separar aquest altre circuit: la ITC-BT-23 no el resol.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

Un centre té xarxa íntegrament subterrània, risc baix i equips amb el suport de la taula 1. La memòria recomana protecció per continuïtat d'un servei crític.

1. El punt de partida és natural segons 3.1.
2. La recomanació té sentit segons 3.2: la decisió d'afegir protecció porta a una situació controlada per conveniència.
3. No es pot afirmar que hi hagi un tram aeri ni que l'equip quedi protegit davant l'impacte directe d'un llamp.

## G. Exercici pràctic independent

En tres expedients, classifica el que es pot afirmar: A, tram aeri nu i últims metres soterrats; B, línia aèria aïllada amb pantalla metàl·lica a terra als dos extrems i risc baix; C, pujada de tensió sostinguda en una línia de dades. Afegeix la categoria de l'armari de distribució de l'expedient A.

:::hint
Considera tot el recorregut, l'equivalència expressa del 3.1 i els límits del punt 1.
:::

:::solution
A: situació controlada per tram aeri nu; l'armari de distribució figura a III. B: equivalència amb subterrània; amb el risc baix indicat, situació natural de partida. C: ni el fenomen sostingut ni la línia de dades corresponen al supòsit de transitòries de l'alimentació principal. Cal justificar les tres classificacions i no confondre categoria de l'equip amb tipus de protecció.
:::

## H. Test individual per subtema

Test de 10 preguntes amb correcció raonada: `question-bank/especific/tema-15/t15-l04-sobretensions.json`.

## I. Preguntes de desenvolupament

1. Per què un comptador i un ordinador poden tenir categories diferents a la mateixa tensió de servei?

:::model-answer
La categoria expressa el suport a impuls segons funció i ubicació. El comptador a l'origen és exemple de IV i l'ordinador sensible de I.

**Criteri de correcció:** Separar tensió de servei i impuls i aportar els dos exemples.
:::

2. Quina diferència hi ha entre els dos motius de situació controlada?

:::model-answer
En el tram aeri no equivalent cal protecció atmosfèrica a l'origen. En un cas natural es pot afegir per conveniència, per exemple per continuïtat.

**Criteri de correcció:** Contrastar necessitat i conveniència, amb l'excepció de la pantalla.
:::

3. Què no permet concloure la presència d'un DPS de transitòries?

:::model-answer
No demostra protecció contra sobrecàrregues, contactes, impacte directe del llamp o pujades sostingudes. Cal interpretar-ne l'abast i la coordinació amb els equips.

**Criteri de correcció:** Citar dos límits diferents i la funció de limitació.
:::

## J. Resum i memorització

- Pic de tensió i excés de corrent són fenòmens diferents.
- Natural: baix risc en xarxa subterrània o equivalent. Controlada: necessitat o conveniència justificada.
- A 230/400 V, categories IV–III–II–I: 6–4–2,5–1,5 kV a impuls.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l04-sobretensions.json` abans de consultar-ne el revers.

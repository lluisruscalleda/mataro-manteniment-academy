---
id: t15-l03-sobreintensitats
topic: 15
scope: specific
title: "Sobreintensitats: magnetotèrmics i fusibles"
officialFragment: "proteccions contra sobreintensitats"
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-01, sobreintensitat, corrents de sobrecàrrega i curtcircuit franc, fusible, interruptors, tall omnipolar i poder de tall; ITC-BT-17, 1.2 i 1.3; ITC-BT-22, 1.1 i 1.2."
---

# Sobreintensitats: magnetotèrmics i fusibles

## A. Objectius d'aprenentatge

- Reconèixer una sobrecàrrega i un curtcircuit franc sense diagnosticar a partir d'un únic símptoma.
- Explicar què protegeixen un magnetotèrmic i un fusible calibrat.
- Distingir corrent admissible, poder de tall i corrent diferencial.

## B. Introducció des de zero

Si massa receptors funcionen alhora, pot circular massa corrent sense cap avaria interna. Si un defecte uneix dos conductors actius a diferent potencial amb una impedància gairebé nul·la, també pot circular massa corrent. El resultat comú és una **sobreintensitat**, però el mecanisme i les exigències de protecció no són els mateixos.

## C. Teoria completa

### Identificar el fenomen

En un conductor hi ha sobreintensitat quan se supera el corrent admissible. L'escalfament per efecte Joule creix amb el quadrat del corrent a resistència constant: un excés sostingut pot deteriorar l'aïllament. Aquesta explicació física no fixa un temps reglamentari de tall.

| Dada del cas | Interpretació | Límit de la conclusió |
| --- | --- | --- |
| Receptors sans, excés de corrent per simultaneïtat | Sobrecàrrega en el sentit de la ITC-BT-01 | No cal un pont entre conductors |
| Defecte d'impedància negligible entre dos actius normalment a potencial diferent | Curtcircuit franc | Un simple tall de servei no demostra aquestes condicions |
| Informe que només diu «ha actuat una protecció» | Fet observat | Falta l'aparell i la causa |

La impedància és l'oposició al pas del corrent altern. La ITC-BT-01 defineix el corrent de sobrecàrrega en absència de fallada elèctrica; la ITC-BT-22, 1.1, en enumerar causes, també esmenta defectes d'aïllament de gran impedància dins les sobrecàrregues i cita les descàrregues atmosfèriques com a possible causa de sobreintensitat. No tot defecte és un curtcircuit franc.

### Què fa cada aparell?

**Magnetotèrmic.** Interruptor automàtic amb protecció contra sobrecàrregues i curtcircuits. Com a explicació funcional del tipus convencional, el disparador tèrmic respon a l'escalfament acumulat i el magnètic actua ràpidament davant corrents prou elevats. No s'infereix una corba, un llindar ni una causa real del temps percebut per un usuari.

**Fusible.** Interromp per fusió d'un element quan el corrent excedeix un valor durant un temps determinat. La ITC-BT-22 admet fusibles calibrats de característiques adequades per a sobrecàrrega i per a curtcircuit. No qualsevol fusible cobreix totes dues funcions. La fusió no és una obertura rearmable.

**Diferencial simple.** Respon al corrent diferencial residual, és a dir, al desequilibri dels corrents dels conductors actius. No substitueix les proteccions anteriors. Un aparell combinat pot integrar funcions diferents si les té especificades.

### Llegir el quadre sense intervenir-hi

La ITC-BT-17, 1.2, diferencia l'interruptor general automàtic (IGA), independent de l'interruptor de control de potència (ICP), i les proteccions dels circuits interiors. El **tall omnipolar** afecta tots els conductors actius; no significa que el PE sigui un pol de servei ni que tots els pols hagin de portar la mateixa detecció.

Contra sobrecàrregues s'ha de garantir el límit admissible del conductor. Contra curtcircuits, el **poder de tall** expressa el corrent que l'aparell és capaç d'interrompre en condicions prescrites; ha de respondre al curtcircuit previsible en aquell punt. El mínim de 4.500 A de la ITC-BT-17, 1.3, correspon a l'IGA i no elimina l'exigència de suficiència. No és el corrent normal d'ús.

Regla de la ITC-BT-22, 1.1.b: protecció contra curtcircuits a l'origen de cada circuit. En derivacions d'un principal es pot admetre una protecció general comuna contra curtcircuits si els cobreix tots i cada derivat disposa de protecció de sobrecàrrega. L'apartat 1.2 diferencia esquemes i conductors: aquesta excepció no autoritza suprimir proteccions de manera general.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-01, sobreintensitat, corrents de sobrecàrrega i curtcircuit franc, fusible, interruptors, tall omnipolar i poder de tall; ITC-BT-17, 1.2 i 1.3; ITC-BT-22, 1.1 i 1.2.
:::

## D. Recursos visuals

```mermaid
flowchart TD
  A["Excés de corrent"] --> B["Sobrecàrrega per receptors"]
  A --> C["Curtcircuit franc"]
  B --> D["Garantir el límit admissible del conductor"]
  C --> E["Interrompre el corrent de defecte previsible"]
  D --> F["Automàtic o fusible de característiques adequades"]
  E --> F
```

L'esquema representa dos casos d'estudi, no una llista exhaustiva de causes.

## E. Aplicació al lloc de treball

En un pavelló, la consergeria comunica un tall durant una activitat. Un bon informe identifica l'espai afectat, els usos simultanis i quin dispositiu figura a l'informe tècnic, si consta. No proposa augmentar el calibre: es podria deixar el conductor sense protecció adequada.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

Informe A: receptors sans i excés sostingut sobre el corrent admissible. Informe B: defecte d'impedància negligible entre fase i neutre a potencial diferent.

1. A és una sobrecàrrega: hi ha excés de demanda sense fallada. La referència és el límit del conductor.
2. B descriu un curtcircuit franc: hi ha dos actius i un camí de molt baixa impedància. El poder de tall ha de ser suficient per al curtcircuit previsible al punt de connexió del dispositiu.
3. Un magnetotèrmic pot cobrir ambdues funcions. Saber que ha actuat no permet triar entre A i B.

## G. Exercici pràctic independent

L'esquema d'un arxiu assigna una protecció comuna contra curtcircuits a dos circuits derivats. El document acredita cobertura de tots dos però només especifica protecció de sobrecàrrega al primer. El redactor diu que el segon ja té un diferencial simple. Valora la justificació i indica què falta.

:::hint
Llegeix per separat la columna de sobrecàrregues i la de curtcircuits. El diferencial compara corrents, no limita per si sol el corrent de servei.
:::

:::solution
La protecció comuna pot satisfer la part de curtcircuits en el supòsit de l'apartat 1.1.b. Falta justificar la protecció de sobrecàrrega del segon derivat. El diferencial simple no cobreix aquesta funció. La resposta ha d'identificar què consta, què falta i per què no es pot validar l'excepció amb la informació disponible.
:::

## H. Test individual per subtema

Test de 10 preguntes amb correcció raonada: `question-bank/especific/tema-15/t15-l03-sobreintensitats.json`.

## I. Preguntes de desenvolupament

1. Quina diferència hi ha entre corrent admissible i poder de tall?

:::model-answer
El primer limita el corrent suportable pel conductor en les seves condicions. El segon descriu la capacitat d'interrupció de l'aparell en condicions prescrites.

**Criteri de correcció:** Assignar cada magnitud a l'element correcte i explicar-ne la funció.
:::

2. En què difereixen un fusible i un magnetotèrmic convencional?

:::model-answer
El fusible actua per fusió; el magnetotèrmic obre contactes mitjançant disparadors tèrmic i magnètic. L'adequació depèn de les característiques de cada dispositiu.

**Criteri de correcció:** Descriure els dos mecanismes sense atribuir cobertura universal.
:::

3. Per què és insuficient la frase «l'IGA compleix el mínim»?

:::model-answer
Els 4.500 A són el mínim de poder de tall de l'IGA. També se n'ha d'acreditar la suficiència davant del curtcircuit previsible al punt d'instal·lació.

**Criteri de correcció:** Citar àmbit, magnitud i segona condició.
:::

## J. Resum i memorització

- Sobrecàrrega per demanda: excés sense fallada. Curtcircuit franc: defecte de molt baixa impedància entre actius a diferent potencial.
- Fusible: fusió. Magnetotèrmic: tall automàtic. Diferencial simple: desequilibri.
- No confonguis poder de tall amb corrent de servei ni un símptoma amb una causa.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l03-sobreintensitats.json` abans de consultar-ne el revers.

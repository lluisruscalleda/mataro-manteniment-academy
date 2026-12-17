---
id: t15-l05-contactes-terra
topic: 15
scope: specific
title: "Contactes directes i indirectes: diferencial i posada a terra"
officialFragment: "proteccions contra contactes directes i indirectes"
estimatedMinutes: 50
difficulty: advanced
status: redactada
sources:
  - "Reial decret 842/2002, de 2 d’agost. REBT, BOE-A-2002-18099. Text consolidat, darrera actualització publicada el 03/09/2025. https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099"
  - "ITC-BT-01, contacte directe i indirecte, massa i corrent diferencial residual; ITC-BT-08, 1.1 i 1.2; ITC-BT-17, 1.2; ITC-BT-18, 1, 2 i 3.1–3.4; ITC-BT-24, 2, 3.1–3.5, 4.1–4.1.2 i 4.2."
---

# Contactes directes i indirectes: diferencial i posada a terra

## A. Objectius d'aprenentatge

- Distingir part activa, massa i element conductor aliè al circuit.
- Explicar la protecció davant de cada tipus de contacte i el límit del diferencial.
- Identificar la cadena de terra d'un esquema TT i la necessitat de coordinació amb el tall automàtic.

## B. Introducció des de zero

En un dibuix, una fase i la carcassa metàl·lica d'un motor poden aparèixer sota tensió. La pregunta decisiva és **per què**: la fase és una part activa; la carcassa, normalment aïllada, només hi ha quedat per un defecte. El risc és real en tots dos casos, però la classificació canvia.

## C. Teoria completa

### Contacte directe: part activa

Hi ha contacte directe si una persona entra en contacte amb una part activa. Si només hi ha una part activa accessible, parlem de risc de contacte, no d'un accident ja produït. La ITC-BT-24, 3, preveu:

- **Aïllament** que només es pugui eliminar destruint-lo. Pintura, vernís o laca no són per si sols suficients.
- **Barreres o envolupants** robustes i fixades. Regla general: almenys IP XXB davant l'accés a parts actives. Per a superfícies superiors horitzontals fàcilment accessibles, IP4X o IP XXD com a mínim. L'apartat 3.2 preveu precaucions específiques si calen obertures més grans.
- **Obstacles o allunyament:** només eviten contactes fortuïts; a la pràctica es limiten a locals de servei elèctric accessibles només a personal autoritzat. No equivalen a una protecció completa en una sala pública.
- **Diferencial amb corrent diferencial assignat de funcionament ≤ 30 mA:** protecció complementària si falla una altra mesura o hi ha imprudència. No substitueix les mesures anteriors. Els mil·liamperes (mA) expressen corrent; no són una tensió ni un límit segur per al cos.

### Com reconèixer el diferencial

El corrent diferencial residual és la suma algebraica dels corrents instantanis de **tots els actius** en un punt. En una representació monofàsica ideal, si el corrent que va per fase retorna íntegrament pel neutre, la suma amb signes és zero. Si part retorna per un altre camí, hi pot haver desequilibri. L'interruptor diferencial obre els contactes quan es compleixen les condicions d'actuació corresponents.

Un excés de corrent equilibrat pot passar inadvertit a un diferencial simple. També hi pot haver un contacte entre actius sense desequilibri detectable. El corrent assignat de servei de l'aparell no s'ha de confondre amb la sensibilitat diferencial. La ITC-BT-17, 1.2, permet diferencials per circuit o grup en lloc del general si tots els circuits queden protegits; si n'hi ha en sèrie, cal selectivitat, és a dir, coordinació perquè actuï el que correspon.

### Contacte indirecte: massa en defecte

Una **massa** és, en el cas típic, la part metàl·lica d'un aparell normalment aïllada de les parts actives. Si un defecte d'aïllament hi porta tensió i algú la toca, hi ha contacte indirecte. No tot metall exterior a un equip és una massa: una conducció metàl·lica aliena pot introduir un potencial i s'ha d'estudiar com a element conductor.

El **tall automàtic** limita el temps que es manté una tensió de contacte perillosa. La **posada a terra** limita tensions respecte de terra, facilita el pas dels corrents de defecte o descàrrega i afavoreix l'actuació de proteccions. És una unió directa a una presa amb elèctrodes al terreny, sense fusible interposat. No és un interruptor ni garanteix potencial nul.

El conductor de protecció (PE) uneix les masses al circuit de protecció; el conductor de terra enllaça amb la presa. Al born principal conflueixen conductors de terra, de protecció i d'unió equipotencial principal, i els de terra funcional si cal. L'equipotencialitat redueix diferències de potencial entre elements conductors.

### Esquema i mesura han de ser compatibles

En **TT** hi ha un punt de l'alimentació a terra i les masses de la instal·lació receptora tenen una presa separada de la de l'alimentació. Les masses protegides per un mateix dispositiu comparteixen presa mitjançant PE. La condició de la ITC-BT-24, 4.1.2, és `RA × Ia ≤ U`: RA suma les resistències de la presa i dels conductors de protecció de les masses; Ia és el corrent que assegura l'actuació automàtica (l'assignat diferencial quan correspon); U és el límit convencional de contacte aplicable al cas. És una relació per interpretar informes, no una pauta de càlcul. En TT s'admeten diferencials; la protecció de màxima intensitat només és aplicable amb RA molt baixa i les condicions de funcionament exigides.

En **TN** les masses s'uneixen mitjançant protecció al punt de l'alimentació connectat a terra. En la variant **TN-C**, amb neutre i protecció comuns, no es poden utilitzar dispositius diferencials. No traslladis la regla TT a qualsevol xarxa.

Altres mesures contra contactes indirectes inclouen equips de **classe II** amb aïllament doble o reforçat. Per als dos tipus de contacte conjuntament, la **molt baixa tensió de seguretat (MBTS)** requereix alhora tensió dins el camp establert, font de seguretat i circuits conformes a les regles que cita l'apartat 2. Una xifra de volts sola no acredita MBTS.

:::callout-legal
**Font normativa:** [Reglament electrotècnic per a baixa tensió (REBT), text consolidat del BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-18099). Darrera actualització publicada el 03/09/2025. ITC-BT-01, contacte directe i indirecte, massa i corrent diferencial residual; ITC-BT-08, 1.1 i 1.2; ITC-BT-17, 1.2; ITC-BT-18, 1, 2 i 3.1–3.4; ITC-BT-24, 2, 3.1–3.5, 4.1–4.1.2 i 4.2.
:::

## D. Recursos visuals

```mermaid
flowchart TD
  A["Part tocada"] --> B["Activa en servei normal: directe"]
  A --> C["Massa en tensió per defecte: indirecte"]
  B --> D["Aïllament o envolupant"]
  B --> E["Diferencial de fins a 30 mA: complement"]
  C --> F["Exemple TT: PE, terra i tall coordinat"]
  C --> G["Alternativa preventiva: classe II"]
```

Cadena funcional d'un cas TT: **massa → PE → born principal → conductor de terra → presa de terra de la instal·lació**. El diferencial supervisa els corrents dels actius; no és una baula en sèrie d'aquesta cadena.

## E. Aplicació al lloc de treball

En una escola fictícia es comunica una carcassa sospitosa i un altre avís indica una envolupant trencada. La prioritat és evitar l'exposició de les persones i comunicar urgentment el risc. Al registre, separa el risc indirecte possible del risc d'accés a una part activa. No s'ha de confirmar la sospita per contacte.

:::callout-warning
Simulació documental amb dades fictícies. No obris equips, no facis proves ni rearmaments i no manipulis la instal·lació. En cas de risc, evita l'accés des d'un lloc segur i avisa el personal habilitat. Els esquemes serveixen per identificar funcions, no per projectar ni executar instal·lacions.
:::

## F. Exemple resolt

Un informe tècnic acredita una fallada d'aïllament entre una fase i la carcassa d'un motor TT. No hi ha constància que ningú l'hagi tocada.

1. La carcassa és la massa. Hi ha risc de contacte indirecte; no consta cap contacte consumat.
2. L'informe ha de permetre valorar la continuïtat del PE, la presa comuna de les masses del mateix grup i la coordinació del tall.
3. Una anotació «té diferencial» no prova tota la cadena ni la idoneïtat de la seva actuació.

## G. Exercici pràctic independent

En un dossier d'una sala pública hi ha tres dibuixos: A, born actiu accessible i diferencial de 30 mA; B, receptor marcat de classe II amb aïllament reforçat documentat; C, font amb una tensió baixa indicada però sense dades del circuit. Identifica el risc o la mesura i decideix quina afirmació no es pot donar per bona en cada cas.

:::hint
En A distingeix complement i mesura principal. En B compara doble i reforçat. En C busca les tres condicions de MBTS.
:::

:::solution
A: risc directe; el diferencial de 30 mA no compensa per si sol l'accés al born. B: protecció contra indirectes per classe II; no cal deduir dues capes visibles, perquè el reforçat és equivalent. C: la tensió sola no prova MBTS; falten la qualificació de la font i les condicions del circuit, a més de verificar el camp de tensió. Es valora la classificació i una limitació explícita per cas.
:::

## H. Test individual per subtema

Test de 10 preguntes amb correcció raonada: `question-bank/especific/tema-15/t15-l05-contactes-terra.json`.

## I. Preguntes de desenvolupament

1. Com pot haver-hi sobrecàrrega sense actuació diferencial?

:::model-answer
En el model monofàsic, un corrent excessiu pot tornar íntegrament pel neutre. La suma dels actius és zero però el límit del conductor es pot superar.

**Criteri de correcció:** Diferenciar desequilibri i excés de corrent.
:::

2. Per què no n'hi ha prou amb una presa de terra en TT?

:::model-answer
La presa no obre el circuit. Les masses del grup han de tenir PE i presa comuna i el dispositiu ha d'assegurar el tall coordinat amb la resistència i la tensió límit aplicable.

**Criteri de correcció:** Identificar connexió, dispositiu i finalitat temporal.
:::

3. Quin és el doble paper possible del diferencial?

:::model-answer
Pot intervenir en el tall automàtic contra indirectes en un esquema compatible i, amb corrent diferencial assignat de fins a 30 mA, complementar altres mesures contra directes.

**Criteri de correcció:** Distingir els dos papers i no universalitzar-los a TN-C.
:::

## J. Resum i memorització

- Directe: part activa. Indirecte: part en tensió per defecte d'aïllament.
- Davant contactes directes, ≤ 30 mA és complement, no substitució.
- En TT, presa separada de la de la font i comuna per a les masses d'un mateix grup protegit.
- Classe II: doble o reforçat. MBTS: tensió, font i circuit.

Repàs actiu: respon les cinc targetes de `flashcards/especific/tema-15/t15-l05-contactes-terra.json` abans de consultar-ne el revers.

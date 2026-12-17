---
id: t16-l05-energia-manteniment
topic: 16
scope: specific
title: "Ampliació: consum, estalvi i manteniment"
officialFragment: "Il·luminació. Conceptes bàsics de luminotècnia, il·luminació d'interiors."
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "U.S. Energy Information Administration, Measuring electricity: watt, Wh i kWh · https://www.eia.gov/energyexplained/electricity/measuring-electricity.php"
  - "CTE DB HE 3, §§ 1 i 3.1–3.4, p. 23–26: àmbit, límits i control · https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=23"
  - "CTE DB HE, annex A, p. 44: valor d’eficiència energètica de la instal·lació · https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=44"
  - "CTE DB HE 3, §§ 4 i 5.4, p. 27: justificació i manteniment · https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=27"
  - "RD 1890/2008, ITC-EA-06, §§ 1–3: degradació i registre · https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#it-6"
  - "RD 1890/2008, ITC-EA-01, § 1: potència i factors d’utilització i manteniment (exterior) · https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#it"
  - "RD 1890/2008, Reglament, art. 2: àmbit i exclusions · https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#a2"
---

# Ampliació: consum, estalvi i manteniment

:::callout-info
**C1-04 · Tema 16.** Ampliació pedagògica: eficiència energètica, control i manteniment. No amplia l’enunciat oficial. Tots els casos són ficticis i es resolen només sobre paper, sense manipular instal·lacions.
:::

## A. Objectius d'aprenentatge

- Calcular energia i estalvi amb horaris comparables.
- Interpretar el VEEI i delimitar el DB HE 3.
- Distingir plans i registres de manteniment interiors i exteriors.

## B. Introducció des de zero

Una instal·lació amb menys watts pot gastar més si funciona més hores. Una altra pot reduir consum deixant a les fosques la zona de lectura. L’estalvi només és comparable quan s’explicita el període i s’ha comprovat el servei.

## C. Teoria completa

### Energia de dos escenaris

`Q = N · P · h / 1.000`. Q és energia elèctrica (kWh), N el nombre d’equips iguals, P la potència activa real de cada conjunt amb auxiliars (W) i h les hores de funcionament al règim indicat durant el període. El divisor converteix Wh en kWh. Amb 12 equips de 50 W durant 2.000 h s’obtenen **1.200 kWh**. No són kW/h. Per a regulació variable es calculen trams de potència constant, inclosa l’espera quan pertoqui, i se sumen les energies, sense solapar temps d’un mateix equip.

`ΔQ = Qbase − Qnova` és l’estalvi absolut en kWh per al mateix període. Si es passa de 1.200 a 900 kWh, s’estalvien **300 kWh**. Un resultat negatiu indica increment, no s’ha d’eliminar el signe. `Estalvi (%) = 100 · ΔQ / Qbase`, amb Qbase positiva en kWh. Aquí dona **25 %**. No es divideix pel consum nou ni es dona un percentatge si la base és zero. Un canvi d’horaris pot explicar part del resultat: no l’atribueixis tot a la font.

### Eficiència reglamentària interior

**CTE DB HE 3.** Inclou instal·lacions interiors d’edificis nous i determinades intervencions: renovació o ampliació parcial, canvi d’ús característic o d’activitat d’una zona. Entre les exclusions hi ha l’interior d’habitatges i l’emergència. En l’edifici existent, el canvi d’ús característic o la combinació de superfície útil total final superior a 1.000 m² i renovació de més del 25 % de superfície il·luminada comporten l’aplicació a la instal·lació interior de tot l’edifici. En una renovació parcial ordinària, s’adequa la part renovada als límits per activitat i s’hi incorporen els controls obligatoris que pertoquin. En canvis d’activitat amb límit més baix s’adequa aquella zona.

`VEEI = 100 · P / (S · Em)`. Valor d’eficiència energètica de la instal·lació, en W/m² per cada 100 lx. P ara és la potència **total** de làmpades i auxiliars en W, S la superfície il·luminada en m² i Em la il·luminància mitjana horitzontal mantinguda en lx; S i Em positives, referides al mateix recinte. Amb 600 W, 100 m² i 300 lx dona **2,0**. Per a ús administratiu general del cas, queda per sota del límit 3,0 de la taula 3.1-HE3. No s’hi suma l’emergència ni es multiplica un altre cop pel nombre d’equips. Un VEEI baix és favorable a igual servei, però no acredita potència màxima, control ni confort.

Els apartats 3.2 a 3.4 diferencien límit de potència per superfície, control i aprofitament de llum natural. En l’àmbit corresponent es preveuen comandament manual extern al quadre i enceses per horari centralitzat; en zones d’ús esporàdic es pot substituir el segon per detecció de presència temporitzada o temporització per polsador. La regulació automàtica proporcional per aportació natural depèn de les condicions de l’apartat 3.4; no es dedueix només de veure una finestra.

### Mantenir prestacions

En interior, HE 3 § 5.4 remet al pla del Llibre de l’edifici per a operacions i periodicitat i hi demana documentar les intervencions. En exterior subjecte al RD 1890/2008, la ITC-EA-06 relaciona pèrdua de flux, supervivència, envelliment i brutícia amb el manteniment. `Fm = Eservei / Einicial` compara les mitjanes en lx de la mateixa zona i règim al cap del temps i a l’inici, amb denominador positiu. Si passen de 25 a 20 lx, el factor és **0,80** sense unitat, no una pèrdua del 80 %. La ITC el preveu inferior a 1; un quocient superior suggereix revisar comparabilitat o canvis abans d’interpretar-lo així.

La ITC-EA-06 § 3 preveu manteniment per instal·lador autoritzat en baixa tensió i registre correlatiu, per duplicat amb còpia al titular, conservat almenys cinc anys des de cada operació. Inclou titulars, ubicació, ordres preventives i correctives, data, operacions i personal, així com consum anual, horaris, energia activa i reactiva amb discriminació horària, factor de potència i nivells mantinguts. No és una freqüència universal de substitució.

## D. Recursos visuals

| Indicador | Pregunta | Lectura a igual servei |
|---|---|---|
| lm/W | Quina llum surt per watt? | Més és millor en aquesta dimensió |
| VEEI | Quina potència normalitzada necessita el recinte? | Menys és millor |
| kWh | Quanta energia es consumeix al període? | Depèn també de les hores |
| Fm | Quina fracció del nivell es conserva? | No equival al percentatge perdut |

## E. Aplicació al lloc de treball

Per revisar una biblioteca, compara períodes amb ocupació i llum diürna semblants, comprova registres de regulació i nivells mantinguts i separa incidències, intervencions planificades i cost. Una caiguda progressiva de nivells pot justificar una revisió del pla; una zona sobtadament fosca exigeix comunicar la incidència. Cap patró aïllat demostra una avaria concreta.

## F. Exemple resolt

Cas simulat: 20 equips de 40 W funcionen 2.500 h anuals: **2.000 kWh**. La proposta manté 20 equips a 30 W i redueix a 2.000 h: **1.200 kWh**. L’estalvi de **800 kWh (40 %)** es descompon així: només amb el canvi de potència i 2.500 h serien 1.500 kWh, és a dir, 500 kWh menys; el canvi d’horari n’aporta 300 més. Cal demostrar equivalència de servei.

## G. Exercici pràctic independent

Una sala passa de 15 equips de 32 W i 1.500 h a 12 de 30 W i 2.200 h en un any. Calcula les energies, l’estalvi absolut i relatiu i el VEEI nou si hi ha 60 m² i 300 lx mantinguts. Els watts ja inclouen auxiliars. No es coneix l’ús normatiu.

:::hint
Calcula primer els watts totals de cada escenari. Només el consum anual necessita les hores.
:::

:::solution
Els totals són 480 i 360 W. Les energies són **720 i 792 kWh**. Resulten **−72 kWh i −10 %** d’estalvi: hi ha increment. VEEI nou: 100 · 360 / (60 · 300) = **2,0 W/m² per 100 lx**. Sense ús no es tria límit. Es valora mantenir el signe i no introduir hores al VEEI; també es pot treballar directament en kW per a l’energia.
:::

## H. Test individual per subtema

Deu preguntes amb quatre opcions i una única resposta correcta: `question-bank/especific/tema-16/t16-l05-energia-manteniment.json`.

## I. Preguntes de desenvolupament

1. Per què un detector pot reduir kWh sense modificar el VEEI calculat?

:::model-answer
Pot canviar les hores d’encesa i deixar iguals potència de projecte, superfície i nivell mantingut.

**Criteri de correcció:** Diferencia temps i paràmetres de disseny.
:::

2. Es pot importar el registre exterior a qualsevol aula com a obligació?

:::model-answer
No. En interior s’ha de verificar HE 3 i el pla del Llibre de l’edifici; la ITC-EA-06 té un altre àmbit.

**Criteri de correcció:** Cita dos àmbits i els documents respectius.
:::

3. Com separaries pèrdua de flux i canvi d’horari?

:::model-answer
Compararia nivells amb la mateixa configuració, pla i aportació natural, i després consums i temps d’encesa registrats.

**Criteri de correcció:** Demana evidència fotomètrica i temporal.
:::

## J. Resum i memorització

**W descriu potència; kWh acumula energia; VEEI normalitza una instal·lació; Fm segueix el servei.** Pregunta d’examen: pot baixar la potència i augmentar el consum? Sí, si canvien prou les hores.

Repàs actiu: respon les cinc targetes de la lliçó abans de consultar-ne el revers.

### Fonts consultades

- [U.S. Energy Information Administration, Measuring electricity: watt, Wh i kWh](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php)
- [CTE DB HE 3, §§ 1 i 3.1–3.4, p. 23–26: àmbit, límits i control](https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=23)
- [CTE DB HE, annex A, p. 44: valor d’eficiència energètica de la instal·lació](https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=44)
- [CTE DB HE 3, §§ 4 i 5.4, p. 27: justificació i manteniment](https://www.codigotecnico.org/pdf/Documentos/HE/DBHE.pdf#page=27)
- [RD 1890/2008, ITC-EA-06, §§ 1–3: degradació i registre](https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#it-6)
- [RD 1890/2008, ITC-EA-01, § 1: potència i factors d’utilització i manteniment (exterior)](https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#it)
- [RD 1890/2008, Reglament, art. 2: àmbit i exclusions](https://www.boe.es/buscar/act.php?id=BOE-A-2008-18634#a2)

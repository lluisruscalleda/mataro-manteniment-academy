---
id: t18-l05-fitxa-repas
topic: 18
scope: specific
title: "Fitxa de repàs del tema 18"
officialFragment: "Instal·lacions de veu i dades. Conceptes generals. Components i materials."
estimatedMinutes: 35
difficulty: intermediate
status: redactada
sources:
  - "The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia — https://www.thefoa.org/tech/ref/premises/overview.html"
  - "The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation — https://www.thefoa.org/tech/ref/premises/design.html"
  - "BOE, RD 346/2011, Reglament annex, articles 2.1 i 3 (ICT) — https://www.boe.es/buscar/act.php?id=BOE-A-2011-5834#a3"
  - "The Fiber Optic Association (FOA), UTP Cables for Premises Cabling: transmissió equilibrada, pantalles i conductors — https://www.thefoa.org/tech/ref/premises/cable.html"
  - "The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B — https://www.thefoa.org/tech/ref/premises/term.html"
  - "The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification — https://www.thefoa.org/tech/ref/premises/test.html"
  - "The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers — https://www.thefoa.org/tech/ref/basic/fiber.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors — https://www.thefoa.org/tech/ref/basic/term.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation — https://www.thefoa.org/tech/ref/basic/design.html"
  - "FOA, Safety in Fiber Optic Installations: llum infraroja — https://www.thefoa.org/tech/safety.htm"
  - "Cisco, Networking basics: Switches, Routers, Access Points — https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html"
  - "IBM, What is network topology?: Physical topology vs. logical topology i tipus de topologia — https://www.ibm.com/think/topics/network-topology"
  - "RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció — https://www.rfc-editor.org/rfc/rfc3550.html"
  - "RFC Editor, RFC 4188, dot1dTpFdbEntry i dot1dTpFdbPort: adreces i ports — https://www.rfc-editor.org/rfc/rfc4188.html"
  - "RFC Editor, RFC 1812, § 5.2.4: salt següent en IPv4 — https://www.rfc-editor.org/rfc/rfc1812.html"
  - "Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació — https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html"
  - "RFC Editor, RFC 2131, § 1: assignació dinàmica — https://www.rfc-editor.org/rfc/rfc2131.html"
  - "RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A — https://www.rfc-editor.org/rfc/rfc1034.html"
  - "Cisco, Troubleshoot Switch Port and Interface Problems: Troubleshoot the Physical Layer, Use the LEDs to Troubleshoot — https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html"
---

# Fitxa de repàs del tema 18

**C1-04 · Tema 18.** Síntesi del tema i test acumulat únic de trenta preguntes. La diagnosi i els càlculs ajuden a aplicar els conceptes. Els edificis, registres i valors dels casos són ficticis. Treballa només amb les dades de l’enunciat, sense cap intervenció real.

## A. Objectius d'aprenentatge

- Reconstruir la instal·lació a partir d’un registre de punts.
- Justificar la tria de mitjà, la funció de cada equip i els límits d’una evidència.
- Resoldre un supòsit combinat sense confondre energia i servei.

## B. Introducció des de zero

Tapa el resum i intenta descriure què hi ha entre un telèfon del taulell i la centraleta d’una altra seu. Si saltes directament de la presa a Internet, et falten el tram fix, la distribució, la xarxa local i la decisió d’encaminament. Una xarxa privada també pot unir seus.

## C. Teoria completa

**Infraestructura.** El canal de coure de l’exemple té dos cordons i un enllaç permanent entre presa i panell. El bastidor sosté l’equipament. El panell identifica i concentra terminacions sense decidir el trànsit. El troncal uneix distribuïdors. El model convencional de la guia FOA preveu fins a 90 m fixos i fins a 10 m conjunts de cordons, amb un total de fins a 100 m; no és una regla universal per a qualsevol medi.

**Materials.** Els quatre parells trenats habituals redueixen acoblaments. Un parell dividit pot conservar continuïtat i fallar per diafonia. Una clavilla modular RJ45 no certifica la categoria. En fibra, monomode i multimode descriuen propagació; LC i SC descriuen connectors. En un càlcul en decibels, resta del pressupost la suma de les pèrdues i compara la diferència amb la reserva exigida al cas. No miris mai l’extrem d’una fibra.

**Funcions.** En una LAN (*Local Area Network*, xarxa local), el commutador associa adreces d’enllaç i ports; l’encaminador tria sortida entre xarxes IP (*Internet Protocol*, protocol d’Internet). El punt d’accés dona accés sense fil. En una estrella importa el centre; en un arbre, quin subarbre depèn de cada node. Un esquema físic no assegura una comunicació lògica.

**Serveis.** VoIP (*Voice over Internet Protocol*) transporta veu en paquets. PoE (*Power over Ethernet*) pot aportar energia pel coure amb equips compatibles. Per dimensionar, comprova nombre de ports, límit individual i total disponible. Per diagnosticar, diferencia enllaç local, adreça, resolució de noms i servei final. Quan es restableix una funció que ja anava bé no s’ha demostrat cap recuperació de la que fallava.

**Abast.** El Reglament d’infraestructures comunes de telecomunicacions (ICT), articles 2.1 i 3, té objecte i supòsits concrets de propietat horitzontal o arrendament. No regula automàticament qualsevol detall d’una LAN municipal. Els codis de presa, marges i procediments dels exemples són didàctics.

## D. Recursos visuals

| Si l’enunciat diu… | Pensa en… | No pressuposis… |
| --- | --- | --- |
| Presa identificada | Enllaç documentat | Servei assignat |
| Un sol ramal | Cadena individual | Fallada del centre |
| Molts llocs d’un mateix grup | Recurs compartit | Causa física demostrada |
| Terminal encès | Energia | Trucada possible |
| Pèrdua òptica superior a la prevista | Balanç i informe del tram | Localització exacta |

## E. Aplicació al lloc de treball

En la recepció de l’aulari de la Verneda, el dossier identifica recorreguts i certificats fixos però no les correspondències dels equips actius. Es pot valorar la documentació del cablejat sense donar per acceptat el servei de veu. Demanar l’inventari actualitzat i la constància funcional evita confondre recepció parcial i servei complet.

## F. Exemple resolt

Una oficina fictícia demana quatre telèfons nous de 8 W reservats a la font. Hi ha sis posicions de panell sense ús però tres ports actius disponibles de 12 W cadascun i 40 W totals. Què limita l’ampliació?

La potència individual és suficient i el càlcul agregat és 4 × 8 = 32 W, inferior a 40 W. Però quatre terminals amb port dedicat necessiten quatre ports i només n’hi ha tres. Falta un port compatible. Tampoc no consta que les sis posicions tinguin enllaços instal·lats. Cal distingir els dos inventaris.

## G. Exercici pràctic independent

El centre de lectura del Roure té dues ales amb commutadors separats i una centraleta comuna en una altra xarxa. A l’ala Oest tres telèfons encesos no poden trucar, però els ordinadors imprimeixen localment; l’Est truca bé. Cada telèfon té port propi i reserva 7 W en una font amb 9 W per port i 24 W disponibles per al grup. El registre associa dues preses a la mateixa posició fixa sense cap explicació. Redacta una resposta de quatre línies: potència, abast, discrepància i pas següent.

**Criteris de correcció:** Justifica els dos límits, no confonguis impressió amb veu, declara la incertesa i proposa una verificació funcional.

:::hint
Calcula la reserva del grup, compara les ales i separa l’error documental del símptoma telefònic.
:::

:::solution
Potència: 7 ≤ 9 W i 3 × 7 = 21 W; sobren 3 W en el model. Abast: veu a l’Oest, no caiguda general provada. Discrepància: la doble assignació impedeix identificar inequívocament dos enllaços i no explica necessàriament les tres incidències. Pas següent: contrast documental amb infraestructura i derivació a xarxes i telefonia del camí específic de veu; demanar confirmació posterior de les trucades a l’Oest. També és raonable prioritzar el registre de disponibilitat de la centraleta per a aquest grup.
:::

## H. Test individual per subtema

Test acumulat únic de 30 preguntes noves: `question-bank/especific/tema-18/t18-acumulat.json`. Abans de mirar la solució, justifica per què descartaries les altres tres opcions.

## I. Preguntes de desenvolupament

1. Com explicaries el valor de documentar els dos extrems?

:::model-answer
La clau comuna uneix la ubicació de treball i el distribuïdor. Des d’allà es pot consultar l’assignació actual sense reconstruir-la per semblança.

**Criteri:** Inclou identificació fixa i relació variable.
:::

2. Quan descartaries una proposta de fibra com a únic mitjà fins a un telèfon?

:::model-answer
Si el telèfon depèn exclusivament d’alimentació pel parell de coure, el vidre sol no satisfà el requisit. Un altre disseny hauria de resoldre energia i interfícies.

**Criteri:** No descartis la fibra per al troncal; identifica el requisit local.
:::

3. Quina resposta evita sobrediagnosticar una fallada comuna?

:::model-answer
Descriure els punts afectats i els sans, localitzar dependències compartides i indicar l’informe que falta per discriminar hipòtesis.

**Criteri:** Aporta una observació, una hipòtesi i un límit explícit.
:::

## J. Resum i memorització

Memoritza quatre verbs: **identificar, relacionar, delimitar i justificar**. Pregunta’t quin element és passiu, quin pren decisions, què acredita cada informe i quin servei s’hauria de recuperar. Evita confondre un connector amb un protocol o una recomanació tècnica amb una obligació legal.

Practica amb les cinc targetes de repàs de «Fitxa de repàs del tema 18».

### Fonts consultades

- [The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia](https://www.thefoa.org/tech/ref/premises/overview.html)
- [The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation](https://www.thefoa.org/tech/ref/premises/design.html)
- [BOE, RD 346/2011, Reglament annex, articles 2.1 i 3 (ICT)](https://www.boe.es/buscar/act.php?id=BOE-A-2011-5834#a3)
- [The Fiber Optic Association (FOA), UTP Cables for Premises Cabling: transmissió equilibrada, pantalles i conductors](https://www.thefoa.org/tech/ref/premises/cable.html)
- [The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B](https://www.thefoa.org/tech/ref/premises/term.html)
- [The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification](https://www.thefoa.org/tech/ref/premises/test.html)
- [The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers](https://www.thefoa.org/tech/ref/basic/fiber.html)
- [The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors](https://www.thefoa.org/tech/ref/basic/term.html)
- [The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation](https://www.thefoa.org/tech/ref/basic/design.html)
- [FOA, Safety in Fiber Optic Installations: llum infraroja](https://www.thefoa.org/tech/safety.htm)
- [Cisco, Networking basics: Switches, Routers, Access Points](https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html)
- [IBM, What is network topology?: Physical topology vs. logical topology i tipus de topologia](https://www.ibm.com/think/topics/network-topology)
- [RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció](https://www.rfc-editor.org/rfc/rfc3550.html)
- [RFC Editor, RFC 4188, dot1dTpFdbEntry i dot1dTpFdbPort: adreces i ports](https://www.rfc-editor.org/rfc/rfc4188.html)
- [RFC Editor, RFC 1812, § 5.2.4: salt següent en IPv4](https://www.rfc-editor.org/rfc/rfc1812.html)
- [Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació](https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html)
- [RFC Editor, RFC 2131, § 1: assignació dinàmica](https://www.rfc-editor.org/rfc/rfc2131.html)
- [RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A](https://www.rfc-editor.org/rfc/rfc1034.html)
- [Cisco, Troubleshoot Switch Port and Interface Problems: Troubleshoot the Physical Layer, Use the LEDs to Troubleshoot](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html)

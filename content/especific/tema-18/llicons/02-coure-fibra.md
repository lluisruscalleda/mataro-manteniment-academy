---
id: t18-l02-coure-fibra
topic: 18
scope: specific
title: "Parell trenat, fibra òptica i connectors"
officialFragment: "Instal·lacions de veu i dades. Conceptes generals. Components i materials."
estimatedMinutes: 50
difficulty: intermediate
status: redactada
sources:
  - "The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia — https://www.thefoa.org/tech/ref/premises/overview.html"
  - "The Fiber Optic Association (FOA), UTP Cables for Premises Cabling: transmissió equilibrada, pantalles i conductors — https://www.thefoa.org/tech/ref/premises/cable.html"
  - "The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B — https://www.thefoa.org/tech/ref/premises/term.html"
  - "The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification — https://www.thefoa.org/tech/ref/premises/test.html"
  - "The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers — https://www.thefoa.org/tech/ref/basic/fiber.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors — https://www.thefoa.org/tech/ref/basic/term.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation — https://www.thefoa.org/tech/ref/basic/design.html"
  - "FOA, Safety in Fiber Optic Installations: llum infraroja — https://www.thefoa.org/tech/safety.htm"
  - "Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació — https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html"
---

# Parell trenat, fibra òptica i connectors

**C1-04 · Tema 18.** Materials i terminacions. Els càlculs són exemples tècnics, no prescripcions legals. Els edificis, registres i valors dels casos són ficticis. Treballa només amb les dades de l’enunciat, sense cap intervenció real.

## A. Objectius d'aprenentatge

- Explicar el trenat i distingir continuïtat i prestacions de transmissió.
- Reconèixer terminacions de coure i fibra i els límits de la identificació visual.
- Interpretar una longitud de canal i un balanç òptic simplificat.

## B. Introducció des de zero

Una bobina de coure i una de fibra poden transportar la mateixa informació, però el senyal físic és diferent. En el primer cas hi ha variacions elèctriques entre conductors; en el segon, llum guiada. La tria depèn de recorregut, entorn, equips compatibles i necessitat d’alimentar el terminal.

## C. Teoria completa

### Coure: què aporta el parell?

El cable horitzontal de dades habitual té quatre parells de conductors aïllats. En una transmissió equilibrada, el receptor aprofita la diferència entre els dos senyals del parell. Una pertorbació semblant en tots dos tendeix a cancel·lar-se. El trenat afavoreix aquesta simetria i els diferents passos de trenat redueixen la **diafonia**, acoblament indesitjat entre parells. L’**atenuació** és la disminució de senyal al llarg del recorregut, un fenomen diferent.

*UTP* (*Unshielded Twisted Pair*) significa parell trenat sense pantalla. Altres construccions incorporen una làmina metàl·lica de protecció contra interferències. La pantalla no determina per si sola la categoria. El conductor massís és típic del tram fix; el multifilar, més flexible, és habitual als cordons. **Cat 5e, Cat 6 i Cat 6A** són designacions de prestacions de components o sistemes de cablejat. La inscripció a la coberta no certifica l’enllaç instal·lat: també hi compten terminacions, materials i resultats d’assaig.

El connector modular de vuit contactes s’anomena habitualment **RJ45**. Al cordó hi ha una clavilla (*plug*) i a la presa o al panell una base (*jack*). T568A i T568B són dues assignacions dels parells als contactes, no dues velocitats. En un enllaç directe convencional s’espera el mateix esquema als dos extrems. En un **parell dividit**, la correspondència elèctrica de punta a punta pot semblar correcta però els dos fils d’un senyal pertanyen a parells físics diferents. Una comprovació simple de continuïtat pot passar per alt el defecte.

:::callout-info Model de longitud, no límit universal
La guia FOA descriu per al model horitzontal convencional de quatre parells fins a 90 m permanents més un màxim conjunt de 10 m de cordons, fins a 100 m de canal. No es poden intercanviar lliurement els marges. No s’extrapola a totes les aplicacions, a la fibra ni a una obligació municipal. Per a un projecte real regeixen les especificacions aplicables.
:::

### Fibra: què guia la llum?

Un **nucli** envoltat d’un revestiment òptic d’índex adequat guia la llum per reflexió interna total. La protecció exterior té funció mecànica. La fibra **multimode** admet diversos modes de propagació; els diferents temps de trànsit poden eixamplar els impulsos (dispersió modal). La **monomode** admet un sol mode espacial en el règim de treball i és habitual en recorreguts llargs. No hi ha una distància única: depèn de la fibra, la longitud d’ona, els transceptors que emeten i reben i les pèrdues.

**LC i SC** són formats de connector òptic, no modes de fibra. LC és més compacte. Una connexió desmuntable no és un empalmament permanent. També han de correspondre els acabats de les cares òptiques i les interfícies previstes. La brutícia i una curvatura excessiva poden augmentar les pèrdues. El senyal òptic és immune a interferències electromagnètiques i la fibra de vidre no condueix l’alimentació elèctrica que pot transportar un parell de coure compatible.

:::callout-warning Seguretat òptica
La radiació pot ser infraroja i invisible. No miris dins de cap connector ni extrem de fibra, ni en dedueixis l’estat a ull nu. Els casos només fan servir informes simulats.
:::

## D. Recursos visuals

| Comparació | Coure trenat | Fibra òptica |
| --- | --- | --- |
| Senyal | Elèctric diferencial | Llum guiada |
| Connexió habitual | RJ45 | LC o SC, entre d’altres |
| Exemple d’alteració | Diafonia entre parells | Pèrdua per curvatura |
| Evidència útil | Assaig del tram identificat | Pèrdua òptica i compatibilitat dels extrems |

## E. Aplicació al lloc de treball

A la nau cultural de la Balma es projecten terminals pròxims i un enllaç entre dos distribuïdors en un entorn amb interferències. El coure és candidat per als llocs compatibles que necessiten alimentació pel mateix cable. La fibra és candidata al troncal per la immunitat del senyal. Cal pressupostar també els transceptors i l’alimentació local dels equips; escollir únicament pel cost del cable amagaria part de la solució.

## F. Exemple resolt

Un informe del casal del Parc descriu 86 m fixos, un cordó de 4 m i un altre de 5 m. En el model de la guia, els cordons sumen 9 m i el canal 95 m. Es compleixen les tres condicions de longitud: 86 ≤ 90, 9 ≤ 10 i 95 ≤ 100. El document no diu res de la diafonia. Si el segon cordó fos de 8 m, el canal faria 98 m però la suma de cordons seria 12 m: no encaixaria amb el model.

En fibra, les pèrdues expressades en decibels (dB) se sumen. Si la fibra aporta 1,2 dB i dues unions aporten 0,4 dB cadascuna, la pèrdua estimada és 2,0 dB. Amb 3,0 dB disponibles resten 1,0 dB abans d’altres reserves. És una estimació, no una mesura.

## G. Exercici pràctic independent

L’Ateneu de les Gavarres estudia una línia òptica amb 1,6 dB atribuïts al cable, tres unions de 0,3 dB i un empalmament de 0,2 dB. El pressupost disponible és de 3,0 dB i el projecte fictici demana conservar 0,5 dB. Calcula la pèrdua, el marge i la decisió. No afegeixis valors de catàleg ni proposis cap maniobra.

**Criteris de correcció:** Compta cada unió una vegada, conserva les unitats i separa pressupost disponible de reserva.

:::hint
Primer suma totes les pèrdues. El marge que queda s’ha de comparar amb la reserva demanada.
:::

:::solution
1,6 + 3 × 0,3 + 0,2 = 2,7 dB. Queden 3,0 − 2,7 = 0,3 dB: falten 0,2 dB de reserva. Alternativament, el sostre de pèrdues és 3,0 − 0,5 = 2,5 dB. Cal revisar el disseny amb l’especialista. Un marge positiu no implica que es compleixi el projecte.
:::

## H. Test individual per subtema

Banc de 10 preguntes amb correcció raonada: `question-bank/especific/tema-18/t18-l02-coure-fibra.json`. Abans de mirar la solució, justifica per què descartaries les altres tres opcions.

## I. Preguntes de desenvolupament

1. Per què pot fallar un cable amb continuïtat correcta?

:::model-answer
Una correspondència elèctrica correcta no acredita l’agrupació dels parells ni les prestacions en freqüència. Un parell dividit pot generar diafonia.

**Criteri:** Relaciona defecte físic i límit de la prova.
:::

2. Què falta si un pressupost diu només «fibra LC»?

:::model-answer
LC especifica un format. Falten el tipus de fibra, l’acabat, les òptiques compatibles i el balanç de pèrdues del recorregut.

**Criteri:** Diferencia connector, medi i sistema.
:::

3. Per què no s’ha d’equiparar dispersió i atenuació?

:::model-answer
La primera estén l’impuls en el temps; la segona redueix la potència rebuda. Poden coexistir i limitar la comunicació per causes diferents.

**Criteri:** Descriu temps i potència sense confondre’ls.
:::

## J. Resum i memorització

**Trenat ≠ pantalla; categoria ≠ certificat; LC ≠ monomode.** En coure, separa fix, cordons i total. En fibra, suma les pèrdues i compara el marge amb la reserva. Una possible pregunta d’examen és què queda per demostrar després d’un únic resultat favorable.

Practica amb les cinc targetes de repàs de «Parell trenat, fibra òptica i connectors».

### Fonts consultades

- [The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia](https://www.thefoa.org/tech/ref/premises/overview.html)
- [The Fiber Optic Association (FOA), UTP Cables for Premises Cabling: transmissió equilibrada, pantalles i conductors](https://www.thefoa.org/tech/ref/premises/cable.html)
- [The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B](https://www.thefoa.org/tech/ref/premises/term.html)
- [The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification](https://www.thefoa.org/tech/ref/premises/test.html)
- [The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers](https://www.thefoa.org/tech/ref/basic/fiber.html)
- [The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors](https://www.thefoa.org/tech/ref/basic/term.html)
- [The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation](https://www.thefoa.org/tech/ref/basic/design.html)
- [FOA, Safety in Fiber Optic Installations: llum infraroja](https://www.thefoa.org/tech/safety.htm)
- [Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació](https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html)

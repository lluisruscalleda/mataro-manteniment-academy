---
id: t18-l01-cablejat-estructurat
topic: 18
scope: specific
title: "Del lloc de treball a l’armari: cablejat estructurat"
officialFragment: "Instal·lacions de veu i dades. Conceptes generals. Components i materials."
estimatedMinutes: 40
difficulty: basic
status: redactada
sources:
  - "The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia — https://www.thefoa.org/tech/ref/premises/overview.html"
  - "The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation — https://www.thefoa.org/tech/ref/premises/design.html"
  - "The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B — https://www.thefoa.org/tech/ref/premises/term.html"
  - "Cisco, Networking basics: Switches, Routers, Access Points — https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation — https://www.thefoa.org/tech/ref/basic/design.html"
  - "BOE, RD 346/2011, Reglament annex, articles 2.1 i 3 (ICT) — https://www.boe.es/buscar/act.php?id=BOE-A-2011-5834#a3"
---

# Del lloc de treball a l’armari: cablejat estructurat

**C1-04 · Tema 18.** Conceptes generals i components. La traçabilitat i la delimitació de l’àmbit de les ICT són aplicacions de suport. Els edificis, registres i valors dels casos són ficticis. Treballa només amb les dades de l’enunciat, sense cap intervenció real.

## A. Objectius d'aprenentatge

- Dibuixar el recorregut entre un terminal i l’equip de xarxa.
- Distingir enllaç permanent, canal i troncal; llegir una correspondència de ports.
- Separar el disseny intern de l’edifici de l’àmbit reglamentari.

## B. Introducció des de zero

En una sala hi ha dues preses iguals. Una dona servei a un ordinador i l’altra consta com a reserva. La diferència no es veu a la placa. Per entendre-la, imagina dos plànols transparents: el primer situa els cables que hi queden instal·lats; el segon hi afegeix quins punts s’han assignat a cada servei. Canviar el segon no sempre obliga a refer el primer.

## C. Teoria completa

### Què estructura el cablejat?

És una infraestructura de cables, terminacions i punts de distribució organitzats en subsistemes. Permet identificar i reutilitzar recorreguts compatibles amb l’aplicació prevista. No garanteix que tots els terminals funcionin indistintament a totes les preses. Cal distingir la **presa** de la paret, el **port** identificat d’un equip o panell i el **cordó de connexió** flexible, també anomenat *patch cord*.

En el model de coure d’aquesta lliçó, un cordó uneix el terminal amb la presa. Des de la presa, el **cablejat horitzontal** va fins al distribuïdor de planta. Allà acaba en una posició d’un **panell de connexions** (*patch panel*). Un segon cordó relaciona aquesta posició amb un port de l’equip actiu. L’**enllaç permanent** comprèn el tram fix i les terminacions; el **canal** afegeix els cordons, sense comptar l’electrònica. El **troncal** o *backbone* interconnecta distribuïdors: pot ser entre plantes o entre edificis. La funció, no la inclinació del cable, determina el nom.

### Com es llegeix un armari?

L’armari allotja i protegeix; el *rack* o bastidor ofereix suport mecànic als equips. Les guies ordenen els cordons. Un panell convencional és passiu: concentra terminacions, però no pren decisions sobre el trànsit. Un **commutador** (*switch*) és actiu: necessita alimentació i transfereix dades entre ports. Ni el número de posició al panell ni l’ordre físic al bastidor imposen la numeració del commutador.

**Bona pràctica.** Per evitar confusions entre plantes, un inventari pot separar ubicació, codi únic de presa, armari, panell i posició, equip i port, servei, estat i data de verificació. Si canvia l’assignació, es conserva la identificació de l’enllaç fix i es versiona la relació variable. Un color ajuda a llegir, però pot repetir-se i no substitueix el codi.

:::callout-legal Abast del Reglament d’ICT
ICT significa infraestructura comuna de telecomunicacions. Els articles 2.1 i 3 del Reglament aprovat pel RD 346/2011 delimiten aquestes infraestructures d’accés i el seu àmbit. L’article 3.1 inclou edificis i conjunts amb continuïtat en l’edificació, residencials o no, nous o no, acollits o que s’hagin d’acollir al règim de propietat horitzontal. El 3.2 inclou edificis que, en tot o en part, hagin estat o siguin objecte d’arrendament per més d’un any, excepte els que allotgin un sol habitatge. Ni la titularitat municipal ni la simple presència de preses acrediten aquests supòsits. Tampoc s’ha d’equiparar automàticament tota la xarxa interna als elements de la ICT.
:::

## D. Recursos visuals

| Tram de l’esquema fictici | Funció | Registre |
| --- | --- | --- |
| Ordinador → presa A-07 | Connexió final | Cordó d’usuari |
| A-07 → armari A, panell P, posició 12 | Enllaç fix | A-07 ↔ A/P/12 |
| A/P/12 → commutador S, port 3 | Assignació variable | S/3 |
| Distribuïdor A → distribuïdor central | Troncal | T-A |

## E. Aplicació al lloc de treball

En el trasllat del taulell del casal de les Veles, l’inventari mostra tres preses però només dues assignacions actives. La reserva física evita pressupostar una obra sense justificació; no permet prometre un tercer servei. El tècnic documenta l’ús previst i demana a l’equip de xarxes que confirmi compatibilitat i capacitat. Un llistat antic podria sobreestimar els recursos.

## F. Exemple resolt

El plànol de l’Arxiu del Clot identifica `E2-04 ↔ B/P1/16` i `E2-05 ↔ B/P1/18`. El registre de servei diu `B/P1/16 ↔ S2/09`; la posició 18 figura en reserva. Quina cadena justifica el servei d’E2-04?

1. Es busca la presa exacta i se’n recupera l’extrem fix: B, panell 1, posició 16.
2. Es creuen les dues fonts per la clau completa B/P1/16, no pel número 04. El port assignat és S2/09.
3. E2-05 és un segon enllaç físic sense assignació documentada. No es pot comptar com a avaria ni donar per comprovat el funcionament d’E2-04.

## G. Exercici pràctic independent

Al centre del Lledoner hi ha `Planta baixa/07 ↔ R1/P/04` i `Planta primera/07 ↔ R2/P/04`. L’única assignació documentada és `R2/P/04 ↔ C/21`. Un avís només diu «07 sense servei». Redacta la correspondència recuperable, indica quina dada falta i proposa dos identificadors inequívocs. No dedueixis l’origen de l’avís.

**Criteris de correcció:** Relaciona els dos extrems, conserva la incertesa de l’avís i evita duplicats.

:::hint
El número 04 també es repeteix. Comprova de quin armari forma part.
:::

:::solution
La presa 07 de la primera planta consta a R2/P/04 i C/21; la de la planta baixa consta a R1/P/04 sense assignació acreditada. Cal demanar la planta o el codi complet. Proposta: LL-PB-07 i LL-P1-07; també servirien dos codis únics vinculats a una ubicació al registre. L’error seria vincular les dues preses a C/21 per coincidència del número.
:::

## H. Test individual per subtema

Banc de 10 preguntes amb correcció raonada: `question-bank/especific/tema-18/t18-l01-cablejat-estructurat.json`. Abans de mirar la solució, justifica per què descartaries les altres tres opcions.

## I. Preguntes de desenvolupament

1. Per què no és equivalent disposar de 24 posicions i de 24 connexions actives?

:::model-answer
Les posicions representen terminacions possibles. Cal conèixer la dotació de cables, les assignacions i els recursos actius disponibles.

**Criteri:** Diferencia capacitat física, ocupació i prestació efectiva.
:::

2. Un cable va de costat entre dos distribuïdors. És horitzontal per definició?

:::model-answer
No. Fa funció troncal perquè uneix distribuïdors. L’horitzontal dona servei a l’àrea de treball.

**Criteri:** Classifica pels extrems i no pel pendent.
:::

3. Què comprovaries abans d’invocar l’article 3 en un equipament públic?

:::model-answer
L’objecte de la infraestructura, la continuïtat edificatòria i el règim de propietat horitzontal o, per l’altra via, l’arrendament, la durada i l’excepció de l’habitatge únic.

**Criteri:** Distingeix els dos supòsits i no converteix la titularitat en criteri.
:::

## J. Resum i memorització

**Presa → tram fix → panell → cordó → commutador.** El canal inclou també el cordó del terminal. Per memoritzar: l’armari allotja, el panell acaba cables i el commutador mou dades. A l’examen, desconfia de la coincidència de números i de les conclusions jurídiques sense dades de l’edifici.

Practica amb les cinc targetes de repàs de «Del lloc de treball a l’armari: cablejat estructurat».

### Fonts consultades

- [The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia](https://www.thefoa.org/tech/ref/premises/overview.html)
- [The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation](https://www.thefoa.org/tech/ref/premises/design.html)
- [The Fiber Optic Association (FOA), UTP Termination: plugs, jacks, T568A i T568B](https://www.thefoa.org/tech/ref/premises/term.html)
- [Cisco, Networking basics: Switches, Routers, Access Points](https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html)
- [The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation](https://www.thefoa.org/tech/ref/basic/design.html)
- [BOE, RD 346/2011, Reglament annex, articles 2.1 i 3 (ICT)](https://www.boe.es/buscar/act.php?id=BOE-A-2011-5834#a3)

---
id: t18-l03-xarxes-veu
topic: 18
scope: specific
title: "Xarxes locals, topologies i telefonia IP"
officialFragment: "Instal·lacions de veu i dades. Conceptes generals. Components i materials."
estimatedMinutes: 45
difficulty: intermediate
status: redactada
sources:
  - "Cisco, Networking basics: Switches, Routers, Access Points — https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html"
  - "IBM, What is network topology?: Physical topology vs. logical topology i tipus de topologia — https://www.ibm.com/think/topics/network-topology"
  - "RFC Editor, RFC 4188, dot1dTpFdbEntry i dot1dTpFdbPort: adreces i ports — https://www.rfc-editor.org/rfc/rfc4188.html"
  - "RFC Editor, RFC 1812, § 5.2.4: salt següent en IPv4 — https://www.rfc-editor.org/rfc/rfc1812.html"
  - "The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia — https://www.thefoa.org/tech/ref/premises/overview.html"
  - "RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció — https://www.rfc-editor.org/rfc/rfc3550.html"
  - "Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació — https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html"
  - "RFC Editor, RFC 2131, § 1: assignació dinàmica — https://www.rfc-editor.org/rfc/rfc2131.html"
  - "RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A — https://www.rfc-editor.org/rfc/rfc1034.html"
---

# Xarxes locals, topologies i telefonia IP

**C1-04 · Tema 18.** Conceptes generals de veu i dades i equips actius. L’adreçament, la qualitat de veu i el dimensionament de potència són ampliacions pràctiques. Els edificis, registres i valors dels casos són ficticis. Treballa només amb les dades de l’enunciat, sense cap intervenció real.

## A. Objectius d'aprenentatge

- Interpretar un esquema físic i distingir-lo del recorregut lògic.
- Diferenciar commutació, encaminament i accés sense fil.
- Separar l’alimentació del telèfon, la connexió a la xarxa i el servei de veu.

## B. Introducció des de zero

Una impressora del mateix despatx encara funciona quan cau l’accés a una aplicació exterior. És coherent: una xarxa d’àrea local o **LAN** (*Local Area Network*) interconnecta equips d’un entorn delimitat, com una biblioteca. Internet no és un requisit per a tots els intercanvis locals. Ara bé, un servei que veiem en una pantalla del recinte pot dependre d’una altra xarxa.

## C. Teoria completa

### Qui envia què i cap on?

**Ethernet** és una família de tecnologies habitual a les xarxes locals cablejades. La seva unitat de transmissió és la **trama**. Un **commutador** (*switch*) de capa d’enllaç aprèn associacions entre adreces **MAC** (*Media Access Control*, identificadors d’interfícies a l’enllaç) d’origen i ports. Per a una trama amb una destinació individual coneguda consulta l’associació de destinació i la pot reenviar pel port corresponent. El panell passiu no manté aquesta taula.

Un **encaminador** (*router*) uneix xarxes. Per reenviar un **paquet IP** (*Internet Protocol*, protocol d’Internet) consulta la destinació de xarxa i les rutes disponibles per determinar la sortida i el salt següent. Per a un terminal, la passarel·la predeterminada és la sortida habitual cap a destinacions no locals quan no hi ha una ruta més específica. Una trama local pot transportar un paquet destinat a una xarxa remota. Les dues decisions no es contradiuen.

Un **punt d’accés** incorpora terminals sense fil a la xarxa. Un sol aparell pot combinar les tres funcions. A l’examen, identifica l’acció descrita i no el nombre d’antenes. **DHCP** (*Dynamic Host Configuration Protocol*) facilita paràmetres de xarxa; en l’assignació dinàmica concedeix una adreça durant un temps limitat. **DNS** (*Domain Name System*) relaciona noms amb registres, per exemple un registre A amb una adreça IPv4, versió 4 d’IP. Assignar una adreça i resoldre un nom són serveis diferents.

### El dibuix físic i el camí lògic

La topologia **física** representa nodes i connexions; la **lògica**, les relacions de comunicació i els fluxos. En una estrella, cada ramal va al centre. Una avaria confinada a un ramal no ha d’interrompre els altres, però la dependència del centre és compartida. Un arbre jerarquitza diverses estrelles. Un bus comparteix un medi lineal; un anell simple tanca un circuit entre veïns. Una malla ofereix camins alternatius físics, però el servei només els aprofita si el disseny lògic ho permet.

### Veu: energia, comunicació i aplicació

En telefonia analògica convencional la veu es representa amb un senyal elèctric variable sobre la línia telefònica. En **VoIP** (*Voice over Internet Protocol*, veu sobre IP) es codifica en dades i es transporta per paquets. No exigeix Internet públic si el sistema és intern. La possibilitat de fer una trucada depèn també del servei de telefonia. En **RTP** (*Real-time Transport Protocol*, protocol de transport en temps real) els informes poden distingir paquets perduts de *jitter*, variació temporal en l’arribada dels paquets. Un flux pot tenir arribades irregulars sense pèrdua.

**PoE** (*Power over Ethernet*, alimentació a través d’Ethernet) permet transportar dades i energia pel mateix cable de coure amb una font i un receptor compatibles. La font pot ser un commutador amb aquesta funció o un injector previst al projecte. No totes les preses disposen de PoE. En una previsió cal contrastar la potència assignable per port i la disponible per al conjunt. Els exercicis donen directament potències reservades a la font en watts (W); no són valors normatius ni consums mesurats.

## D. Recursos visuals

| Dada del cas | Funció associada | Què no acredita |
| --- | --- | --- |
| Adreça MAC coneguda al port 7 | Commutació de trames | Ruta cap a una altra xarxa |
| Ruta cap a una altra seu | Encaminament de paquets | Disponibilitat de la centraleta |
| Cobertura sense fil | Accés per ràdio | Assignació d’adreça |
| Telèfon alimentat | Energia disponible | Trucada operativa |

## E. Aplicació al lloc de treball

En un pavelló municipal, dues sales disposen de commutadors propis i conflueixen en un distribuïdor central. Si la sala A conserva el servei intern però no arriba a la centraleta exterior i la B sí, la comparació orienta cap al camí o al servei específic d’A. No prova que el distribuïdor estigui avariat. L’equip de manteniment aporta l’esquema i l’abast a informàtica.

## F. Exemple resolt

A la Sala del Riu un commutador fictici té cinc ports lliures amb 18 W assignables per port i 46 W totals disponibles. Tres telèfons reserven 9 W cadascun i un punt d’accés en reserva 16.

1. Es necessiten quatre ports. La demanda individual més alta, 16 W, no supera els 18 W.
2. El total és 3 × 9 + 16 = 43 W; resten 3 W.
3. Un altre telèfon de 9 W tindria port però no prou pressupost: 52 W superarien 46 W. Cap d’aquests comptes acredita el servei de trucades.

## G. Exercici pràctic independent

La biblioteca del Portell té dues estrelles, una per sala, enllaçades cadascuna a un únic node central. Totes dues mantenen les impressions locals. Només la sala Est perd les trucades a una altra seu. Els seus tres telèfons estan encesos i l’informe de xarxa dona enllaç local actiu. Dibuixa mentalment l’arbre i escriu dues hipòtesis compatibles i una conclusió injustificada.

**Criteris de correcció:** Relaciona l’abast amb l’arbre i separa fets observats, explicacions possibles i dades mancants.

:::hint
El recorregut fins a una impressora local no cobreix necessàriament el mateix trajecte que una trucada externa.
:::

:::solution
Cada sala té ramals locals i una sortida pròpia al centre. Són compatibles una incidència del camí entre l’Est i la xarxa de veu o un problema del servei telefònic assignat a l’Est. No es pot afirmar una fallada total del node central ni una manca general d’alimentació. Una altra resposta vàlida és demanar l’estat documentat de les trucades internes abans de delimitar més la hipòtesi.
:::

## H. Test individual per subtema

Banc de 10 preguntes amb correcció raonada: `question-bank/especific/tema-18/t18-l03-xarxes-veu.json`. Abans de mirar la solució, justifica per què descartaries les altres tres opcions.

## I. Preguntes de desenvolupament

1. Per què un paquet remot pot viatjar dins una trama local?

:::model-answer
La trama arriba a la interfície del salt local; l’encaminador decideix com continuar cap a la destinació IP del paquet.

**Criteri:** Diferencia destinació d’enllaç i destinació de xarxa.
:::

2. Quina diferència hi ha entre una línia de veu i una presa de dades amb telèfon IP?

:::model-answer
La línia analògica transporta una representació contínua de la veu. El telèfon IP requereix transport de paquets i servei de telefonia, a més d’alimentació.

**Criteri:** Identifica senyal, servei i energia; no pressuposis PoE.
:::

3. Com pot haver-hi àudio irregular sense paquets perduts?

:::model-answer
Els paquets poden arribar tots amb intervals variables. El receptor pot haver de compensar aquesta variabilitat i la reproducció pot patir.

**Criteri:** Distingeix irregularitat temporal del recompte de pèrdues.
:::

## J. Resum i memorització

**Trames i MAC: commutador. Paquets i rutes: encaminador. Ràdio: punt d’accés.** Dibuixa els camins compartits i comprova recursos per port i totals. No confonguis un telèfon encès amb una trucada establerta.

Practica amb les cinc targetes de repàs de «Xarxes locals, topologies i telefonia IP».

### Fonts consultades

- [Cisco, Networking basics: Switches, Routers, Access Points](https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html)
- [IBM, What is network topology?: Physical topology vs. logical topology i tipus de topologia](https://www.ibm.com/think/topics/network-topology)
- [RFC Editor, RFC 4188, dot1dTpFdbEntry i dot1dTpFdbPort: adreces i ports](https://www.rfc-editor.org/rfc/rfc4188.html)
- [RFC Editor, RFC 1812, § 5.2.4: salt següent en IPv4](https://www.rfc-editor.org/rfc/rfc1812.html)
- [The Fiber Optic Association (FOA), Overview of Premises Cabling: horitzontal, troncal i telefonia](https://www.thefoa.org/tech/ref/premises/overview.html)
- [RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció](https://www.rfc-editor.org/rfc/rfc3550.html)
- [Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació](https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html)
- [RFC Editor, RFC 2131, § 1: assignació dinàmica](https://www.rfc-editor.org/rfc/rfc2131.html)
- [RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A](https://www.rfc-editor.org/rfc/rfc1034.html)

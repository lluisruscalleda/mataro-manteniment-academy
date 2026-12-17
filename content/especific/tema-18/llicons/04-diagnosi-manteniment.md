---
id: t18-l04-diagnosi-manteniment
topic: 18
scope: specific
title: "Identificació, diagnosi bàsica i manteniment"
officialFragment: "Instal·lacions de veu i dades. Conceptes generals. Components i materials."
estimatedMinutes: 45
difficulty: advanced
status: redactada
sources:
  - "The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation — https://www.thefoa.org/tech/ref/premises/design.html"
  - "Cisco, Troubleshoot Switch Port and Interface Problems: Troubleshoot the Physical Layer, Use the LEDs to Troubleshoot — https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html"
  - "The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification — https://www.thefoa.org/tech/ref/premises/test.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors — https://www.thefoa.org/tech/ref/basic/term.html"
  - "The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation — https://www.thefoa.org/tech/ref/basic/design.html"
  - "The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers — https://www.thefoa.org/tech/ref/basic/fiber.html"
  - "FOA, Safety in Fiber Optic Installations: llum infraroja — https://www.thefoa.org/tech/safety.htm"
  - "RFC Editor, RFC 2131, § 1: assignació dinàmica — https://www.rfc-editor.org/rfc/rfc2131.html"
  - "RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció — https://www.rfc-editor.org/rfc/rfc3550.html"
  - "RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A — https://www.rfc-editor.org/rfc/rfc1034.html"
  - "Cisco, Networking basics: Switches, Routers, Access Points — https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html"
  - "Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació — https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html"
---

# Identificació, diagnosi bàsica i manteniment

**C1-04 · Tema 18.** Aplicació pràctica dels components a incidències de connectivitat. Les pautes de registre són bones pràctiques, no terminis reglamentaris. Els edificis, registres i valors dels casos són ficticis. Treballa només amb les dades de l’enunciat, sense cap intervenció real.

## A. Objectius d'aprenentatge

- Acotar una incidència amb dades de servei, lloc i temps sense atribuir una causa prematura.
- Interpretar indicadors i informes diferenciant verificació bàsica i certificació.
- Documentar el seguiment preventiu i el tancament d’una incidència.

## B. Introducció des de zero

«No hi ha xarxa» pot significar que una aplicació no obre, que un ordinador no té connexió física o que falla tota una planta. Una primera diagnosi útil transforma aquesta frase en observacions contrastables. En aquesta simulació totes les evidències ja les dona el cas: no cal enviar trànsit, accedir a equips ni manipular connectors.

## C. Teoria completa

### Quatre preguntes, en ordre

1. **Quin és l’abast?** Delimita edifici, franja temporal, sala, servei i afectats. Compara amb un punt que funcioni en la mateixa franja. No donis per compartit un recurs només perquè els llocs són pròxims.
2. **Quina és la cadena documentada?** Relaciona terminal, presa, panell, port i tram compartit. Anota la versió del plànol i marca les discrepàncies. Una etiqueta repetida no justifica triar cap dels dos ports.
3. **Quin nivell està acreditat?** L’alimentació, l’enllaç físic local, la configuració de xarxa i l’aplicació són evidències diferents. Un **LED** (*Light-Emitting Diode*, díode emissor de llum) s’interpreta segons el model i el mode de visualització. Un indicador d’enllaç actiu no demostra que el cable tingui totes les prestacions ni que el servei respongui. L’absència d’enllaç tampoc identifica tota sola quin extrem o tram falla.
4. **Quina dada falta?** Si el registre mostra enllaç però no la concessió dinàmica esperada, la configuració o el servei **DHCP** (*Dynamic Host Configuration Protocol*, assignació de paràmetres de xarxa) són línies d’estudi. Si un informe diferencia accés disponible per adreça i error de resolució de nom, prioritza la funció **DNS** (*Domain Name System*, sistema de noms de domini). No se’n dedueix una avaria concreta de servidor. Si només falla la veu, conserva les dades de trucades i qualitat per a telefonia.

### Llegir un informe de cablejat

Un mapa de fils o *wiremap* informa de correspondències: un circuit obert interromp el recorregut; un curtcircuit uneix conductors que haurien d’estar separats. Una continuïtat senzilla no exclou parells dividits. Un assaig de prestacions contrasta atenuació, diafonia i altres paràmetres amb els límits del perfil seleccionat. Per valorar una certificació, cal identificar **quin enllaç**, **quin perfil**, **quin tram** i **quin resultat**. Una certificació de l’enllaç permanent no inclou els cordons canviats després.

En fibra òptica, una pèrdua elevada pot ser compatible amb contaminació d’una cara, una corba excessiva o altres causes. Sense localització no s’atribueix a un connector concret. Mai no s’observa l’interior d’un extrem òptic. Els informes d’especialistes són l’única font d’evidència dels casos.

### Preventiu, correctiu i recepció

**Preventiu:** revisar la coherència d’inventaris, identificadors i informes, i planificar la revisió professional segons ús, criticitat, projecte i instruccions del fabricant. No es fixa una periodicitat legal. **Correctiu:** registrar símptomes, impacte, antecedents i hipòtesis alternatives; derivar la part física a l’equip habilitat i la lògica a informàtica o telefonia segons el procediment del centre. **Recepció:** contrastar l’evidència posterior amb el problema inicial, confirmar la recuperació del servei afectat, registrar canvis i conservar les limitacions. Si la incidència era intermitent, una sola observació favorable és una evidència feble.

## D. Recursos visuals

| Dades ja disponibles | Prioritat raonable | Salt injustificat |
| --- | --- | --- |
| Un punt sense enllaç; veí operatiu | Cadena individual i dos extrems | Atribuir-ho a tota la seu |
| Una planta sense sortida; serveis locals actius | Dependència compartida de la planta | Culpar cada presa |
| Adreça vàlida i error explícit de nom | Resolució de noms | Declarar tall físic general |
| Trucades establertes amb àudio irregular | Informes de qualitat de veu | Concloure manca total d’energia |

## E. Aplicació al lloc de treball

Al centre del Fonoll, una sala informa de pèrdues intermitents d’enllaç després d’una reordenació de mobiliari. La coincidència temporal és una pista, no una causalitat. El tècnic associa incidències i codis de presa, conserva el plànol anterior i envia a l’equip competent l’històric de canvis d’estat. No atribueix danys a cap persona ni manipula la instal·lació.

## F. Exemple resolt

L’avís del mercat de la Riera diu: «De 9.10 a 9.25, finestreta F-2 sense aplicació de torns». L’informe indica enllaç estable, impressió local disponible, error explícit en resoldre el nom de l’aplicació i servei correcte a F-3.

1. F-3 limita l’abast conegut. L’enllaç i la impressió disponibles desaconsellen declarar una caiguda física total.
2. La dada específica és l’error de nom. Cal transmetre a informàtica els codis, l’interval i el contrast entre punts. No s’acredita una caiguda general del servei de noms.
3. El criteri de recuperació és que F-2 torni a utilitzar l’aplicació pel nom previst. La impressió, que ja funcionava, no serveix per tancar l’avís.

## G. Exercici pràctic independent

Al Museu del Vent, els informes de les 10.00 i les 10.20 indiquen pèrdues d’enllaç només a M-14. M-15 funciona. Hi ha un certificat antic favorable del tram fix M-14 i una anotació posterior de canvi de cordó. A les 10.30 el registre mostra enllaç actiu. Escriu una ordre de seguiment amb fets, límits de l’evidència, destinatari i criteri de tancament.

**Criteris de correcció:** Identifica els punts i la seqüència temporal, diferencia canal i enllaç i no tanquis un avís intermitent amb una sola mostra.

:::hint
Quina part del canal quedava fora del certificat? Quant dura l’observació favorable?
:::

:::solution
«M-14, dues pèrdues d’enllaç; M-15 operativa. A les 10.30 hi ha enllaç, sense constància d’estabilitat. El certificat correspon al tram fix en una data anterior, no al cordó actual. Es demana a l’equip responsable de la infraestructura valorar el canal i els extrems, amb suport de xarxes per a l’històric del port. Pendent d’estabilitat i recuperació del servei en condicions comparables.» És admissible una derivació inicial a xarxes si manté les dues hipòtesis. L’error seria ordenar una substitució concreta sense evidència.
:::

## H. Test individual per subtema

Banc de 10 preguntes amb correcció raonada: `question-bank/especific/tema-18/t18-l04-diagnosi-manteniment.json`. Abans de mirar la solució, justifica per què descartaries les altres tres opcions.

## I. Preguntes de desenvolupament

1. Quina informació afegeix un punt de comparació sa?

:::model-answer
Permet delimitar l’abast si comparteix temps i dependències conegudes. No garanteix que tots els elements comuns siguin perfectes.

**Criteri:** Explica què tenen en comú els dos punts i què no.
:::

2. Com es diferencia un mapa de fils d’una certificació de prestacions?

:::model-answer
El primer descriu correspondències elèctriques; la segona contrasta els paràmetres exigits per un perfil en un tram identificat.

**Criteri:** Inclou un exemple de defecte que pot escapar a la continuïtat.
:::

3. Què cal conservar quan una incidència es resol amb un canvi d’assignació?

:::model-answer
La relació anterior, la nova, la data, el responsable funcional i l’evidència del servei recuperat. El tram fix manté la seva identitat si no s’ha modificat.

**Criteri:** Diferencia inventari físic, historial i prova funcional.
:::

## J. Resum i memorització

**Abast → identificació → evidència → derivació → confirmació.** No converteixis els indicadors en diagnòstics. En preguntes de cas, busca què funcionava abans: no és una bona prova de recuperació d’allò que havia fallat.

Practica amb les cinc targetes de repàs de «Identificació, diagnosi bàsica i manteniment».

### Fonts consultades

- [The Fiber Optic Association (FOA), Designing Premises Cabling Systems: sales, bastidors i Documentation](https://www.thefoa.org/tech/ref/premises/design.html)
- [Cisco, Troubleshoot Switch Port and Interface Problems: Troubleshoot the Physical Layer, Use the LEDs to Troubleshoot](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html)
- [The Fiber Optic Association (FOA), Testing UTP Premises Cabling: Wiremap, Length i Performance Testing for Certification](https://www.thefoa.org/tech/ref/premises/test.html)
- [The Fiber Optic Association (FOA), Fiber Optic Terminations: unions, neteja i Styles of Fiber Optic Connectors](https://www.thefoa.org/tech/ref/basic/term.html)
- [The Fiber Optic Association (FOA), Fiber Optic Network Design: Cable Plant Link Loss Budget Analysis i Project Documentation](https://www.thefoa.org/tech/ref/basic/design.html)
- [The Fiber Optic Association (FOA), Optical Fiber: nucli, modes, dispersió i Bend Insensitive Fibers](https://www.thefoa.org/tech/ref/basic/fiber.html)
- [FOA, Safety in Fiber Optic Installations: llum infraroja](https://www.thefoa.org/tech/safety.htm)
- [RFC Editor, RFC 2131, § 1: assignació dinàmica](https://www.rfc-editor.org/rfc/rfc2131.html)
- [RFC Editor, RFC 3550, §§ 2.1 i 6.4.1: àudio i informes de recepció](https://www.rfc-editor.org/rfc/rfc3550.html)
- [RFC Editor, RFC 1034, § 3.6: registres de recursos, tipus A](https://www.rfc-editor.org/rfc/rfc1034.html)
- [Cisco, Networking basics: Switches, Routers, Access Points](https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html)
- [Cisco, What Is Power over Ethernet (PoE)?: dades i alimentació](https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html)

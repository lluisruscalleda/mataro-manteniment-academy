import type { Incident } from "./diagnosis";

export const incidents: readonly Incident[] = [
  {
    code: "17-01",
    title: "Fum al vestíbul",
    report: "08.15 · El centre cívic obre portes. Recepció comunica fum prop d’una presa enfosquida. La sala encara té llum i no consta cap dispar.",
    decisions: {
      risk: {
        options: [
          "Donar prioritat a la continuïtat perquè hi ha llum.",
          "Activar l’alerta d’emergència i evitar l’exposició des de lloc segur.",
          "Esperar el registre de proteccions abans d’avisar.",
        ],
        best: 1,
        reason: "El fum amb persones exposades és prioritari. La recollida de dades no pot retardar l’avís.",
      },
      evidence: {
        options: [
          "Només l’antiguitat de la presa i el pressupost de renovació.",
          "El consum anual del conjunt d’edificis.",
          "Després de l’alerta, zona, persones afectades, hora i avisos previs disponibles.",
        ],
        best: 2,
        reason: "Aquestes dades delimiten l’abast sense acostar ningú al punt de risc.",
      },
      scope: {
        options: [
          "Registrar possible dany tèrmic sense certificar-ne l’origen.",
          "Descartar sobreescalfament perquè no consta cap dispar.",
          "Certificar una connexió deteriorada només a partir del fum.",
        ],
        best: 0,
        reason: "Una resistència de contacte elevada pot provocar calor local sense una sobreintensitat general.",
      },
      referral: {
        options: [
          "A gestió econòmica, perquè validi el retorn amb la factura.",
          "Al responsable d’emergències i a l’empresa habilitada, amb personal qualificat per valorar els danys i acreditar la seguretat.",
          "Només a l’organisme de control per a la propera periòdica.",
        ],
        best: 1,
        reason: "El pla d’emergència regeix l’alerta. L’empresa ha d’avaluar també els danys associats abans de validar el retorn.",
      },
    },
    reference: "RD 614/2001, art. 3 i 4 · REBT, ITC-BT-19, 2.9 i 2.11",
  },
  {
    code: "17-02",
    title: "Dispars després de pluja",
    report: "17.40 · Al magatzem del poliesportiu consta un segon dispar del diferencial després d’un ruixat. S’hi han incorporat equips nous. Hi coincideixen dues contractistes.",
    decisions: {
      risk: {
        options: [
          "Tractar-ho com una qüestió de facturació.",
          "Donar per segur el sector perquè el diferencial ha actuat.",
          "Advertir del possible risc elèctric i coordinar la restricció d’ús amb els responsables.",
        ],
        best: 2,
        reason: "La humitat pot agreujar el risc. Una actuació de protecció no certifica que l’espai sigui segur.",
      },
      evidence: {
        options: [
          "Historial dels dispars, funció indicada, equipament incorporat i antecedents d’humitat.",
          "Només els quilowatts contractats.",
          "El nombre total d’usuaris anuals del pavelló.",
        ],
        best: 0,
        reason: "El patró temporal i els canvis d’equipament permeten plantejar alternatives sense reproduir la fallada.",
      },
      scope: {
        options: [
          "Declarar sobrecàrrega pel nombre d’equips.",
          "Plantejar una fuita per humitat o una suma de fuites, sense determinar-ne el punt.",
          "Identificar el darrer equip incorporat com a causa provada.",
        ],
        best: 1,
        reason: "El diferencial respon al desequilibri. La coincidència amb la pluja o amb nous equips no localitza la causa.",
      },
      referral: {
        options: [
          "A la contractista de neteja perquè certifiqui l’aïllament.",
          "Només al servei de cobertes, sense informar l’altra empresa.",
          "Als concurrents per coordinar riscos i a l’empresa habilitada per a diagnosi qualificada i informe d’aïllament i proteccions.",
        ],
        best: 2,
        reason: "Cal combinar coordinació preventiva i diagnosi elèctrica, i gestionar la filtració si arriba a confirmar-se.",
      },
    },
    reference: "RD 171/2004, art. 4 · REBT, ITC-BT-19, 2.9 i ITC-BT-24, 4.1",
  },
  {
    code: "17-03",
    title: "Evacuació a l’auditori",
    report: "16.00 · Hi ha una sessió prevista al vespre. Segons l’informe professional, l’enllumenat d’evacuació de l’escala manté els nivells previstos durant 38 minuts. La llum normal funciona.",
    decisions: {
      risk: {
        options: [
          "Avisar ara el responsable del centre perquè valori l’ocupació i la seguretat de la ruta.",
          "Esperar al final de la sessió perquè hi ha llum normal.",
          "Classificar-ho com una desviació estètica.",
        ],
        best: 0,
        reason: "La deficiència afecta una funció de seguretat necessària si falla l’alimentació normal.",
      },
      evidence: {
        options: [
          "La llum natural disponible al migdia.",
          "Els trams afectats, els nivells documentats al llarg del temps i les alternatives previstes al pla.",
          "El color dels indicadors com a única prova d’autonomia.",
        ],
        best: 1,
        reason: "La valoració ha de cobrir el recorregut, el temps i les prestacions, no només un indicador.",
      },
      scope: {
        options: [
          "Confirmar que només falla la bateria.",
          "Autoritzar personalment l’obertura perquè hi ha llum ordinària.",
          "Anotar que no s’arriba a l’hora mínima, sense determinar quin component falla.",
        ],
        best: 2,
        reason: "38 minuts són insuficients. Les dades no distingeixen entre reserva, càrrega o altres elements del conjunt.",
      },
      referral: {
        options: [
          "A l’empresa habilitada amb personal qualificat per recuperar la prestació i acreditar nivells i durada davant el responsable.",
          "A programació cultural perquè validi la seguretat amb la durada de la sessió.",
          "Només a compra de recanvis, sense comprovació posterior.",
        ],
        best: 0,
        reason: "La correcció s’ha de valorar per la funció recuperada i comunicar al responsable de l’ús de la sala.",
      },
    },
    reference: "REBT, ITC-BT-28, apartats 3.1.1 i 3.3.1",
  },
  {
    code: "17-04",
    title: "Una fila intermitent",
    report: "10.20 · A la biblioteca, una fila de lluminàries de lectura parpelleja quan varia la regulació comuna. No s’informa de fum ni d’olor. L’informe separa aquest grup de l’enllumenat d’evacuació.",
    decisions: {
      risk: {
        options: [
          "Declarar una fallada total d’evacuació.",
          "Comunicar l’afectació de la zona de lectura i fer valorar si cal reubicar els usuaris.",
          "Arxivar l’alerta sense seguiment perquè és intermitent.",
        ],
        best: 1,
        reason: "L’ús de la sala pot quedar afectat, però l’informe no permet afirmar una fallada de la ruta d’evacuació.",
      },
      evidence: {
        options: [
          "Escenes i hores comunicades, punts del grup i canvis recents d’equips segons l’historial.",
          "Només la darrera factura d’energia de la ciutat.",
          "Només la durada nominal de les bateries d’evacuació.",
        ],
        best: 0,
        reason: "Cal delimitar la dependència comuna i la relació amb la regulació a partir de dades ja disponibles.",
      },
      scope: {
        options: [
          "Declarar avariades totes les fonts lluminoses.",
          "Acreditar un curtcircuit en el circuit de lectura.",
          "Considerar una incompatibilitat de regulació o un problema comú pendent de diagnosi.",
        ],
        best: 2,
        reason: "La coincidència en un grup dona pes a la hipòtesi comuna, però no confirma una peça concreta.",
      },
      referral: {
        options: [
          "A la inspecció periòdica perquè decideixi l’horari de lectura.",
          "A l’empresa habilitada amb personal qualificat per valorar la compatibilitat i documentar la resposta del grup.",
          "A compres perquè renovi totes les fonts sense valorar el control.",
        ],
        best: 1,
        reason: "Cal acreditar la recuperació de la funció amb els règims de regulació previstos i deixar constància a l’ordre.",
      },
    },
    reference: "RD 614/2001, art. 3 i 4 · REBT, ITC-BT-03, 3 i 7, i ITC-BT-44, 2.1",
  },
];

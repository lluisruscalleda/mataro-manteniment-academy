export type SymbolKind = "terminal" | "outlet" | "panel" | "switch" | "router" | "service" | "fiber";

export type Evidence = {
  readonly symbol: SymbolKind;
  readonly label: string;
  readonly detail: string;
};

export type Verdict = {
  readonly label: string;
  readonly valid: boolean;
  readonly reason: string;
};

export type Incident = {
  readonly id: string;
  readonly place: string;
  readonly report: string;
  readonly route: readonly Evidence[];
  readonly choices: readonly Verdict[];
  readonly followUp: string;
};

export const incidents: readonly Incident[] = [
  {
    id: "arxiu",
    place: "Arxiu de la Sèquia",
    report: "El taulell perd connexió a estones. L’avís indica la presa A-12. Què consta realment a l’expedient?",
    route: [
      { symbol: "terminal", label: "Taulell de consulta", detail: "Dues interrupcions durant el matí. La taula veïna ha funcionat tota l’estona." },
      { symbol: "outlet", label: "Presa A-12", detail: "El tram fix A-12 ↔ R1/P/17 té un certificat favorable del mes passat. El cordó de taula és posterior." },
      { symbol: "panel", label: "Panell R1/P/17", detail: "L’inventari vigent associa la posició 17 al port 6 del commutador C1. La posició 6 del panell correspon a una altra sala." },
      { symbol: "switch", label: "Commutador C1", detail: "El port 6 ha perdut i recuperat l’enllaç dues vegades, coincidint amb l’avís. L’últim estat és actiu." },
    ],
    choices: [
      { label: "Tancar l’avís perquè ara hi ha enllaç", valid: false, reason: "Una mostra favorable no descarta la repetició dels talls." },
      { label: "Derivar la cadena A-12 ↔ R1/P/17 ↔ C1/6", valid: true, reason: "L’històric concorda amb el símptoma i el certificat no cobria el cordó actual. La causa exacta resta oberta." },
      { label: "Donar per avariat el port C1/17", valid: false, reason: "El 17 és la posició passiva del panell. No identifica per si sol cap port del commutador." },
    ],
    followUp: "Demanar evidència d’estabilitat i servei al taulell en una franja comparable.",
  },
  {
    id: "pavello",
    place: "Pavelló de les Feixes",
    report: "Les dues sales del pavelló no arriben als serveis centrals. Els altres edificis sí. On convé centrar l’informe?",
    route: [
      { symbol: "terminal", label: "Sales Nord i Sud", detail: "Cada sala manté les impressions internes. Totes dues han perdut els serveis externs a la mateixa hora." },
      { symbol: "switch", label: "Distribuïdor de l’edifici", detail: "Les dues estrelles de sala conflueixen aquí. Només figura un troncal cap al centre." },
      { symbol: "fiber", label: "Troncal òptic T-8", detail: "L’informe del tram sencer indica 4,1 dB de pèrdua. El projecte fictici admet 3,5 dB. No hi ha dades per unió." },
      { symbol: "router", label: "Encaminador central", detail: "Les altres seus arriben als mateixos serveis per altres troncals. No consta l’estat detallat de la interfície del pavelló." },
    ],
    choices: [
      { label: "Declarar bruta la primera connexió òptica", valid: false, reason: "La pèrdua agregada no permet distingir entre unions, curvatura o altres causes." },
      { label: "Registrar una caiguda de tota la xarxa municipal", valid: false, reason: "Les altres seus mantenen l’accés i el trànsit local continua disponible." },
      { label: "Informar de l’excés de 0,6 dB al tram comú", valid: true, reason: "4,1 − 3,5 = 0,6 dB. La desviació i l’abast justifiquen prioritzar T-8 i els seus extrems, sense afirmar la causa." },
    ],
    followUp: "Demanar l’informe especialitzat del tram i la confirmació dels serveis centrals des de totes dues sales.",
  },
  {
    id: "biblioteca",
    place: "Biblioteca dels Verns",
    report: "L’aplicació de préstec no s’obre al taulell. Quina funció cal prioritzar en la derivació?",
    route: [
      { symbol: "terminal", label: "Ordinador de préstec", detail: "Configuració automàtica d’adreça vigent. L’informe del mateix interval confirma impressió local." },
      { symbol: "switch", label: "Commutador de sala", detail: "L’enllaç local consta actiu i sense interrupcions registrades. Això no acredita el servei de préstec." },
      { symbol: "router", label: "Sortida de la biblioteca", detail: "Segons l’informe d’informàtica, el recurs remot respon per adreça des del taulell." },
      { symbol: "service", label: "Servei de préstec", detail: "L’informe indica error explícit de resolució del nom del recurs. No hi ha dades de la configuració de noms d’altres seus." },
    ],
    choices: [
      { label: "Revisió de la resolució de noms (DNS)", valid: true, reason: "L’accés per adreça i l’error de nom acoten la funció afectada. No demostren l’aturada de cap servidor concret." },
      { label: "Interrupció física total de la presa", valid: false, reason: "La comunicació local i l’accés per adreça són incompatibles amb una interrupció total en el mateix interval." },
      { label: "Absència de concessió d’adreça", valid: false, reason: "El registre confirma que la concessió continua vigent." },
    ],
    followUp: "Demanar la confirmació que el préstec torna a funcionar pel nom habitual al taulell afectat.",
  },
  {
    id: "casal",
    place: "Casal del Molí",
    report: "La recepció rep trucades amb àudio entretallat a l’obertura. Què cal comunicar a telefonia?",
    route: [
      { symbol: "terminal", label: "Telèfon de recepció", detail: "L’aparell està encès i estableix les trucades. Els talls només afecten l’àudio rebut." },
      { symbol: "switch", label: "Commutador de veu", detail: "Alimentació pel cable Ethernet (PoE) disponible. L’informe no indica interrupcions d’enllaç." },
      { symbol: "router", label: "Camí entre seus", detail: "El resum de recepció comptabilitza tots els paquets de la mostra, però els intervals entre arribades són molt irregulars." },
      { symbol: "service", label: "Centraleta", detail: "Consten trucades establertes. La mostra de tarda, sense queixes, té intervals regulars." },
    ],
    choices: [
      { label: "Pèrdua de paquets demostrada a la centraleta", valid: false, reason: "A la mostra no hi falten paquets i no s’ha localitzat cap origen." },
      { label: "Variació temporal d’arribada durant l’obertura", valid: true, reason: "La variabilitat dels intervals, anomenada jitter, pot afectar l’àudio encara que arribin tots els paquets." },
      { label: "Fallada total d’alimentació del telèfon", valid: false, reason: "L’aparell estableix trucades i l’informe indica alimentació disponible." },
    ],
    followUp: "Contrastar qualitat d’àudio i regularitat temporal en trucades de la mateixa franja.",
  },
];

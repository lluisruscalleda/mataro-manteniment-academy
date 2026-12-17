export type Field = {
  label: string;
  initial: number;
  min: number;
  max: number;
  choices?: readonly string[];
};

export type Reading = readonly [label: string, value: number, unit: string];
export type Plot =
  | { kind: "curve"; x: string; y: string; square: boolean }
  | { kind: "series" | "parallel" | "mixed" }
  | { kind: "ac"; factor: number }
  | { kind: "meter" | "conversion" };

type Result = { readings: Reading[]; formula: string; plot: Plot };
type Lab = {
  title: string;
  challenge: string;
  fields: readonly Field[];
  solve: (...values: number[]) => Result;
};

const numberField = (label: string, initial: number, min: number, max: number): Field =>
  ({ label, initial, min, max });
const choice = (label: string, choices: string[]): Field =>
  ({ label, choices, initial: 0, min: 0, max: choices.length - 1 });
const volts = numberField("Tensió (V)", 24, 0, 500);
const amps = numberField("Intensitat (A)", 2, 0, 100);
const resistor = (label: string, initial: number) => numberField(`${label} (Ω)`, initial, 0.01, 1e6);
const r = resistor("Resistència", 12);
const pair = [volts, resistor("R₁", 6), resistor("R₂", 12)];
const parallel = (a: number, b: number) => a * b / (a + b);
const curve = (x: string, y: string, square = false): Plot => ({ kind: "curve", x, y, square });

const conversions = [
  ["mA", "A", 1e-3], ["A", "mA", 1e3], ["µA", "A", 1e-6],
  ["kΩ", "Ω", 1e3], ["MΩ", "Ω", 1e6], ["mS", "S", 1e-3],
  ["mV", "V", 1e-3], ["W", "kW", 1e-3], ["kWh", "J", 3.6e6],
  ["J", "kWh", 1 / 3.6e6], ["min", "h", 1 / 60], ["Ah", "C", 3600],
  ["ms", "s", 1e-3], ["kHz", "Hz", 1e3],
] as const;

export const labs = {
  ohm: {
    title: "Llei d’Ohm",
    challenge: "Duplica la tensió sense canviar la resistència. Què varia i què es manté?",
    fields: [volts, r],
    solve: (u, resistance) => ({
      formula: "Resistor òhmic en CC · I = U / R · G = 1 / R",
      plot: curve("U (V)", "I (A)"),
      readings: [["Intensitat", u / resistance, "A"], ["Conductància", 1 / resistance, "S"]],
    }),
  },
  power: {
    title: "Potència en CC",
    challenge: "Mantén el corrent i redueix a la meitat la tensió. Quants joules es transfereixen cada segon?",
    fields: [volts, amps],
    solve: (u, i) => ({
      formula: "Receptor en corrent continu estable · P = U · I",
      plot: curve("U (V)", "P (W)"),
      readings: [["Potència", u * i, "W"], ["Potència en kW", u * i / 1000, "kW"]],
    }),
  },
  energy: {
    title: "Consum per interval",
    challenge: "Compara 600 W durant 30 minuts amb 300 W durant una hora.",
    fields: [numberField("Potència activa (W)", 600, 0, 1e6), numberField("Durada (min)", 30, 0, 44640)],
    solve: (p, minutes) => ({
      formula: "Potència constant · E (Wh) = P (W) · minuts / 60 · 1 Wh = 3.600 J",
      plot: curve("t (min)", "E (Wh)"),
      readings: [["Energia", p * minutes / 60, "Wh"], ["Comptador", p * minutes / 60000, "kWh"],
        ["Energia en joules", p * minutes * 60, "J"]],
    }),
  },
  series: {
    title: "Sèrie",
    challenge: "Comprova si les dues caigudes sumen la tensió de la font en canviar R₂.",
    fields: pair,
    solve: (u, a, b) => {
      const i = u / (a + b);
      return {
        formula: "CC · Rₑ = R₁ + R₂ · I = U / Rₑ · cada caiguda és I × R",
        plot: { kind: "series" },
        readings: [["Equivalent", a + b, "Ω"], ["Corrent comú", i, "A"],
          ["Caiguda a R₁", i * a, "V"], ["Caiguda a R₂", i * b, "V"]],
      };
    },
  },
  parallel: {
    title: "Paral·lel",
    challenge: "Iguala els resistors i compara el corrent de cada branca amb el total.",
    fields: pair,
    solve: (u, a, b) => ({
      formula: "CC · Rₑ = R₁ × R₂ / (R₁ + R₂) · I = I₁ + I₂ · cada branca rep U",
      plot: { kind: "parallel" },
      readings: [["Equivalent", parallel(a, b), "Ω"], ["Corrent total", u / parallel(a, b), "A"],
        ["Corrent a R₁", u / a, "A"], ["Corrent a R₂", u / b, "A"]],
    }),
  },
  mixed: {
    title: "Circuit mixt",
    challenge: "Canvia R₁. Revisa la tensió que queda al bloc paral·lel i la suma dels corrents.",
    fields: [...pair, resistor("R₃", 4)],
    solve: (u, a, b, c) => {
      const block = parallel(b, c);
      const i = u / (a + block);
      const drop = i * block;
      return {
        formula: "CC · Rₑ = R₁ + (R₂ ∥ R₃) · Ubloc = I × (R₂ ∥ R₃) · I = I₂ + I₃",
        plot: { kind: "mixed" },
        readings: [["Equivalent", a + block, "Ω"], ["Corrent a R₁", i, "A"],
          ["Caiguda a R₁", i * a, "V"], ["Tensió del bloc", drop, "V"],
          ["Corrent a R₂", drop / b, "A"], ["Corrent a R₃", drop / c, "A"]],
      };
    },
  },
  joule: {
    title: "Efecte Joule",
    challenge: "Dobla la intensitat. Es duplica o es quadruplica l’energia dissipada?",
    fields: [amps, r, numberField("Temps (s)", 60, 0, 86400)],
    solve: (i, resistance, t) => ({
      formula: "CC estable i R constant · P = I² × R · E = P × t · No calcula la temperatura.",
      plot: curve("I (A)", "E (J)", true),
      readings: [["Energia tèrmica", i ** 2 * resistance * t, "J"], ["Dissipació", i ** 2 * resistance, "W"]],
    }),
  },
  units: {
    title: "Conversions",
    challenge: "Passa de kWh a joules i fes el camí invers. Distingeix els prefixos dels canvis de temps.",
    fields: [choice("Canvi d’unitat", conversions.map(([from, to]) => `${from} → ${to}`)),
      numberField("Valor d’origen", 250, 0, 1e9)],
    solve: (index, value) => {
      const [from, to, scale] = conversions[index];
      return {
        formula: `Canvi d’escala · 1 ${from} = ${format(scale)} ${to} (factor mostrat arrodonit)`,
        plot: { kind: "conversion" },
        readings: [["Resultat", value * scale, to], ["Origen", value, from]],
      };
    },
  },
  ac: {
    title: "Potència en CA",
    challenge: "Amb U i I fixes, baixa el factor de potència. Compara watts i voltamperes.",
    fields: [choice("Sistema sinusoidal", ["Monofàsic", "Trifàsic equilibrat"]),
      numberField("Tensió eficaç (V; entre fases en trifàsic)", 230, 0.01, 1000),
      numberField("Intensitat eficaç de línia (A)", 5, 0.001, 1000),
      numberField("Factor de potència", 0.8, 0, 1), numberField("Freqüència (Hz)", 50, 0.01, 1e4)],
    solve: (three, u, i, factor, frequency) => {
      const s = (three ? Math.sqrt(3) : 1) * u * i;
      return {
        formula: `S = ${three ? "√3 × Uₗ × Iₗ" : "U × I"} · P = S × FP · |Q| = √(S² − P²) · T = 1 / f`,
        plot: { kind: "ac", factor },
        readings: [["Activa", s * factor, "W"], ["Aparent", s, "VA"],
          ["Reactiva (mòdul)", s * Math.sqrt(1 - factor ** 2), "var"], ["Període", 1000 / frequency, "ms"]],
      };
    },
  },
  meter: {
    title: "Mesures simulades",
    challenge: "Compara la lectura de la font amb les de cada element de la sèrie. En mode Ω només hi ha un resistor aïllat.",
    fields: [choice("Indicador ideal", ["Voltímetre", "Amperímetre", "Ohmímetre"]),
      choice("Element observat", ["R₁", "R₂"]), ...pair],
    solve: (mode, selected, u, a, b) => {
      const part = selected ? b : a;
      const i = u / (a + b);
      const readings: Reading[] = [
        ["Tensió entre nodes", i * part, "V"], ["Corrent de la sèrie", i, "A"], ["Resistor aïllat", part, "Ω"],
      ];
      return {
        formula: ["CC · V compara els extrems de l’element · Uᵢ = I × Rᵢ",
          "CC · A indica el corrent comú · I = U / (R₁ + R₂)",
          "Ω · Resistència de l’element virtual separat, sense font."][mode],
        plot: { kind: "meter" },
        readings: [readings[mode]],
      };
    },
  },
} satisfies Record<string, Lab>;

export type LabId = keyof typeof labs;
export function initialValues(id: LabId): string[] {
  return labs[id].fields.map(field => String(field.initial));
}

export function isActive(id: LabId, raw: readonly string[], index: number): boolean {
  return id !== "meter" || raw[0] !== "2" || index < 2 || index === Number(raw[1]) + 3;
}

export function calculate(id: LabId, raw: readonly string[]) {
  const lab: Lab = labs[id];
  const values = lab.fields.map((field, index) => {
    if (!isActive(id, raw, index)) return field.initial;
    const text = raw[index]?.trim().replace(",", ".") ?? "";
    if (field.choices && String(Number(text)) !== raw[index]) return NaN;
    return text.length <= 18 && /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ? Number(text) : NaN;
  });
  const invalid = lab.fields.findIndex(({ min, max, choices }, i) =>
    !Number.isFinite(values[i]) || values[i] < min || values[i] > max ||
    (choices !== undefined && !Number.isInteger(values[i])));
  if (invalid !== -1) return { invalid } as const;
  return { invalid, values, ...lab.solve(...values) } as const;
}

const decimal = new Intl.NumberFormat("ca-ES", { maximumSignificantDigits: 7 });
const scientific = new Intl.NumberFormat("ca-ES", { maximumSignificantDigits: 7, notation: "scientific" });
export function format(value: number): string {
  return (value !== 0 && (Math.abs(value) < 0.0001 || Math.abs(value) >= 1e8) ? scientific : decimal).format(value);
}

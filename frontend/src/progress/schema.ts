export type Answer = { choice: string; correct: boolean; at: string; streak?: number };
export type Review = { due: number; streak: number };
export type Result = {
  at: string; title: string; correct: number; wrong: number; total: number;
  grade: number | null; topics: number[];
};
export type ProgressState = {
  version: 2;
  completedLessons: string[];
  answers: Record<string, Answer>;
  favorites: string[];
  solved: string[];
  notes: Record<string, string>;
  work: Record<string, string>;
  reviews: Record<string, Review>;
  lastLesson: string;
  seconds: number;
  history: Result[];
};

export function initial(): ProgressState {
  return {
    version: 2, completedLessons: [], answers: {}, favorites: [], solved: [],
    notes: {}, work: {}, reviews: {}, lastLesson: "", seconds: 0, history: [],
  };
}

const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const count = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
const date = (v: unknown) => typeof v === "string" && Number.isFinite(Date.parse(v));
const ids = (v: unknown) => Array.isArray(v) && v.every(id => typeof id === "string" && id.length > 0);
const texts = (v: unknown) => object(v) && Object.values(v).every(text => typeof text === "string");

function validResult(r: unknown): boolean {
  return object(r) && date(r.at) && typeof r.title === "string" &&
    count(r.correct) && count(r.wrong) && count(r.total) && r.correct + r.wrong <= r.total &&
    (r.grade === null || Number.isFinite(r.grade)) && Array.isArray(r.topics) && r.topics.every(count);
}

// La primera versió exportava només les marques i l’última resposta, sense versió.
export function migrate(input: unknown): ProgressState {
  const invalid = new Error("Còpia incompleta o amb un format desconegut. No s’ha substituït cap dada.");
  if (!object(input) || !ids(input.completedLessons) || !object(input.answers)) throw invalid;
  if (input.version !== undefined && input.version !== 1 && input.version !== 2) {
    throw Error("Versió de progrés incompatible. Obre la còpia amb una versió compatible.");
  }
  for (const a of Object.values(input.answers)) {
    if (!object(a) || typeof a.choice !== "string" || !/^[A-D]$/.test(a.choice) ||
      typeof a.correct !== "boolean" || !date(a.at) || (a.streak !== undefined && !count(a.streak))) throw invalid;
  }
  const data = input.version === 2 ? input : { ...initial(), ...input, version: 2 };
  if (!ids(data.favorites) || !ids(data.solved) || !texts(data.notes) || !texts(data.work) ||
    !count(data.seconds) || typeof data.lastLesson !== "string" ||
    !Array.isArray(data.history) || !data.history.every(validResult) || !object(data.reviews) ||
    !Object.values(data.reviews).every(v => object(v) && count(v.due) && count(v.streak))) throw invalid;
  // No es filtren els identificadors pel catàleg actual: una retirada pot ser temporal.
  return data as ProgressState;
}

export function nextReview(previous: Review | undefined, known: boolean, now: number): Review {
  const streak = known ? (previous?.streak ?? 0) + 1 : 0;
  const interval = streak === 0 ? 600_000 : [1, 3, 7, 14, 30][Math.min(4, streak - 1)] * 86_400_000;
  return { streak, due: now + interval };
}

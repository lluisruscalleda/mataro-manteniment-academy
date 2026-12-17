import type { Question } from "../content/catalog";
import type { ProgressState } from "../progress/schema";
import { scoreTheoretical } from "./score";

export const modes = {
  published: "Simulacre de temes publicats",
  custom: "Simulacre personalitzat",
  general: "Simulacre del temari general disponible",
  failed: "Repàs de preguntes fallades",
  learning: "Repàs de preguntes pendents de dominar",
};
export type Mode = keyof typeof modes;

export function pool(questions: Question[], mode: Mode, selection: number[], answers: ProgressState["answers"]) {
  return questions.filter(q => {
    if (mode === "failed") return answers[q.id]?.correct === false;
    if (mode === "learning") return (answers[q.id]?.streak ?? 0) < 2;
    return selection.includes(q.topic);
  });
}

function shuffle<T>(input: T[]) {
  const items = [...input];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

// Una pregunta de cada tema abans de repetir-ne cap, també en una selecció petita.
export function draw(questions: Question[], size: number) {
  const groups = new Map<number, Question[]>();
  for (const q of shuffle(questions)) {
    const group = groups.get(q.topic) ?? [];
    group.push(q);
    groups.set(q.topic, group);
  }
  const result: Question[] = [];
  while (result.length < Math.min(size, questions.length)) {
    for (const group of shuffle([...groups.values()])) {
      const q = group.pop();
      if (q) result.push(q);
      if (result.length === size) break;
    }
  }
  return result;
}

export function coverage(questions: Question[]) {
  return [...new Set(questions.map(q => q.topic))].sort((a, b) => a - b);
}

export function evaluate(questions: Question[], choices: Record<string, string>, mock: boolean) {
  const scored = mock ? questions.slice(0, 20) : questions;
  const entries = scored.filter(q => choices[q.id]).map(q => ({
    id: q.id, choice: choices[q.id], correct: choices[q.id] === q.correctOption,
  }));
  const correct = entries.filter(entry => entry.correct).length;
  const wrong = entries.length - correct;
  return {
    entries, result: {
      correct, wrong, total: scored.length, topics: coverage(scored),
      grade: mock ? scoreTheoretical(correct, wrong) : null,
    },
  };
}

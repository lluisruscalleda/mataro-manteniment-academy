export const stages = [
  { id: "risk", title: "Quin risc prioritzes?" },
  { id: "evidence", title: "Quines dades demanes?" },
  { id: "scope", title: "Què pots concloure com a gestor?" },
  { id: "referral", title: "A qui ho derives i què demanes?" },
] as const;

type Stage = (typeof stages)[number]["id"];
export type Choice = 0 | 1 | 2;
export type Answers = Partial<Record<Stage, Choice>>;

type Decision = {
  readonly options: readonly [string, string, string];
  readonly best: Choice;
  readonly reason: string;
};

export type Incident = {
  readonly code: string;
  readonly title: string;
  readonly report: string;
  readonly decisions: Readonly<Record<Stage, Decision>>;
  readonly reference: string;
};

export function assess(incident: Incident, answers: Answers) {
  const feedback = stages.map(({ id, title }) => {
    const { best, options, reason } = incident.decisions[id];
    return { id, title, correct: answers[id] === best, expected: options[best], reason };
  });
  const pending = stages.filter(({ id }) => answers[id] === undefined).length;
  const score = feedback.filter(({ correct }) => correct).length;
  return { pending, score, feedback, ready: score === stages.length };
}

import { useState } from "react";
import { exclusion, type Question } from "./catalog";
import { recordAnswers } from "../progress/store";
import { evaluate } from "../exam/session";
import { formatGrade } from "../exam/score";

const difficultyLabel = {
  basic: "bàsic",
  intermediate: "intermedi",
  advanced: "avançat",
};

export function TestRunner({ questions, title, mock = false }: { questions: Question[]; title: string; mock?: boolean }) {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (questions.length === 0) return null;

  const { entries, result } = evaluate(questions, choices, mock);

  function submit(): void {
    setSubmitted(true);
    recordAnswers(entries, { ...result, title });
  }

  return (
    <section className="mt-10 border-t border-line pt-8" aria-labelledby="test-heading">
      <h2 id="test-heading" className="font-serif text-2xl text-pine-dark">
        {title}
      </h2>
      <p className="mt-2 text-sm">
        {questions.length} preguntes. La correcció es mostra en enviar. Les que deixis en blanc no sumen ni resten, com a la prova teòrica.
      </p>
      <ol className="mt-6 space-y-8">
        {questions.map((question, index) => {
          const choice = choices[question.id];
          return (
            <li key={question.id} className="border border-line bg-panel p-4">
              <p className="text-xs uppercase tracking-wide text-pine">
                {index + 1}. {mock && index >= 20 && "Reserva · "}Tema {question.topic} · {difficultyLabel[question.difficulty]}
              </p>
              {exclusion(question) && <p className="text-sm text-clay">Només per practicar. {exclusion(question)}</p>}
              <p className="mt-2 font-medium">{question.prompt}</p>
              <fieldset className="mt-3 space-y-2">
                <legend className="sr-only">{question.prompt}</legend>
                {question.options.map((option) => {
                  const show = submitted;
                  const isCorrect = option.key === question.correctOption;
                  const isChosen = option.key === choice;
                  return (
                    <label key={option.key} className="flex gap-2">
                      <input
                        type="radio"
                        name={question.id}
                        value={option.key}
                        checked={choice === option.key}
                        disabled={submitted}
                        onChange={() => setChoices((current) => ({ ...current, [question.id]: option.key }))}
                      />
                      <span>
                        <strong>{option.key}.</strong> {option.text}
                        {show && isCorrect ? " — correcta" : ""}
                        {show && isChosen && !isCorrect ? " — la teva resposta" : ""}
                      </span>
                    </label>
                  );
                })}
                {!submitted && choice && <button className="text-sm underline" onClick={() =>
                  setChoices(current => ({ ...current, [question.id]: "" }))}>Deixar en blanc</button>}
              </fieldset>
              {submitted && (
                <div className="mt-3 space-y-2 text-sm">
                  {!choice && <p>En blanc: no compta.</p>}
                  <p>{question.explanationCorrect}</p>
                  {question.options
                    .filter((option) => option.key !== question.correctOption)
                    .map((option) => (
                      <p key={option.key}>
                        <strong>{option.key}.</strong> {question.explanationsIncorrect[option.key]}
                      </p>
                    ))}
                  {question.source && <p className="text-xs text-pine-dark">Font: {question.source}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {!submitted ? (
        <button type="button" className="mt-6 bg-pine px-4 py-2 text-paper" onClick={submit}>
          Corregir
        </button>
      ) : (
        <div className="mt-6 font-semibold" role="status">
          {result.correct} encerts, {result.wrong} errors i {result.total - entries.length} en blanc.
          {result.grade !== null && <p>Nota: {formatGrade(result.grade)}/10. {result.grade >= 5 ? "Apte" : "No apte"}. Les reserves no puntuen.</p>}
          <button className="underline" onClick={() => {
            setSubmitted(false);
            setChoices({});
            document.getElementById("test-heading")?.scrollIntoView();
          }}>Repetir el test</button>
        </div>
      )}
    </section>
  );
}

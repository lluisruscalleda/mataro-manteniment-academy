import { useId, useRef, useState } from "react";
import { assess, stages, type Answers, type Incident } from "./diagnosis";
import { incidents } from "./incidents";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine";

function IncidentForm({ incident }: { incident: Incident }) {
  const groupId = useId();
  const [answers, setAnswers] = useState<Answers>({});
  const [review, setReview] = useState(false);
  const result = assess(incident, answers);
  const title = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (result.pending) return;
        setReview(true);
        requestAnimationFrame(() => summary.current?.focus());
      }}
    >
      <div className="border-l-4 border-clay bg-paper px-4 py-3">
        <h3 ref={title} tabIndex={-1} className={`font-semibold text-clay ${focusRing}`}>
          Avís {incident.code} · {incident.title}
        </h3>
        <p className="mt-1 max-w-prose">{incident.report}</p>
      </div>
      {stages.map(({ id, title: prompt }, index) => {
        const { options } = incident.decisions[id];
        return (
          <fieldset key={id} className="mt-6 min-w-0 border-b border-line pb-3">
            <legend className="mb-1 font-semibold text-pine-dark">{index + 1}. {prompt}</legend>
            {([0, 1, 2] as const).map((choice) => (
              <label
                key={choice}
                className={`flex min-h-12 cursor-pointer items-start gap-3 rounded px-3 py-3 hover:bg-paper focus-within:outline-2 focus-within:outline-pine ${
                  answers[id] === choice ? "bg-pine/10" : ""
                }`}
              >
                <input
                  type="radio"
                  required
                  name={`${groupId}-${id}`}
                  value={choice}
                  checked={answers[id] === choice}
                  className="mt-1 size-5 shrink-0 accent-pine"
                  onChange={() => {
                    setAnswers((previous) => ({ ...previous, [id]: choice }));
                    setReview(false);
                  }}
                />
                <span>{options[choice]}</span>
              </label>
            ))}
          </fieldset>
        );
      })}
      <div className="my-5 flex flex-wrap items-center gap-3">
        <button type="submit" className={`min-h-12 cursor-pointer rounded bg-pine px-4 py-2 font-semibold text-white hover:bg-pine-dark ${focusRing}`}>
          Revisar la derivació
        </button>
        <button
          type="button"
          className={`min-h-12 cursor-pointer px-2 font-semibold text-pine underline underline-offset-4 ${focusRing}`}
          onClick={() => {
            setAnswers({});
            setReview(false);
            title.current?.focus();
          }}
        >
          Tornar-hi
        </button>
        <span role="status" className="text-sm">
          {stages.length - result.pending} de {stages.length} decisions
        </span>
      </div>
      {review && (
        <div className="border-t-2 border-pine pt-4">
          <h3 ref={summary} tabIndex={-1} className={`font-serif text-xl font-bold text-pine-dark ${focusRing}`}>
            {result.ready ? "Derivació ben plantejada" : "Cal revisar la derivació"} · {result.score}/{stages.length}
          </h3>
          <p className="mt-1">L’ordre simulada queda oberta fins a la valoració professional.</p>
          <ol className="my-4 space-y-4">
            {result.feedback.map(({ id, correct, expected, reason }, index) => (
              <li key={id}>
                <strong className={correct ? "text-pine" : "text-clay"}>
                  {index + 1}. {correct ? "Correcte" : "Revisa la decisió"}:
                </strong>{" "}
                {expected}
                <p className="mt-1">{reason}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm">Marc de referència: {incident.reference}. Criteris aplicats al cas fictici.</p>
        </div>
      )}
    </form>
  );
}

export default function Workshop() {
  const [incident, setIncident] = useState(incidents[0]);
  const heading = useId();
  return (
    <section aria-labelledby={heading} className="not-prose mx-auto w-full min-w-0 max-w-3xl break-words bg-panel p-4 leading-relaxed text-ink sm:p-7">
      <h2 id={heading} className="font-serif text-2xl font-bold text-pine-dark sm:text-3xl">
        Diagnòstic d’avaries
      </h2>
      <p className="mt-2 max-w-prose">
        Ets a la recepció d’avisos. Prepara una ordre de treball a partir de l’informe.
        Simulació 100 % virtual: no facis cap maniobra, prova ni manipulació real.
      </p>
      <label className="my-5 block">
        <span className="font-semibold">Cas fictici</span>
        <select
          className={`mt-1 block min-h-12 w-full rounded border border-pine bg-panel px-2 ${focusRing}`}
          value={incident.code}
          onChange={(event) => {
            const selected = incidents.find(({ code }) => code === event.target.value);
            if (selected) setIncident(selected);
          }}
        >
          {incidents.map(({ code, title }) => <option key={code} value={code}>{code} · {title}</option>)}
        </select>
        <span className="mt-1 block text-sm">En canviar de cas començaràs una ordre nova.</span>
      </label>
      <IncidentForm key={incident.code} incident={incident} />
    </section>
  );
}

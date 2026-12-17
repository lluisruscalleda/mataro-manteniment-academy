import { useReducer, useState } from "react";
import { incidents, type Incident, type SymbolKind } from "./cases";
import { complete, initialReview, reviewIncident, type Action, type Review } from "./diagnosis";

const symbols: Record<SymbolKind, string> = {
  terminal: "M8 9h32v21H8z M24 30v6m-9 0h18M12 25h24",
  outlet: "M10 6h28v30H10z M15 15h18v11h-5v4h-8v-4h-5z M20 15v4m4-4v4m4-4v4",
  panel: "M4 10h40v22H4z M9 17h6v8H9z M21 17h6v8h-6z M33 17h6v8h-6z",
  switch: "M3 12h42v18H3z M8 21h4v4H8z M16 21h4v4h-4z M24 21h4v4h-4z M35 18h5m-5 6h5",
  router: "M24 4a17 17 0 1 0 .01 0 M12 21h24m-4-4 4 4-4 4m-16-8-4 4 4 4M24 10v22m-4-18 4-4 4 4m-8 14 4 4 4-4",
  service: "M9 5h30v32H9z M9 16h30M9 26h30 M14 10h3m-3 11h3m-3 10h3M25 10h8m-8 11h8m-8 10h8",
  fiber: "M24 0v7C24 24 6 10 6 23s36 13 36 0-18-1-18 12v7 M10 23c0 7 28 7 28 0S10 16 10 23z",
};

function RouteSymbol({ kind, first, last }: { kind: SymbolKind; first: boolean; last: boolean }) {
  return (
    <svg viewBox="0 0 48 62" aria-hidden="true" className="w-12 shrink-0 self-center"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {!first && <path d="M24 0v10" />}
      <path transform="translate(0 10)" d={symbols[kind]} />
      {!last && <path d="M24 52v10m-4-5 4 4 4-4" />}
    </svg>
  );
}

const focus = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-clay";

function CaseSheet({ incident }: { incident: Incident }) {
  const [review, dispatch] = useReducer(
    (state: Review, action: Action) => reviewIncident(incident, state, action),
    initialReview,
  );
  const active = review.inspected.at(-1);
  const ready = complete(incident, review);
  const answer = review.answer;
  return (
    <>
      <p className="my-4 max-w-prose font-medium">{incident.report}</p>
      <div className="grid gap-4 @xl:grid-cols-2">
        <div>
          <h4 className="mb-2 font-bold">Recorregut de la incidència</h4>
          <ol className="m-0 list-none overflow-visible border-y border-line p-0">
            {incident.route.map((point, index) => (
              <li key={point.label}>
                <button type="button" aria-pressed={active === point}
                  onClick={() => dispatch({ type: "inspect", point })}
                  className={`${focus} flex min-h-16 w-full items-center gap-3 px-2 text-left aria-pressed:bg-pine aria-pressed:text-panel hover:underline`}>
                  <RouteSymbol kind={point.symbol} first={index === 0} last={index === incident.route.length - 1} />
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{point.label}</span>
                  {review.inspected.includes(point) && <span><span aria-hidden="true">✓</span><span className="sr-only">Consultat</span></span>}
                </button>
              </li>
            ))}
          </ol>
          <div role="status" aria-atomic="true" className="mt-3 border-l-4 border-pine bg-paper p-3">
            <p className="text-sm font-bold">{review.inspected.length} de {incident.route.length} punts consultats</p>
            {active ? <p className="mt-1"><strong>{active.label}.</strong> {active.detail}</p>
              : <p>Tria un símbol o el seu nom per llegir l’informe d’aquell punt.</p>}
          </div>
        </div>
        <div>
          <fieldset className="min-w-0" disabled={!ready}>
            <legend className="mb-2 font-bold">Quin diagnòstic provisional faries?</legend>
            {!ready && <p className="mb-3 text-sm">Consulta els quatre punts per poder respondre.</p>}
            <div className="grid gap-2">
              {incident.choices.map(choice => (
                <button key={choice.label} type="button" aria-pressed={answer === choice}
                  className={`${focus} min-h-12 border border-pine px-3 py-2 text-left text-pine-dark enabled:hover:underline disabled:border-line disabled:text-stone-600 aria-pressed:bg-pine aria-pressed:text-panel`}
                  onClick={() => dispatch({ type: "decide", choice })}>
                  {choice.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div role="status" aria-atomic="true">
            {answer && (
              <div className="mt-3">
                <p className={`font-bold ${answer.valid ? "text-pine" : "text-clay"}`}>
                  {answer.valid ? "Diagnòstic justificat" : "Revisa els indicis i torna-ho a provar"}
                </p>
                <p>{answer.reason}</p>
                {answer.valid && <p className="mt-2"><strong>Seguiment:</strong> {incident.followUp}</p>}
              </div>
            )}
          </div>
          <button type="button" className={`${focus} mt-3 min-h-11 text-pine underline`}
            onClick={() => dispatch({ type: "reset" })}>Reinicia el cas</button>
        </div>
      </div>
    </>
  );
}

export default function Workshop() {
  const [incident, setIncident] = useState(incidents[0]);
  return (
    <section aria-label="Taller virtual de connectivitat" className="@container min-w-0 bg-panel p-4 text-ink sm:p-6">
      <h3 className="font-serif text-2xl font-bold text-pine-dark">Del taulell al servei</h3>
      <p className="my-2 max-w-prose">Edificis ficticis i informes simulats. No es fan connexions, proves de xarxa ni manipulacions reals.</p>
      <fieldset className="min-w-0">
        <legend className="mb-2 font-bold">Tria l’equipament</legend>
        <div className="flex flex-wrap gap-2">
          {incidents.map(item => (
            <button type="button" key={item.id} aria-pressed={incident.id === item.id}
              onClick={() => setIncident(item)}
              className={`${focus} min-h-11 border-b-2 border-line px-2 text-left text-pine-dark aria-pressed:border-pine aria-pressed:bg-paper aria-pressed:font-bold hover:underline`}>
              {item.place}
            </button>
          ))}
        </div>
      </fieldset>
      <CaseSheet key={incident.id} incident={incident} />
    </section>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { eligible, published, questions, topicByNumber, topics, type Question } from "../content/catalog";
import { TestRunner } from "../content/TestRunner";
import { useProgress } from "../progress/store";
import { coverage, draw, modes, pool, type Mode } from "./session";

export function Simulations() {
  const [mode, setMode] = useState<Mode>("published");
  const [custom, setCustom] = useState<number[]>([]);
  const [session, setSession] = useState<Question[]>([]);
  const { answers } = useProgress();
  const mock = mode !== "failed" && mode !== "learning";
  const selection = mode === "custom" ? custom :
    published.filter(t => mode !== "general" || t.scope === "general").map(t => t.number);
  const available = pool(eligible, mode, selection, answers);
  const represented = coverage(session.length ? session.slice(0, mock ? 20 : session.length) : available);

  return <article className="study-page">
    <h1>Simulacres i repàs</h1>
    {!session.length && <>
      <label>Modalitat
        <select className="control" value={mode} onChange={e => setMode(e.target.value as Mode)}>
          {Object.entries(modes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      {mode === "custom" && <fieldset className="space-y-2">
        <legend>Tria un o més temes</legend>
        {published.map(t => <label key={t.number} className="block">
          <input type="checkbox" checked={custom.includes(t.number)} onChange={e =>
            setCustom(e.target.checked ? [...custom, t.number] : custom.filter(n => n !== t.number))} />
          {" "}{t.number}. {t.officialText}
        </label>)}
      </fieldset>}
      <p>{available.length} preguntes aptes per a aquesta selecció. Del banc publicat se n’exclouen {questions.length - eligible.length} per incidències o verificació parcial.</p>
      {mock ? <p>20 preguntes puntuables i 2 de reserva. <Link to="/puntuacio">Criteri de puntuació</Link>. No hi ha límit de temps.</p> :
        <p>Fins a 20 preguntes sense nota de simulacre. Es repassen els últims errors o les preguntes que encara no has encertat dues vegades seguides, incloses les noves.</p>}
    </>}
    <p><strong>{!session.length ? "Temes candidats" : mock ? "Cobertura puntuable" : "Cobertura del repàs"}: {represented.length} de {topics.length} temes oficials.</strong>{" "}
      {represented.map(n => topicByNumber(n)?.status === "Disponible parcialment" ? `${n} (parcial)` : n).join(", ")}</p>
    {session.length ? <>
      <button className="action" onClick={() => setSession([])}>Tornar a la selecció</button>
      <TestRunner questions={session} title={modes[mode]} mock={mock} />
    </> : available.length >= (mock ? 22 : 1) ?
      <button className="action" onClick={() => setSession(draw(available, mock ? 22 : 20))}>Començar</button> :
      <p role="status">{mock ? "Tria prou temes per arribar a 22 preguntes aptes." : "No hi ha preguntes pendents en aquest repàs."}</p>}
  </article>;
}

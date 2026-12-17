import { useCallback, useMemo, useState } from "react";
import { background, categories, districts, exam, jobs, layers, place, search, sources, type Place } from "./model";
import { StreetMap } from "./Map";

const control = "border border-line bg-panel p-2 w-full min-w-0";
const action = "border border-pine px-3 py-2 text-left hover:bg-pine/10 aria-pressed:bg-pine aria-pressed:text-white";

function Details({ item }: { item: Place }) {
  const point = item.geometry?.type === "Point" ? item.geometry.coordinates : undefined;
  return <section className="border-l-4 border-clay bg-panel p-4" aria-live="polite">
    <h2 className="font-serif text-2xl">{item.name}</h2>
    <p>{item.category} · {item.kind}</p>
    {item.address && <p>{item.address}</p>}
    {point && <p>Latitud {point[1].toFixed(6)} · Longitud {point[0].toFixed(6)} (graus)</p>}
    {!item.geometry ? <p>Només directori: sense geometria validada.</p> :
      item.category !== "Barris" && <p>Intersecció amb barris: {item.districts.join(", ") || "sense coincidència"}</p>}
    <a className="underline text-pine" href={sources[item.source]}>Font municipal · {item.source}</a>
  </section>;
}

function Study() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [district, setDistrict] = useState("");
  const [visible, setVisible] = useState(layers);
  const [selected, select] = useState<Place>();
  const [limit, setLimit] = useState(30);
  const results = useMemo(() => search(query, category, district, visible), [query, category, district, visible]);
  const focus = selected && results.includes(selected) ? selected : undefined;
  return <>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr]" onChange={() => { select(undefined); setLimit(30); }}>
      <label className="sm:col-span-2 xl:col-span-1">Carrer, equipament o adreça
        <input className={control} type="search" placeholder="Ex.: plaça de Cuba, piscina…" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <label>Categoria<select className={control} value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Totes</option>{categories.map(c => <option key={c}>{c}</option>)}
      </select></label>
      <label>Barri<select className={control} value={district} onChange={e => setDistrict(e.target.value)}>
        <option value="">Tots</option>{districts.map(d => <option key={d}>{d}</option>)}
      </select></label>
      <fieldset className="col-span-full flex flex-wrap gap-x-4 gap-y-2">
        <legend className="sr-only">Capes del mapa i del directori</legend>
        {layers.map(layer => <label key={layer} className="cursor-pointer py-1">
          <input type="checkbox" checked={visible.includes(layer)}
            onChange={() => setVisible(v => v.includes(layer) ? v.filter(l => l !== layer) : [...v, layer])} /> {layer}
        </label>)}
      </fieldset>
    </div>
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <StreetMap data={results} focus={focus} onPick={select} />
        {focus && <Details item={focus} />}
      </div>
      <section>
        <p role="status" className="mb-2 font-semibold">{results.length} resultats · {results.filter(x => x.geometry).length} al mapa</p>
        {!results.length && <p>Revisa les capes actives o amplia la cerca.</p>}
        <div className="max-h-[50vh] overflow-y-auto">
          {results.slice(0, limit).map(item => <button key={item.id} onClick={() => select(item)}
            aria-pressed={item === focus} className="block w-full border-b border-line px-2 py-3 text-left hover:bg-panel aria-pressed:bg-pine aria-pressed:text-white">
            {item.name}<small className="block">{item.category}{!item.geometry && " · sense mapa"}</small>
          </button>)}
          {results.length > limit && <button className={action} onClick={() => setLimit(n => n + 30)}>Mostra’n més</button>}
        </div>
      </section>
    </div>
  </>;
}

function Exam() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const task = exam[step];
  const done = answers[step];
  const hits = answers.filter((id, i) => exam[i].target.id === id).length;
  return <>
    <h2 className="text-xl">{step + 1}/{exam.length} · {task.prompt}</h2>
    <StreetMap data={background} focus={task.target} />
    {task.description && <details key={task.target.id}>
      <summary className="cursor-pointer underline">Alternativa textual al mapa</summary>
      <p>{task.description}</p>
    </details>}
    <div className="grid gap-2 sm:grid-cols-2">
      {task.choices.map(choice => <button className={action} key={choice.id} aria-pressed={choice.id === done}
        disabled={!!done} onClick={() => setAnswers(old => [...old, choice.id])}>{choice.label}</button>)}
    </div>
    {done && <>
      <p role="status">{done === task.target.id ? "Correcte." : "Revisa la fitxa."} Encerts: {hits}/{answers.length}. Pràctica sense nota oficial.</p>
      <Details item={task.target} />
      <button className={action} onClick={() => {
        if (answers.length === exam.length) { setAnswers([]); setStep(0); } else setStep(n => n + 1);
      }}>{answers.length === exam.length ? "Repeteix l’examen" : "Següent"}</button>
    </>}
  </>;
}

const sites = jobs.map(j => place(j.target)).sort((a,b) => a.name.localeCompare(b.name, "ca"));
const jobMap = [...background, ...sites];
const schedule = [jobs[1], jobs[0], jobs[2]];
function Practice() {
  const [order, setOrder] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const current = schedule[order.length];
  const choose = useCallback((s: Place) => {
    if (!current || !sites.includes(s)) return;
    if (s.id !== current.target) { setFeedback("Revisa el risc immediat, el número de portal i les franges disponibles."); return; }
    setOrder(old => [...old, s.id]); setFeedback(current.reason);
  }, [current]);
  return <>
    <p>Són les 9 h. Ordena els avisos ficticis per risc i hora d’accés. Per a cada pas selecciona l’equipament corresponent al mapa o a la llista.</p>
    <ul className="ml-5 list-disc space-y-2">{jobs.map(j => <li key={j.target}>
      {j.description} {order.includes(j.target) && <strong>Pas {order.indexOf(j.target) + 1} · {place(j.target).name}</strong>}
    </li>)}</ul>
    <div className="flex flex-wrap gap-2">
      {sites.map(s => <button key={s.id} className={action} disabled={order.includes(s.id)} onClick={() => choose(s)}>{s.name}</button>)}
    </div>
    <p role="status">{feedback}</p>
    <StreetMap data={jobMap} onPick={choose} focus={order.length ? place(order[order.length - 1]) : undefined} />
    {order.length > 0 && <Details item={place(order[order.length - 1])} />}
    {!current && <><p>Jornada ordenada. Agrupa les dues fitxes del passeig per sector, sense confondre els portals. La proximitat al mapa no dona la distància de circulació.</p>
      <button className={action} onClick={() => { setOrder([]); setFeedback(""); }}>Torna a començar</button></>}
  </>;
}

export default function Atlas() {
  const [mode, setMode] = useState("Estudi");
  return <article className="max-w-6xl space-y-4">
    <h1 className="font-serif text-4xl text-pine-dark">Atles de Mataró</h1>
    <div className="flex flex-wrap gap-2">
      {["Estudi", "Examen", "Pràctica professional"].map(m =>
        <button key={m} aria-pressed={m === mode} className={action} onClick={() => setMode(m)}>{m}</button>)}
    </div>
    {mode === "Estudi" ? <Study /> : mode === "Examen" ? <Exam /> : <Practice />}
    <footer className="space-y-1 text-sm">
      <p>Nord a dalt. Les línies de places i parcs són traces, no perímetres. Els barris dels registres s’han calculat per intersecció. El directori no acredita titularitat, gestió ni manteniment.</p>
      <p>Ajuntament de Mataró. <a className="underline" href="https://apex.mataro.org/dadesobertes">Dades obertes</a> · carrers i equipaments, selecció del 16/12/2026,
        {" "}<a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Servei en Sistemes d’Informació i Telecomunicacions ·
        {" "}<a className="underline" href="https://mapes.mataro.cat/">barris</a> reprojectats (fitxer del 04/05/2023, actualització efectiva no indicada).</p>
    </footer>
  </article>;
}

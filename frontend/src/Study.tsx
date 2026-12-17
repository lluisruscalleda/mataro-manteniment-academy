import { useState } from "react";
import { Link } from "react-router-dom";
import updates from "../../datasets/updates.json";
import { version } from "../package.json";
import { blocksNote, cards, eligible, exercises, lessonBody, lessonById, lessons, published, questions, topics } from "./content/catalog";
import { formatGrade } from "./exam/score";
import { useProgress } from "./progress/store";
import { labs } from "./t14/electricity";

const percentage = (n: number, total: number) => total ? `${Math.round(100 * n / total)} %` : "—";
const date = (value: string) => new Date(value).toLocaleDateString("ca-ES");

function Meter({ label, n, total }: { label: string; n: number; total: number }) {
  return <div>
    <div className="flex flex-wrap justify-between gap-2">
      <span>{label}</span><strong>{n}/{total} · {percentage(n, total)}</strong>
    </div>
    <progress aria-label={label} value={n} max={total || 1} className="w-full h-2 accent-pine" />
  </div>;
}

export function Home({ workshops }: { workshops: number[] }) {
  const p = useProgress();
  const completed = new Set(p.completedLessons);
  const studied = published.filter(t => t.lessons.every(l => completed.has(l.id)));
  const full = published.filter(t => t.status === "Disponible");
  const answers = Object.values(p.answers);
  const mocks = p.history.filter(r => r.grade !== null);
  const last = lessonById(p.lastLesson);
  const next = last?.lesson ?? lessons.find(l => !completed.has(l.id)) ?? lessons[0];
  const laboratories = workshops.reduce((sum, n) => sum + (n === 14 ? Object.keys(labs).length : 1), 0);
  return <article className="study-page">
    <h1>Tècnic especialista de manteniment</h1>
    <div className="border-l-4 border-pine pl-4 text-sm">
      <strong>Acadèmia en desenvolupament</strong>
      <p>L'acadèmia està disponible en fase de desenvolupament. Pots estudiar els continguts publicats mentre s'incorporen progressivament nous temes, exercicis i laboratoris. El teu progrés es conservarà amb les actualitzacions.</p>
    </div>
    {next && <div className="bg-pine text-paper p-5">
      <p>{next.title}</p>
      <Link className="mt-3 inline-block bg-paper text-pine-dark px-4 py-2 font-semibold" to={`/llico/${next.id}`}>
        {last ? "Continuar estudiant" : "Començar a estudiar"}
      </Link>
    </div>}
    <div className="actions">
      <Link to="/temari">Explorar el temari</Link><Link to="/repas">Repàs espaiat</Link><Link to="/simulacres">Fer un simulacre</Link>
    </div>
    <section className="space-y-4">
      <h2>El meu progrés</h2>
      <Meter label="Lliçons estudiades de les publicades" n={lessons.filter(l => completed.has(l.id)).length} total={lessons.length} />
      <Meter label="Temes al dia dels publicats" n={studied.length} total={published.length} />
      <Meter label="Temes complets estudiats del temari oficial" n={studied.filter(t => full.includes(t)).length} total={topics.length} />
      <p className="text-sm">Estàs al dia d’un tema si has llegit totes les lliçons publicades. Els temes parcials o en revisió no compten com a complets. Les noves lliçons no esborren les marques anteriors.</p>
      <ul className="figures">
        <li>Preguntes contestades <b>{answers.length}</b></li>
        <li>Encerts (última resposta) <b>{percentage(answers.filter(a => a.correct).length, answers.length)}</b></li>
        <li>Exercicis resolts <b>{p.solved.length}</b></li>
        <li>Flashcards dominades <b>{Object.values(p.reviews).filter(r => r.streak >= 3).length}</b></li>
        <li>Temps d’estudi actiu <b>{Math.floor(p.seconds / 3600)} h {Math.floor(p.seconds / 60) % 60} min {p.seconds % 60} s</b></li>
        <li>Simulacres <b>{mocks.length}{mocks[0]?.grade != null && ` · últim: ${formatGrade(mocks[0].grade)}/10`}</b></li>
      </ul>
      <Link className="underline" to="/historial">Historial de resultats</Link>
    </section>
    <section className="space-y-4 border-t border-line pt-5">
      <h2>Desenvolupament de l’acadèmia</h2>
      <Meter label="Temes publicats del temari oficial" n={published.length} total={topics.length} />
      <ul className="figures">
        <li>Temes disponibles complets <b>{full.length}</b></li>
        <li>Publicats parcialment o en revisió <b>{published.length - full.length}</b></li>
        <li>Temes pendents de publicar <b>{topics.length - published.length}</b></li>
        <li>Lliçons <b>{lessons.length}</b></li>
        <li>Preguntes <b>{questions.length}</b></li>
        <li>Aptes per als simulacres <b>{eligible.length}</b></li>
        <li>Exercicis amb solució <b>{exercises.length}</b></li>
        <li>Flashcards <b>{cards.length}</b></li>
        <li>Laboratoris i tallers <b>{laboratories}</b></li>
      </ul>
      <div className="actions">{workshops.map(n => <Link key={n} to={`/taller/${n}`}>Taller {n}</Link>)}</div>
      <p className="text-sm">{blocksNote}</p>
      <Link to="/novetats" className="underline">Novetats i actualitzacions · v{version}</Link>
    </section>
    <p className="text-sm">Progrés local en aquest navegador i dispositiu, sense sincronització. <Link className="underline" to="/copies">Exportar o restaurar una còpia</Link>.</p>
  </article>;
}

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}
const index = topics.map(topic => ({
  topic, text: normalize(`${topic.number}. ${topic.officialText}`),
  items: topic.lessons.map(l => ({ l, text: normalize(`${l.title} ${lessonBody(l.file)}`) })),
}));

export function Directory() {
  const { favorites, notes, completedLessons } = useProgress();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const term = normalize(search.trim());
  const matches = index.map(({ topic, text, items }) => {
    const all = text.includes(term);
    const hits = items.filter(({ l, text }) =>
      (all || text.includes(term) || normalize(notes[l.id] ?? "").includes(term)) &&
      (!filter || (filter === "favorites" ? favorites.includes(l.id) :
        filter === "review" ? l.id.includes("fitxa") : notes[l.id]?.trim())));
    if (!hits.length && (!all || filter)) return null;
    return <li key={topic.number} className="py-4">
      <span className="text-pine text-sm">{topic.status}</span>
      <Link className="block font-semibold" to={`/temari/${topic.number}`}>{topic.number}. {topic.officialText}</Link>
      {(term || filter) && hits.map(({ l }) => <Link className="block pl-4 py-1 underline" key={l.id} to={`/llico/${l.id}`}>
        {completedLessons.includes(l.id) && "✓ "}{l.title}
      </Link>)}
    </li>;
  }).filter(Boolean);
  return <article className="study-page">
    <h1>Temari i cerca</h1>
    <label>Cerca per tema, lliçó, text o nota
      <input type="search" className="control" value={search} onChange={e => setSearch(e.target.value)} />
    </label>
    <label>Mostra
      <select className="control" value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">Tot el temari</option><option value="review">Fitxes de repàs</option>
        <option value="favorites">Favorits</option><option value="notes">Notes personals</option>
      </select>
    </label>
    {matches.length ? <ul className="divide-y divide-line">{matches}</ul> : <p>No s’ha trobat cap coincidència. Prova de canviar el filtre.</p>}
  </article>;
}

export function History() {
  const { history } = useProgress();
  return <article className="study-page">
    <h1>Historial de resultats</h1>
    {!history.length && <p>Quan corregeixis un test o un simulacre, aquí en trobaràs el resultat.</p>}
    {history.map(r => <section key={r.at} className="border-t border-line pt-3">
      <strong>{r.title}</strong> · {new Date(r.at).toLocaleString("ca-ES")}
      <p>{r.correct} encerts, {r.wrong} errors, {r.total - r.correct - r.wrong} en blanc.
        {r.grade !== null && <b> Nota: {formatGrade(r.grade)}/10</b>}</p>
      <p>Temes: {r.topics.join(", ")}</p>
    </section>)}
  </article>;
}

export function News() {
  return <article className="study-page">
    <h1>Novetats i actualitzacions</h1>
    <p>Versió {version}. Última actualització: {date(updates[0].date)}.</p>
    {updates.map(item => <section key={item.version} className="space-y-2">
      <h2>{item.title}</h2>
      <p>v{item.version} · {date(item.date)}</p>
      <p>Temes incorporats: {item.topics.join(", ") || "cap"}. Nous recursos: {item.lessons} lliçons, {item.questions} preguntes i {item.exercises} exercicis.</p>
      <p>Laboratoris i pràctiques: {item.labs}</p><p>Correccions: {item.fixes}</p>
      <p>En desenvolupament: {item.development}</p>
    </section>)}
  </article>;
}

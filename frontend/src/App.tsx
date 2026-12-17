import { lazy, Suspense, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import {
  blocks,
  verification,
  lessonBody,
  lessonById,
  lessonCards,
  lessonQuestions,
  topicByNumber,
  topics,
} from "./content/catalog";
import { DailyReview, Flashcards } from "./content/Flashcards";
import { MarkdownLesson } from "./content/MarkdownLesson";
import { TestRunner } from "./content/TestRunner";
import { formatGrade, scoreTheoretical } from "./exam/score";
import { loadProgress, mark, markLesson, useProgress, useStorageWarning, visit, writeText } from "./progress/store";
import { useStudyTime } from "./progress/useStudyTime";
import { Backup } from "./progress/Backup";
import { Simulations } from "./exam/Simulations";
import { Directory, History, Home, News } from "./Study";

const Atlas = lazy(() => import("./atlas/Atlas"));
const workshops = Object.entries(import.meta.glob<{ default: ComponentType }>("./t*/Workshop.tsx"))
  .map(([file, load]) => ({ number: Number(file.split("/")[1].slice(1)), Workshop: lazy(load) }))
  .filter(w => topicByNumber(w.number)?.lessons.length);

function PracticeLink({ number }: { number: number }) {
  if (!topicByNumber(number)?.lessons.length) return null;
  if (number !== 13 && !workshops.some(w => w.number === number)) return null;
  return <Link className="mt-4 inline-block bg-pine px-4 py-2 text-paper"
    to={number === 13 ? "/atles" : `/taller/${number}`}>
    {number === 13 ? "Obre l’atles de Mataró" : `Taller virtual del tema ${number}`}
  </Link>;
}

function Shell({ children }: { children: ReactNode }) {
  const warning = useStorageWarning();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen md:grid md:grid-cols-[18rem_1fr]">
        <a href="#contingut" className="sr-only">
        Ves al contingut
      </a>
      <aside className="bg-pine-dark text-paper md:sticky md:top-0 md:h-screen md:overflow-auto">
        <div className="border-b border-white/10 px-4 py-5">
          <p className="text-xs uppercase tracking-[0.16em] text-paper/70">Ajuntament de Mataró</p>
          <Link to="/" className="mt-1 block font-serif text-2xl leading-tight">
            Manteniment C1
          </Link>
          <p className="mt-1 text-sm text-paper/75">Annex C1-04 · plaça 48</p>
        </div>
        <nav className="px-3 py-4" aria-label="Navegació">
          <div className="nav-tools">
            <NavLink to="/">El meu progrés</NavLink>
            <NavLink to="/temari">Temari i cerca</NavLink>
            <NavLink to="/repas">Flashcards</NavLink>
            <NavLink to="/simulacres">Simulacres</NavLink>
            <NavLink to="/historial">Historial</NavLink>
            {topicByNumber(13)?.lessons.length ? <NavLink to="/atles">Atles de Mataró</NavLink> : null}
            <NavLink to="/copies">Còpies de seguretat</NavLink>
            <NavLink to="/novetats">Novetats</NavLink>
          </div>
          <NavLink to="/puntuacio" className="mb-3 block px-2 py-1 text-sm text-paper/80">
            Com es puntua la teòrica
          </NavLink>
          <div className="hidden md:block">{blocks.map(([number, title]) => (
            <details key={number} className="mb-2">
              <summary className="cursor-pointer px-2 py-1 text-sm text-paper/80">{title}</summary>
              <ul className="mt-1 space-y-1">
                {topics
                  .filter((topic) => topic.pedagogicalBlock === number)
                  .map((topic) => (
                    <li key={topic.number}>
                      <NavLink
                        to={`/temari/${topic.number}`}
                        className={({ isActive }) =>
                          `block px-2 py-1 text-sm ${isActive ? "bg-white/10" : "text-paper/90"}`
                        }
                      >
                        {topic.number}. {topic.officialText.split(/[.:]/)[0]} · {topic.status}
                      </NavLink>
                    </li>
                  ))}
              </ul>
            </details>
          ))}</div>
        </nav>
      </aside>
      <main id="contingut" className="min-w-0 px-5 py-8 md:px-10">
        {warning && <p className="mb-4 text-clay" role="alert">{warning} <Link to="/copies" className="underline">Exportar</Link></p>}
        {children}
      </main>
    </div>
  );
}

function TopicPage() {
  const params = useParams();
  const topic = topicByNumber(Number(params.topicNumber));
  const { completedLessons } = useProgress();
  if (!topic) return <p>Aquest tema no és al temari oficial.</p>;
  const summary = topic.lessons.find(l => l.id.includes("fitxa"));
  return (
    <article className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.14em] text-clay">
        Tema {topic.number} · {topic.scope === "general" ? "temari general" : "temari específic"}
      </p>
      <h1 className="mt-2 font-serif text-3xl text-pine-dark">{topic.officialText}</h1>
      <p className="mt-4"><strong>Publicació: {topic.status}</strong></p>
      <p>Verificació normativa: {verification[topic.number] ?? (topic.lessons.length ? "Consulta les fonts i els límits de cada lliçó." : "Pendent.")}</p>
      <p className="mt-4 text-sm">{topic.studyDocumentNote}</p>
      {topic.lessons.length > 0 && <div className="actions mt-4">
        {summary && <Link to={`/llico/${summary.id}`}>Fitxa de repàs</Link>}
        <Link to={`/test/${topic.number}`}>{summary ? "Test acumulatiu del tema" : "Test del contingut publicat"}</Link>
      </div>}
      <PracticeLink number={topic.number} />
      {topic.lessons.length === 0 ? (
        <p className="mt-8 border border-line bg-panel p-4">
          L’enunciat oficial ja està registrat; encara no hi ha lliçons publicades. <Link to="/temari" className="underline">Tornar al temari</Link>
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {topic.lessons.map((lesson) => (
            <li key={lesson.id}>
              <Link to={`/llico/${lesson.id}`} className="block border border-line bg-panel p-4">
                <span className="font-semibold">{completedLessons.includes(lesson.id) && "✓ "}{lesson.title}</span>
                <span className="mt-1 block text-sm">{lesson.officialOrExpansion}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function TopicTest() {
  const { topicNumber } = useParams();
  const lessons = topicByNumber(Number(topicNumber))?.lessons;
  if (!lessons?.length) return <Link to="/temari">Test pendent. Tornar al temari</Link>;
  const summary = lessons.find(l => l.id.includes("fitxa"));
  const bank = summary ? lessonQuestions(summary.questions) : lessons.flatMap(l => lessonQuestions(l.questions));
  return <article className="max-w-3xl">
    <Link to={`/temari/${topicNumber}`}>Tornar al tema {topicNumber}</Link>
    <TestRunner key={topicNumber} questions={bank} title={`${summary ? "Test acumulatiu" : "Test parcial"} del tema ${topicNumber}`} />
  </article>;
}

function LessonTools({ id }: { id: string }) {
  const { completedLessons, favorites, notes } = useProgress();
  const done = completedLessons.includes(id);
  const favorite = favorites.includes(id);
  useEffect(() => visit(id), [id]);
  return <>
    <div className="actions my-4">
      <button aria-pressed={done} onClick={() => markLesson(id, !done)}>{done ? "Marcada com a llegida" : "Marcar com a llegida"}</button>
      <button aria-pressed={favorite} onClick={() => mark("favorites", id, !favorite)}>{favorite ? "Treure dels favorits" : "Afegir als favorits"}</button>
      <button onClick={() => Array.from(document.querySelectorAll(".lesson-prose h2")).find(h => h.textContent?.startsWith("G."))?.scrollIntoView()}>Exercici</button>
      <button onClick={() => document.getElementById("test-heading")?.scrollIntoView()}>Test</button>
      <button onClick={() => document.getElementById("cards-heading")?.scrollIntoView()}>Flashcards</button>
    </div>
    <details><summary>Notes personals</summary>
      <textarea className="control" aria-label="Notes personals" rows={4} value={notes[id] ?? ""} onChange={e => writeText("notes", id, e.target.value)} />
    </details>
  </>;
}

function LessonPage() {
  const params = useParams();
  const found = lessonById(params.lessonId ?? "");
  if (!found) return <Link to="/temari">Lliçó no disponible. Tornar al temari</Link>;
  const source = lessonBody(found.lesson.file);
  if (!source) return <p>No s'ha trobat el fitxer de la lliçó.</p>;
  return (
    <article key={found.lesson.id} className="max-w-3xl">
      <p className="text-sm">
        <Link to={`/temari/${found.topic.number}`} className="text-pine">
          Tema {found.topic.number}
        </Link>
      </p>
      <h1 className="mt-2 font-serif text-4xl text-pine-dark">{found.lesson.title}</h1>
      <div><PracticeLink number={found.topic.number} /></div>
      <LessonTools id={found.lesson.id} />
      <MarkdownLesson source={source} id={found.lesson.id} />
      <TestRunner title={`Test: ${found.lesson.title}`} questions={lessonQuestions(found.lesson.questions)} />
      <Flashcards key={found.lesson.flashcards} cards={lessonCards(found.lesson.flashcards)} />
      <Link className="inline-block mt-6 underline" to={`/temari/${found.topic.number}`}>Tornar al tema {found.topic.number}</Link>
    </article>
  );
}

function ScorePage() {
  const [correct, setCorrect] = useState(12);
  const [wrong, setWrong] = useState(4);
  const blank = 20 - correct - wrong;
  const overflow = correct + wrong > 20;
  const grade = useMemo(() => {
    if (overflow || correct < 0 || wrong < 0) return null;
    return scoreTheoretical(correct, wrong);
  }, [correct, wrong, overflow]);

  return (
    <article className="max-w-3xl">
      <h1 className="font-serif text-4xl text-pine-dark">Prova teòrica</h1>
      <p className="mt-4">
        Les bases específiques del C1 fixen 20 preguntes i 2 de reserva, un màxim de 10 punts i un mínim de 5. Cada error descompta una quarta part del valor d'un encert. En blanc, o amb més d'una resposta, no es té en compte.
      </p>
      <p className="mt-3">
        La fórmula escrita és Q = (A − E/4) × P / N, i N hi consta com a «nombre de preguntes totals». El text no diu si les dues de reserva entren a N. Aquesta pantalla calcula amb N = 20, que és el criteri de preparació: les de reserva no puntuen alhora que les vint. No és una cita literal i les bases generals consultades tampoc no regulen la substitució.
      </p>
      <p className="mt-3">
        No hi ha una durada oficial en els textos llegits. Amb P = 10 i N = 20, cada encert val 0,5 punts i cada error en resta 0,125. La fórmula pot donar una nota negativa; les bases no diuen que s'arrodoneixi a zero.
      </p>
      <form className="mt-6 grid max-w-sm gap-3" onSubmit={(event) => event.preventDefault()}>
        <label>
          Encerts
          <input
            className="mt-1 block w-full border border-line bg-panel px-3 py-2"
            type="number"
            min={0}
            max={20}
            value={correct}
            onChange={(event) => setCorrect(Number(event.target.value))}
          />
        </label>
        <label>
          Errors
          <input
            className="mt-1 block w-full border border-line bg-panel px-3 py-2"
            type="number"
            min={0}
            max={20}
            value={wrong}
            onChange={(event) => setWrong(Number(event.target.value))}
          />
        </label>
      </form>
      {overflow || blank < 0 ? (
        <p className="mt-4 text-clay">Encerts i errors no poden sumar més de 20.</p>
      ) : (
        <p className="mt-4 text-lg">
          En blanc: {blank}. Nota: {grade === null ? "—" : formatGrade(grade)}.{" "}
          {grade !== null && grade >= 5 ? "Amb aquest resultat se supera el 5." : "Amb aquest resultat no se supera el 5."}
        </p>
      )}
    </article>
  );
}

export function App() {
  const [ready, setReady] = useState(false);
  const { pathname } = useLocation();
  useStudyTime(ready && /^\/(llico\/|test\/|atles|taller\/|simulacres|repas)/.test(pathname));
  useEffect(() => {
    let active = true;
    void loadProgress().then(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  return (
    <Shell>
      {!ready ? (
        <p>S'està recuperant el progrés d'aquest navegador.</p>
      ) : (
        <Suspense fallback={<p role="status">S’està obrint el recurs…</p>}>
        <Routes>
          <Route path="/" element={<Home workshops={workshops.map(w => w.number)} />} />
          <Route path="/temari" element={<Directory />} />
          <Route path="/test/:topicNumber" element={<TopicTest />} />
          <Route path="/simulacres" element={<Simulations />} />
          <Route path="/repas" element={<DailyReview />} />
          <Route path="/historial" element={<History />} />
          <Route path="/copies" element={<Backup />} />
          <Route path="/novetats" element={<News />} />
          {topicByNumber(13)?.lessons.length ? <Route path="/atles" element={<Atlas />} /> : null}
          {workshops.map(({ number, Workshop }) => <Route key={number} path={`/taller/${number}`} element={
            <><Link className="mb-4 inline-block text-pine underline" to={`/temari/${number}`}>Torna al tema {number}</Link><Workshop /></>
          } />)}
          <Route path="/temari/:topicNumber" element={<TopicPage />} />
          <Route path="/llico/:lessonId" element={<LessonPage />} />
          <Route path="/puntuacio" element={<ScorePage />} />
          <Route path="*" element={<Link to="/temari">Recurs no disponible. Tornar al temari</Link>} />
        </Routes>
        </Suspense>
      )}
    </Shell>
  );
}

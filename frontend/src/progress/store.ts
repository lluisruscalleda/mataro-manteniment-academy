import { useSyncExternalStore } from "react";
import { initial, migrate, nextReview, type ProgressState, type Result } from "./schema";

let state = initial();
let revision = 0;
let writer = "";
let warning = "";
let pending = Promise.resolve();
const listeners = new Set<() => void>();
const journalKey = "mataro-manteniment-academy:pending";
const tab = crypto.randomUUID();

// IndexedDB pot avortar una transacció si es tanca la pàgina entre el get i el put.
// El diari només cobreix aquest interval i no substitueix una revisió d’una altra pestanya.
function journal() {
  try { return window.localStorage.getItem(journalKey); }
  catch { return null; }
}

function clearJournal(entry: string | null) {
  if (!entry || journal() !== entry) return;
  try { window.localStorage.removeItem(journalKey); }
  catch { /* IndexedDB ja té la versió confirmada. */ }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): ProgressState {
  return state;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useStorageWarning() {
  return useSyncExternalStore(subscribe, () => warning);
}

function save(change: Partial<ProgressState>): void {
  state = { ...state, ...change };
  const snapshot = state;
  let entry: string | null = null;
  if (!warning) {
    try {
      entry = JSON.stringify({ tab, revision, snapshot });
      window.localStorage.setItem(journalKey, entry);
    } catch { entry = null; }
  }
  emit();
  pending = pending.then(async () => {
    if (warning) return;
    await write(snapshot);
    clearJournal(entry);
  }).catch(fail);
}

export function mark(field: "completedLessons" | "solved" | "favorites", id: string, enabled: boolean) {
  const set = new Set(state[field]);
  if (enabled) set.add(id);
  else set.delete(id);
  save({ [field]: [...set] });
}

export const markLesson = (id: string, done: boolean) => mark("completedLessons", id, done);
export function writeText(field: "work" | "notes", id: string, text: string) {
  save({ [field]: { ...state[field], [id]: text } });
}
export function visit(id: string) {
  if (state.lastLesson !== id) save({ lastLesson: id });
}
export function study(seconds: number) {
  if (seconds > 0) save({ seconds: state.seconds + seconds });
}
export function reviewCard(id: string, known: boolean) {
  save({ reviews: { ...state.reviews, [id]: nextReview(state.reviews[id], known, Date.now()) } });
}

export function recordAnswers(
  entries: { id: string; choice: string; correct: boolean }[],
  result?: Omit<Result, "at">,
): void {
  const answers = { ...state.answers };
  const at = new Date().toISOString();
  for (const entry of entries) {
    const last = answers[entry.id];
    const streak = entry.correct ? (last?.streak ?? (last?.correct ? 1 : 0)) + 1 : 0;
    answers[entry.id] = { choice: entry.choice, correct: entry.correct, at, streak };
  }
  save({ answers, history: result ? [{ ...result, at }, ...state.history] : state.history });
}

function fail(error: unknown) {
  warning = `No s’ha pogut llegir o desar el progrés. Els canvis són només en memòria. Exporta’ls abans de sortir. ${error instanceof Error ? error.message : ""}`;
  emit();
}

const DB_NAME = "mataro-manteniment-academy";
const STORE = "kv";
const KEY = "progress";

let connection: Promise<IDBDatabase> | undefined;
function openDb(): Promise<IDBDatabase> {
  return connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE);
    };
    request.onsuccess = () => {
      request.result.onversionchange = () => {
        request.result.close();
        fail(Error("Cal recarregar l’aplicació."));
      };
      resolve(request.result);
    };
    request.onerror = () => reject(request.error);
  });
}

async function write(snapshot: ProgressState, backup?: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const check = store.get("revision");
    check.onsuccess = () => {
      if ((check.result ?? 0) !== revision) {
        tx.abort();
        return;
      }
      if (backup === "backup") store.put(snapshot, backup);
      else {
        if (backup === "previous") {
          const old = store.get(KEY);
          old.onsuccess = () => store.put(old.result ?? initial(), "previous");
        }
        store.put(snapshot, KEY);
        store.put(tab, "writer");
        store.put(revision + 1, "revision");
      }
    };
    tx.oncomplete = () => {
      if (backup !== "backup") revision++;
      resolve();
    };
    tx.onabort = () => reject(tx.error ?? Error("Una altra pestanya ha modificat les dades."));
  });
}

async function read(key: string): Promise<ProgressState> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const store = tx.objectStore(STORE);
    const request = store.get(key);
    const sequence = store.get("revision");
    const author = store.get("writer");
    tx.onabort = () => reject(tx.error);
    tx.oncomplete = () => {
      try {
        if (key === KEY) {
          revision = sequence.result ?? 0;
          writer = author.result ?? "";
        }
        if (request.result === undefined && key !== KEY) throw Error("Encara no hi ha aquesta còpia local.");
        resolve(request.result === undefined ? initial() : migrate(request.result));
      } catch (error) { reject(error); }
    };
  });
}

async function load(): Promise<void> {
  await pending;
  try {
    state = await read(KEY);
    const entry = journal();
    if (entry) {
      const recovery = JSON.parse(entry);
      if (revision === recovery.revision || (writer && writer === recovery.tab)) {
        state = migrate(recovery.snapshot);
        await write(state);
      }
      clearJournal(entry);
    }
    warning = "";
    emit();
  } catch (error) { fail(error); }
}

let loading: Promise<void> | undefined;
export function loadProgress(): Promise<void> {
  return loading ??= load().finally(() => { loading = undefined; });
}

export const readBackup = (key: "backup" | "previous") => read(key);

export function backupProgress() {
  const snapshot = state;
  const task = pending.then(() => {
    if (warning) throw Error(warning);
    return write(snapshot, "backup");
  });
  pending = task.catch(() => {});
  return task;
}

export function replaceProgress(input: unknown): Promise<void> {
  const next = migrate(input);
  const task = pending.then(async () => {
    if (warning) throw Error(warning);
    await write(next, "previous");
    state = next;
    emit();
  });
  pending = task.catch(() => {});
  return task;
}

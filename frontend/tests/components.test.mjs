import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { JSDOM } from "jsdom";
import "fake-indexeddb/auto";
import React from "react";
import { readPublication, selectPublished } from "../../scripts/publication.mjs";

const dom = new JSDOM("<!doctype html><html lang='ca'><body></body></html>", { pretendToBeVisual: true });
const { window } = dom;
for (const key of ["window", "document", "HTMLElement", "Element", "SVGElement", "Node", "getComputedStyle", "requestAnimationFrame"]) {
  globalThis[key] = window[key];
}
window.SVGSVGElement.prototype.createSVGRect = () => ({});
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
for (const [key, value] of [["clientWidth", 320], ["clientHeight", 380]]) {
  Object.defineProperty(window.HTMLElement.prototype, key, { get: () => value });
}
const { render, fireEvent, cleanup, waitFor } = await import("@testing-library/react");
const root = fileURLToPath(new URL("../", import.meta.url));
const tmp = await mkdtemp(root + "node_modules/.mataro-test-");
async function components() {
  const outfile = tmp + "/components.mjs";
  try {
    await build({
      stdin: { resolveDir: root + "src", contents: `
        export {default as Atlas} from "./atlas/Atlas";
        export {default as Ohm} from "./t14/Workshop";
        export {default as Light} from "./t16/Workshop";
        export {default as Electrical} from "./t17/Workshop";
        export {default as Network} from "./t18/Workshop";
        export * from "./progress/store";
        export * from "./progress/schema";
        export * from "./exam/session";
        export * from "./content/catalog";
        export { TestRunner } from "./content/TestRunner";
        export { Flashcards } from "./content/Flashcards";
        export * from "./atlas/model";` },
      outfile, bundle: true, packages: "external", jsx: "automatic", platform: "node", format: "esm",
      plugins: [{ name: "assets", setup(builder) {
        builder.onResolve({ filter: /^virtual:publicacio$/ }, args => ({ path: args.path, namespace: "catalog" }));
        builder.onLoad({ filter: /.*/, namespace: "catalog" }, () => ({ contents: JSON.stringify(readPublication()), loader: "json" }));
        builder.onResolve({ filter: /\.css$/ }, args => ({ path: args.path, namespace: "style" }));
        builder.onLoad({ filter: /.*/, namespace: "style" }, () => ({ contents: "" }));
        builder.onLoad({ filter: /atles\.json$/ }, async args => ({ contents: await readFile(args.path), loader: "text" }));
      }}],
    });
    return await import(pathToFileURL(outfile));
  } finally {
    await rm(tmp, { recursive: true });
  }
}
const app = await components();
afterEach(cleanup);
const show = Component => render(React.createElement(Component));
const change = (element, value) => fireEvent.change(element, { target: { value } });
const click = element => fireEvent.click(element);
function labels(container) {
  for (const control of container.querySelectorAll("input,select")) {
    assert.ok(control.labels?.length || control.getAttribute("aria-label"), control.outerHTML);
  }
}

test("Capes, filtres, cerca amb diacrítics, geometries i registres sense coordenades", () => {
  const view = show(app.Atlas);
  labels(view.container);
  const search = view.getByRole("searchbox");
  change(search, "POMPEU fabra");
  change(view.getByLabelText("Barri"), "Peramàs");
  change(view.getByLabelText("Categoria"), "Cultura i Oci");
  click(view.getByRole("button", { name: /Biblioteca Pública Pompeu Fabra/ }));
  assert.match(view.container.textContent, /Latitud 41.*Longitud 2/);
  assert.ok(view.container.querySelector(".leaflet-overlay-pane path"));
  click(view.getByLabelText("Equipaments"));
  assert.match(view.getByRole("status").textContent, /0 resultats/);
  change(view.getByLabelText("Barri"), "");
  change(view.getByLabelText("Categoria"), "");
  change(search, "placa de granollers");
  click(view.getByRole("button", { name: /Plaça de Granollers/ }));
  assert.match(view.container.textContent, /Només directori/);
  assert.equal(view.container.querySelectorAll(".leaflet-overlay-pane path").length, 0);
  change(search, "cami del mig");
  assert.ok(view.getByRole("button", { name: /^Camí del Mig/ }));
});

test("Mapa mut: vuit respostes, correcció, reinici i priorització de tres OT", () => {
  const view = show(app.Atlas);
  const button = name => view.getByRole("button", { name });
  click(button("Examen"));
  for (const task of app.exam) {
    assert.equal(new Set(task.choices.map(c => c.label)).size, 4);
    assert.ok(task.target.geometry);
    click(button(task.choices.find(c => c.id === task.target.id).label));
    assert.match(view.getByRole("status").textContent, /Correcte/);
    click(button(task === app.exam.at(-1) ? "Repeteix l’examen" : "Següent"));
  }
  click(button("Pràctica professional"));
  click(button(/Pompeu Fabra/));
  assert.match(view.getByRole("status").textContent, /Revisa/);
  for (const name of [/Josep Mora/, /Pompeu Fabra/, /Centenari/]) click(button(name));
  assert.match(view.container.textContent, /Jornada ordenada/);
});

test("Deu laboratoris amb esquema, valors reactius i errors recuperables", () => {
  const view = show(app.Ohm);
  const select = view.getByLabelText("Laboratori");
  assert.equal(select.options.length, 10);
  for (const option of select.options) {
    change(select, option.value);
    labels(view.container);
    assert.ok(view.getByRole("img"));
    const before = view.getByRole("status").textContent;
    const input = view.getAllByRole("textbox")[0];
    change(input, "");
    assert.ok(view.getByRole("alert"));
    click(view.getByText("Restableix els valors"));
    assert.equal(view.getByRole("status").textContent, before);
  }
  change(select, "ohm");
  change(view.getByLabelText("Tensió (V)"), "48");
  assert.match(view.getByRole("status").textContent, /4 A/);
});

test("Luminotècnia: superfície, flux, consum i estalvi", () => {
  const view = show(app.Light);
  labels(view.container);
  assert.match(view.container.textContent, /240 lx/);
  const area = view.getByLabelText(/Superfície/);
  change(area, "0");
  assert.equal(area.getAttribute("aria-invalid"), "true");
  change(area, "24");
  assert.match(view.container.textContent, /480 lx/);
  const previous = view.getAllByRole("status").at(-1).textContent;
  change(view.getAllByRole("textbox").at(-1), "1000");
  assert.notEqual(view.getAllByRole("status").at(-1).textContent, previous);
});

test("Avaries: canviar de cas esborra les decisions de l’anterior", () => {
  const view = show(app.Electrical);
  labels(view.container);
  const select = view.getByRole("combobox");
  for (const option of select.options) {
    change(select, option.value);
    assert.match(view.getByRole("status").textContent, /^0 de/);
    for (const field of view.container.querySelectorAll("fieldset")) click(field.querySelector("input"));
    click(view.getByText("Revisar la derivació"));
    assert.match(view.container.textContent, /valoració professional/);
  }
});

test("Connectivitat: cal consultar els quatre punts i es pot reiniciar", () => {
  const view = show(app.Network);
  const sites = view.getByText("Tria l’equipament").closest("fieldset").querySelectorAll("button");
  assert.ok(sites.length > 1);
  for (const site of sites) {
    click(site);
    const decision = view.getByText(/Quin diagnòstic/).closest("fieldset");
    assert.equal(decision.disabled, true);
    const points = view.container.querySelectorAll("ol button");
    assert.equal(points.length, 4);
    points.forEach(click);
    assert.equal(decision.disabled, false);
    click(decision.querySelector("button"));
    assert.match(view.container.textContent, /Diagnòstic justificat|Revisa els indicis/);
    click(view.getByText("Reinicia el cas"));
    assert.equal(decision.disabled, true);
  }
});

test("IndexedDB: les marques i respostes antigues i noves sobreviuen a una recàrrega", async () => {
  const state = () => React.createElement("output", null, JSON.stringify(app.useProgress()));
  const view = show(state);
  await app.replaceProgress({ completedLessons: ["t03"], answers: {
    "t03-ac-q04": { choice: "B", correct: true, at: "2026-12-16" },
  } });
  app.markLesson("t13-l01-territori", true);
  app.recordAnswers([{ id: "t13-l01-territori-q01", choice: "A", correct: false }]);
  await waitFor(async () => {
    const db = await new Promise(resolve => {
      const req = indexedDB.open("mataro-manteniment-academy");
      req.onsuccess = () => resolve(req.result);
    });
    const saved = await new Promise(resolve => {
      const req = db.transaction("kv").objectStore("kv").get("progress");
      req.onsuccess = () => resolve(req.result);
    });
    db.close();
    assert.equal(Object.keys(saved.answers).length, 2);
  });
  await app.loadProgress();
  await waitFor(() => assert.deepEqual(JSON.parse(view.container.textContent).completedLessons, ["t03", "t13-l01-territori"]));
});

test("Publicació explícita: esborranys ignorats, revisió accessible i catàleg íntegre", () => {
  const lesson = { id: "t99", status: "redactada" };
  const draft = { id: "incompleta", status: "esborrany" };
  for (const status of ["pendent", "desenvolupament"]) {
    assert.deepEqual(selectPublished({ status, lessons: [lesson, draft] }).lessons, []);
  }
  for (const status of ["parcial", "revisio"]) {
    assert.deepEqual(selectPublished({ status, lessons: [lesson, draft] }).lessons, [lesson]);
  }
  assert.throws(() => selectPublished({ status: "completat", lessons: [draft] }));
  assert.equal(app.topics.length, 40);
  for (const topic of app.topics) {
    if (topic.number <= 18) assert.ok(topic.lessons.length);
    for (const l of topic.lessons) {
      assert.ok(app.lessonById(l.id));
      assert.ok(app.lessonBody(l.file).includes(":::solution"));
      assert.ok(app.lessonQuestions(l.questions).length >= 10);
      assert.ok(app.lessonCards(l.flashcards).length >= 5);
    }
  }
  assert.equal(app.exercises.length, app.lessons.length);
});

test("Simulacres: selecció, incidències per ID, reserves, blancs i repàs", () => {
  const general = app.published.filter(t => t.scope === "general").map(t => t.number);
  const available = app.pool(app.eligible, "general", general, {});
  assert.ok(available.every(q => general.includes(q.topic)));
  assert.ok(available.some(q => q.topic === 3));
  assert.ok(!available.some(q => q.id === "t03-l03-q05" || q.verificationStatus === "partial"));
  assert.ok(app.exclusion({ id: "nova", answerValid: false }));
  const test = app.draw(app.pool(available, "custom", [2, 3], {}), 22);
  assert.deepEqual(app.coverage(test), [2, 3]);
  assert.equal(new Set(test.map(q => q.id)).size, 22);
  const choices = Object.fromEntries(test.map(q => [q.id, q.correctOption]));
  assert.equal(app.evaluate(test, choices, true).result.grade, 10);
  delete choices[test[0].id];
  choices[test[1].id] = "incorrecta";
  const { entries, result } = app.evaluate(test, choices, true);
  assert.equal(entries.length, 19);
  assert.equal(result.grade, 8.875);
  const answers = { [test[0].id]: { correct: false }, [test[1].id]: { correct: true, streak: 2 } };
  assert.deepEqual(app.pool(test, "failed", [], answers), [test[0]]);
  assert.equal(app.pool(test, "learning", [], answers).length, 21);
});

test("Repàs espaiat i correcció d’un test des del formulari", async () => {
  await app.replaceProgress(app.initial());
  const card = app.cards[0];
  assert.deepEqual(app.nextReview(undefined, false, 0), { due: 600000, streak: 0 });
  assert.deepEqual(app.nextReview({ streak: 2 }, true, 0), { due: 604800000, streak: 3 });
  const view = render(React.createElement(app.Flashcards, { cards: [card] }));
  click(view.getByText("Mostra la resposta"));
  click(view.getByText("Ho recordo"));
  assert.match(view.container.textContent, /Encerts seguits: 1/);
  const q = app.questions[0];
  view.rerender(React.createElement(app.TestRunner, { questions: [q], title: "Prova" }));
  click(view.container.querySelector(`input[value="${q.correctOption}"]`));
  click(view.getByText("Corregir"));
  assert.match(view.getByRole("status").textContent, /1 encerts, 0 errors/);
  await app.backupProgress();
  const saved = await app.readBackup("backup");
  assert.equal(saved.reviews[card.id].streak, 1);
  assert.equal(saved.history[0].correct, 1);
});

test("Migració, exportació JSON, dades fora del catàleg, restauració atòmica i còpia prèvia", async () => {
  const old = { completedLessons: ["fora-del-cataleg"], answers: {} };
  const migrated = app.migrate(old);
  assert.equal(migrated.version, 2);
  assert.deepEqual(migrated.completedLessons, old.completedLessons);
  assert.throws(() => app.migrate({ ...migrated, version: 99 }));
  assert.throws(() => app.migrate({ ...migrated, reviews: { bad: {} } }));
  assert.throws(() => app.migrate({ ...old, answers: { bad: "A" } }));
  const snapshot = await app.readBackup("backup");
  const exported = JSON.stringify(snapshot);
  await app.replaceProgress(old);
  assert.deepEqual(await app.readBackup("previous"), snapshot);
  app.writeText("notes", "fora-del-cataleg", "Apunt");
  app.mark("favorites", "fora-del-cataleg", true);
  await app.replaceProgress(JSON.parse(exported));
  const previous = await app.readBackup("previous");
  assert.equal(previous.notes["fora-del-cataleg"], "Apunt");
  assert.deepEqual(previous.favorites, old.completedLessons);
  await app.loadProgress();
  const state = () => React.createElement("output", null, JSON.stringify(app.useProgress()));
  assert.deepEqual(JSON.parse(show(state).container.textContent), snapshot);
});

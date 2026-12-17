import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { readPublication, root } from "./publication.mjs";

const syllabus = readPublication();
const published = syllabus.topics.flatMap(t => t.lessons);
const requiredHeadings = [
  "## A. Objectius d'aprenentatge",
  "## B. Introducció des de zero",
  "## C. Teoria completa",
  "## D. Recursos visuals",
  "## E. Aplicació al lloc de treball",
  "## F. Exemple resolt",
  "## G. Exercici pràctic independent",
  "## H. Test individual per subtema",
  "## I. Preguntes de desenvolupament",
  "## J. Resum i memorització",
];

const errors = [];

const lessons = published.map(l => join(root, l.file));
if (lessons.length === 0) errors.push("No hi ha cap lliçó a content/");

for (const path of lessons) {
  const text = syllabus.resources[relative(root, path)];
  for (const heading of requiredHeadings) {
    if (!text.includes(heading)) errors.push(`${relative(root, path)}: falta «${heading}»`);
  }
  for (const block of [":::hint", ":::solution", ":::model-answer"]) {
    if (!new RegExp(`^${block}[^\\n]*\\n[\\s\\S]+?^:::\\s*$`, "m").test(text)) errors.push(`${relative(root, path)}: falta un bloc ${block}`);
  }
}

const banks = published.map(l => join(root, l.questions));
const seenIds = new Set();
const seenPrompts = new Set();

for (const path of banks) {
  const questions = syllabus.resources[relative(root, path)];
  if (questions.length < 10) {
    errors.push(`${relative(root, path)}: ${questions.length} preguntes, mínim 10`);
  }
  const letters = { A: 0, B: 0, C: 0, D: 0 };
  const difficulties = { basic: 0, intermediate: 0, advanced: 0 };
  for (const question of questions) {
    if (!question.id || seenIds.has(question.id)) errors.push(`Identificador incorrecte o duplicat: ${question.id}`);
    seenIds.add(question.id);
    const promptKey = question.prompt.trim();
    if (seenPrompts.has(promptKey)) errors.push(`Enunciat duplicat: ${question.id}`);
    seenPrompts.add(promptKey);
    if (!question.topic) errors.push(`${question.id}: sense tema`);
    if (!question.explanationCorrect) errors.push(`${question.id}: sense explicació de la correcta`);
    const options = question.options ?? [];
    if (options.length !== 4) errors.push(`${question.id}: calen 4 opcions`);
    const texts = options.map((option) => option.text.trim());
    if (new Set(texts).size !== texts.length) errors.push(`${question.id}: opcions repetides`);
    const keys = options.map((option) => option.key);
    for (const key of ["A", "B", "C", "D"]) {
      if (!keys.includes(key)) errors.push(`${question.id}: falta l'opció ${key}`);
    }
    if (!["A", "B", "C", "D"].includes(question.correctOption)) {
      errors.push(`${question.id}: resposta correcta invàlida`);
    } else {
      letters[question.correctOption] += 1;
    }
    if (question.explanationsIncorrect && Object.prototype.hasOwnProperty.call(question.explanationsIncorrect, question.correctOption)) {
      errors.push(`${question.id}: explanationsIncorrect inclou la resposta correcta`);
    }
    for (const key of ["A", "B", "C", "D"]) {
      if (key === question.correctOption) continue;
      if (!question.explanationsIncorrect?.[key]) {
        errors.push(`${question.id}: falta l'explicació de l'opció ${key}`);
      }
    }
    if (!["basic", "intermediate", "advanced"].includes(question.difficulty)) {
      errors.push(`${question.id}: dificultat invàlida`);
    } else {
      difficulties[question.difficulty] += 1;
    }
  }
  const used = Object.values(letters).filter((count) => count > 0).length;
  if (questions.length >= 10 && used < 4) {
    errors.push(`${relative(root, path)}: la resposta correcta no es reparteix entre A, B, C i D`);
  }
  if (difficulties.basic < 1 || difficulties.intermediate < 1 || difficulties.advanced < 1) {
    errors.push(`${relative(root, path)}: falten nivells de dificultat`);
  }
  const relBank = relative(root, path);
  if (relBank.includes("acumulat") && questions.length !== 30) {
    errors.push(`${relBank}: el test acumulat ha de tenir exactament 30 preguntes, en té ${questions.length}`);
  }
}

const cards = published.map(l => join(root, l.flashcards));
const cardIds = new Set();
for (const path of cards) {
  const deck = syllabus.resources[relative(root, path)];
  if (deck.length < 5) {
    errors.push(`${relative(root, path)}: menys de 5 flashcards`);
  }
  for (const card of deck) {
    if (!card.front?.trim() || !card.back?.trim()) errors.push(`${card.id}: targeta incompleta`);
    if (!card.id || cardIds.has(card.id)) errors.push(`Targeta sense identificador únic: ${card.id}`);
    cardIds.add(card.id);
  }
}

const issues = JSON.parse(readFileSync(join(root, "datasets/review.json"), "utf8"));
for (const id of Object.keys(issues.excluded)) {
  if (!seenIds.has(id)) errors.push(`Incidència sense pregunta publicada: ${id}`);
}
if (syllabus.topics.length !== 40) errors.push(`El temari té ${syllabus.topics.length} temes, no 40`);

const lessonIds = new Set();
for (const topic of syllabus.topics) {
  if (topic.number !== syllabus.topics.indexOf(topic) + 1) errors.push(`Numeració incorrecta: ${topic.number}`);
  for (const lesson of topic.lessons ?? []) {
    if (!lesson.title?.trim()) errors.push(`${lesson.id}: falta el títol`);
    if (!lesson.id || lessonIds.has(lesson.id)) errors.push(`Lliçó sense identificador únic: ${lesson.id}`);
    lessonIds.add(lesson.id);
    const questions = syllabus.resources[lesson.questions];
    for (const q of questions) {
      if (q.topic !== topic.number || (topic.number >= 13 && (q.lessonId !== lesson.id || !q.source?.trim()))) {
        errors.push(`${q.id}: revisa el tema, la lliçó i la font`);
      }
    }
    if (!String(lesson.id ?? "").includes("fitxa")) continue;
    const count = questions.length;
    if (count !== 30) {
      errors.push(`${lesson.id}: el test de la fitxa ha de tenir 30 preguntes, en té ${count}`);
    }
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exit(1);
}

console.log(`validate_content: ${lessons.length} lliçons, ${seenIds.size} preguntes, ${cardIds.size} targetes, ${syllabus.topics.filter(t => t.lessons.length).length}/${syllabus.topics.length} temes publicats`);
console.log("Comprovació estructural. No verifica la vigència jurídica, les cites, les contradiccions entre lliçons ni el valor pedagògic.");

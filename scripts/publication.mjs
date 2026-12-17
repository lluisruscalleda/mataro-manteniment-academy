import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

export const root = fileURLToPath(new URL("..", import.meta.url));
const statuses = {
  pendent: "Pendent", desenvolupament: "En desenvolupament",
  parcial: "Disponible parcialment", completat: "Disponible", revisio: "En revisió",
};

export function selectPublished(topic) {
  const status = statuses[topic.status];
  if (!status) throw Error(`Estat desconegut al tema ${topic.number}`);
  const lessons = ["completat", "revisio", "parcial"].includes(topic.status)
    ? topic.lessons.filter(l => l.status === "redactada")
    : [];
  if (topic.status === "completat" && (!lessons.some(l => l.id.includes("fitxa")) || lessons.length !== topic.lessons.length)) {
    throw Error(`Tema ${topic.number}: manca la fitxa o hi ha esborranys. Utilitza l’estat parcial.`);
  }
  if (topic.status === "parcial" && !lessons.length) throw Error(`Tema ${topic.number}: cap lliçó publicada`);
  return { ...topic, status, lessons };
}

export function readPublication(watch = () => {}) {
  function read(path) {
    const file = join(root, path);
    watch(file);
    return readFileSync(file, "utf8");
  }
  const syllabus = JSON.parse(read("datasets/syllabus.json"));
  const topics = syllabus.topics.map(selectPublished);
  const resources = {};
  const directories = { file: "content", questions: "question-bank", flashcards: "flashcards" };
  for (const topic of topics) {
    for (const lesson of topic.lessons) {
      for (const [field, directory] of Object.entries(directories)) {
        const path = lesson[field];
        if (!path?.startsWith(`${directory}/`) || relative(root, join(root, path)) !== path || path in resources) {
          throw Error(`${lesson.id}: referència incorrecta o duplicada a ${field}`);
        }
        const source = read(path);
        resources[path] = field === "file" ? source : JSON.parse(source)[field === "questions" ? "questions" : "cards"];
        if (field !== "file" && !Array.isArray(resources[path])) throw Error(`${path}: format incorrecte`);
      }
    }
  }
  return { topics, resources, pedagogicalBlocksNote: syllabus.pedagogicalBlocksNote };
}

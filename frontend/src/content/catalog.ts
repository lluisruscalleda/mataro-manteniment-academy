import syllabus from "virtual:publicacio";
import review from "../../../datasets/review.json";

export type LessonRef = {
  id: string;
  title: string;
  file: string;
  questions: string;
  flashcards: string;
  status: string;
  officialOrExpansion: string;
};

export type Topic = {
  number: number;
  scope: "general" | "specific";
  pedagogicalBlock: number;
  pedagogicalBlockTitle: string;
  officialText: string;
  studyDocument: string | null;
  studyDocumentNote: string;
  status: string;
  lessons: LessonRef[];
};

export type SyllabusFile = {
  topics: Topic[];
  pedagogicalBlocksNote: string;
  resources: Record<string, Question[] | Card[] | string>;
};

export type Question = {
  id: string;
  topic: number;
  lessonId: string;
  difficulty: "basic" | "intermediate" | "advanced";
  prompt: string;
  options: { key: string; text: string }[];
  correctOption: string;
  explanationCorrect: string;
  explanationsIncorrect: Record<string, string>;
  source?: string;
  normativeReference: string | null;
  verificationStatus?: string;
  answerValid?: boolean;
};

export type Card = {
  id: string;
  front: string;
  back: string;
  tags: string[];
};

export const verification: Record<string, string> = review.topics;
const exclusions: Record<string, string> = review.excluded;

export function exclusion(q: Question): string | undefined {
  if (exclusions[q.id]) return exclusions[q.id];
  if (q.answerValid === false || ["invalid", "pending", "disputed", "partial"].includes(q.verificationStatus ?? "")) {
    return "Verificació pendent o parcial.";
  }
}

export const topics: Topic[] = syllabus.topics;
export const blocksNote = syllabus.pedagogicalBlocksNote;

export function topicByNumber(number: number): Topic | undefined {
  return topics.find((topic) => topic.number === number);
}

export function lessonBody(file: string): string | undefined {
  return syllabus.resources[file] as string | undefined;
}

export function lessonQuestions(file: string): Question[] {
  return (syllabus.resources[file] as Question[]) ?? [];
}

export function lessonCards(file: string): Card[] {
  return (syllabus.resources[file] as Card[]) ?? [];
}

export function lessonById(id: string): { topic: Topic; lesson: LessonRef } | undefined {
  for (const topic of topics) {
    const lesson = topic.lessons.find((item) => item.id === id);
    if (lesson) return { topic, lesson };
  }
  return undefined;
}

export const blocks = [...new Map(topics.map((topic) => [topic.pedagogicalBlock, topic.pedagogicalBlockTitle])).entries()];
export const published = topics.filter(t => t.lessons.length > 0);
export const lessons = published.flatMap(t => t.lessons);
export const questions = lessons.flatMap(l => lessonQuestions(l.questions));
export const eligible = questions.filter(q => !exclusion(q));
export const cards = lessons.flatMap(l => lessonCards(l.flashcards));
export const exercises = lessons.filter(l => /^## G\.[\s\S]*?^:::solution/m.test(lessonBody(l.file) ?? ""));

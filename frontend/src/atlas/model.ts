import type { Geometry } from "geojson";
import raw from "../../../datasets/territori/atles.json?raw";
import exercises from "../../../datasets/territori/practica.json";

export type Place = {
  id: string;
  name: string;
  category: string;
  kind: string;
  address: string;
  districts: string[];
  geometry: Geometry | null;
  source: string;
};
export const { items, sources }: { items: Place[]; sources: Record<string, string> } = JSON.parse(raw);
const byId = new Map(items.map(item => [item.id, item]));
export function place(id: string): Place {
  const result = byId.get(id);
  if (!result) throw new Error(`Referència territorial desconeguda: ${id}`);
  return result;
}
export const layers = ["Barris", "Vies", "Places", "Parcs i jardins", "Equipaments"];
export const layerOf = (item: Place) => item.id.startsWith("e") ? "Equipaments" : item.category;
const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[’'·-]/g, " ").replace(/\s+/g, " ").trim();
const index = items.map(item => ({ item, text: normalize([item.name, item.address, item.kind].join(" ")) }));
export const districts = items.filter(p => p.category === "Barris").map(p => p.name).sort();
export const categories = Array.from(new Set(items.map(p => p.category))).sort();
export function search(query: string, category: string, district: string, visible: string[]) {
  const words = normalize(query).split(" ");
  return index.filter(({ item, text }) =>
    (!category || item.category === category) && (!district || item.districts.includes(district)) &&
    visible.includes(layerOf(item)) && words.every(word => text.includes(word))
  ).map(match => match.item);
}

export const exam = exercises.exam.map(({ target, field, choices, prompt, description }) => ({
  target: place(target), prompt, description, choices: choices.map(id => {
    const item = place(id);
    const label = field === "districts" ? item.districts.join(", ") :
      field === "address" ? item.address : field === "category" ? item.category : item.name;
    return { id, label };
  }),
}));
export const jobs = exercises.jobs;
export const background = items.filter(item => ["Barris", "Vies"].includes(item.category));

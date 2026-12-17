import { cpSync, existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import metadata from "./package.json" with { type: "json" };
import updates from "../datasets/updates.json" with { type: "json" };

const { version } = metadata;
if (updates[0]?.version !== version) throw Error("Actualitza les novetats abans de publicar.");
const target = `releases/${version}`;
if (existsSync(target)) throw Error(`La versió ${version} ja existeix. Incrementa la versió abans de publicar.`);
mkdirSync("releases", { recursive: true });
const staging = `releases/.candidate-${process.pid}`;
cpSync("dist", staging, { recursive: true, force: false, errorOnExist: true });
renameSync(staging, target);
writeFileSync("releases/.next", version);
renameSync("releases/.next", "releases/stable");
console.log(`Versió local ${version} preparada. Inicia-la amb npm run study.`);

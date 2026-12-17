import { existsSync, readFileSync } from "node:fs";
import { preview } from "vite";

const version = process.argv[2] ?? (existsSync("releases/stable") && readFileSync("releases/stable", "utf8").trim());
if (!version || !/^\d+\.\d+\.\d+$/.test(version) || !existsSync(`releases/${version}/index.html`)) {
  throw Error("Versió local no disponible. Prepara-la amb npm run release.");
}
const server = await preview({
  configFile: false,
  build: { outDir: `releases/${version}` },
  preview: { host: "localhost", port: Number(process.env.STUDY_PORT ?? 4178), strictPort: true },
});
console.log(`Acadèmia local · v${version}`);
server.printUrls();

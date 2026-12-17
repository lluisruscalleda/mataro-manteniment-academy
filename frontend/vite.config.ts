import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readPublication } from "../scripts/publication.mjs";

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: "publicacio",
    resolveId(id) {
      if (id === "virtual:publicacio") return "\0" + id;
    },
    load(id) {
      if (id === "\0virtual:publicacio") {
        const catalog = readPublication((file: string) => this.addWatchFile(file));
        return `export default ${JSON.stringify(catalog)}`;
      }
    },
  }],
  server: {
    port: 5178,
    strictPort: true,
    fs: {
      allow: [".."],
    },
  },
});

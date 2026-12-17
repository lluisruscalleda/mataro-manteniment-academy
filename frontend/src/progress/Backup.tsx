import { useState } from "react";
import { backupProgress, readBackup, replaceProgress, useProgress, useStorageWarning } from "./store";
import { migrate, type ProgressState } from "./schema";

export function Backup() {
  const progress = useProgress();
  const warning = useStorageWarning();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `progres-mataro-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function run(operation: () => Promise<string>) {
    setBusy(true);
    try { setMessage(await operation()); }
    catch (error) {
      setMessage(error instanceof SyntaxError ? "El fitxer no és JSON vàlid." :
        error instanceof Error ? error.message : "No s’ha pogut completar l’operació.");
    } finally { setBusy(false); }
  }
  async function restore(next: ProgressState) {
    if (!window.confirm(`Vols substituir tot el progrés actual per aquesta còpia (${next.completedLessons.length} lliçons, ${next.history.length} resultats)? Es guardarà l’estat anterior al navegador.`)) {
      return "Restauració cancel·lada.";
    }
    await replaceProgress(next);
    return "Progrés restaurat.";
  }
  return <article className="study-page">
    <h1>Còpies de seguretat</h1>
    <p>El progrés es desa a IndexedDB, només en aquest navegador, perfil, dispositiu i adreça (inclòs el port). No hi ha sincronització. Si esborres les dades del lloc, també perdràs les còpies locals.</p>
    <p>Descarrega el JSON abans d’actualitzar o canviar de dispositiu. Inclou les teves notes i respostes: guarda’l en un lloc privat.</p>
    <button className="action" onClick={download}>Exportar el progrés en JSON</button>
    <fieldset disabled={busy || !!warning} className="space-y-5 min-w-0">
      <label className="block">Importar i restaurar un JSON
        <input type="file" className="block mt-2 max-w-full" accept=".json,application/json" onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void run(async () => restore(migrate(JSON.parse(await file.text()))));
        }} />
      </label>
      <h2>Còpies en aquest navegador</h2>
      <p>La còpia manual se substitueix en crear-ne una altra. Abans de cada restauració també es desa l’estat immediatament anterior.</p>
      <div className="actions">
        <button onClick={() => void run(async () => {
          await backupProgress();
          return "Còpia local desada.";
        })}>Desar còpia local</button>
        <button onClick={() => void run(async () => restore(await readBackup("backup")))}>Restaurar còpia local</button>
        <button onClick={() => void run(async () => restore(await readBackup("previous")))}>Recuperar l’estat anterior</button>
      </div>
    </fieldset>
    <p role="status">{busy ? "Processant la còpia…" : message}</p>
  </article>;
}

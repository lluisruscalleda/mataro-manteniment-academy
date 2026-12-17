# Acadèmia de preparació — Tècnic especialista de manteniment (C1), Mataró

Material i aplicació local per preparar el procés selectiu de l'Ajuntament de Mataró, annex C1-04, codi de plaça 48, expedient 2026/000036705.

El temari oficial és el de les bases específiques: 11 temes generals i 29 d'específics. Els apunts ODT de `source-documents/` són material de partida, no una font normativa. Les discrepàncies estan a `ERRATA.md`.

## Estudiar avui

Des de l’arrel del projecte, si ja tens una versió preparada:

```bash
npm --prefix frontend run study
```

Obre **http://localhost:4178/**. Per aturar el servidor prem `Ctrl+C` a la terminal. Torna a executar la mateixa ordre per reprendre l’estudi. No cal recompilar cada vegada. El port és fix: si està ocupat, el servidor s’atura en comptes de canviar d’adreça.

En una còpia nova, instal·la Node.js amb npm (provat amb Node 23.6.1 i npm 11.6.2; cal suport per a `--experimental-strip-types`). Les versions compilades són locals i no s’inclouen al control de versions. Per preparar la primera:

```bash
npm --prefix frontend ci
npm --prefix frontend run release
npm --prefix frontend run study
```

`Temari i cerca` permet filtrar per fitxes, favorits i notes. A la lliçó pots escriure la resolució, desplegar la solució i marcar l’exercici com a resolt. A la portada, `Continuar estudiant` obre l’última lliçó visitada. El temps és una estimació de l’activitat visible en lliçons, tests, tallers, atles i repàs; es pausa després de dos minuts sense interacció. El repàs espaiat prioritza targetes vençudes i després noves.

Els simulacres són de preparació: 20 preguntes puntuables i 2 de reserva, sense durada imposada. La nota usa la funció existent amb N = 20; les reserves no puntuen. Es mostra la cobertura real dels temes seleccionats i dels que surten a la prova. No és un simulacre de tot el temari si en falten. L’historial conserva els intents corregits; el percentatge d’encerts es basa en l’última resposta desada per pregunta.

## Conservar i restaurar el progrés

S’utilitza **IndexedDB** (`mataro-manteniment-academy`, magatzem `kv`, clau `progress`). L’esquema 2 admet el JSON antic sense versió. Un diari temporal a `localStorage` permet recuperar escriptures interrompudes. No es recalculen ni s’eliminen les dades antigues pel fet de publicar continguts. Evita estudiar simultàniament en dues pestanyes: si una té una versió desfasada, s’avisa en lloc de sobreescriure l’altra.

Les dades depenen del dispositiu, navegador, perfil, protocol, host i port. **No hi ha sincronització.** No facis servir el mode privat per conservar el progrés. `127.0.0.1`, `localhost` i altres ports són orígens diferents.

1. A `Còpies de seguretat`, prem `Exportar el progrés en JSON`. Guarda el fitxer fora del projecte i en un lloc privat. Fes-ho abans de canviar de navegador, instal·lar una versió o esborrar dades.
2. `Desar còpia local` crea una instantània en aquest navegador. Es perd si n’esborres les dades; no substitueix el JSON extern.
3. Per restaurar, tria el fitxer a `Importar i restaurar un JSON` o prem `Restaurar còpia local`. Revisa els recomptes i confirma la substitució. No es fusionen dos perfils. Un JSON invàlid o una versió desconeguda es rebutja.
4. `Recuperar l’estat anterior` permet desfer l’última restauració. També requereix confirmació.

**Si havies estudiat en un altre port**, el progrés continua allà. Exporta’l des de l’origen antic i importa’l a `localhost:4178`. Si cal, amb el port antic lliure i el mateix navegador, executa per exemple `STUDY_PORT=5173 npm --prefix frontend run study`, obre l’adreça antiga, exporta, atura amb `Ctrl+C` i torna al port habitual. Si el navegador impedeix desar, exporta abans de sortir.

## Desenvolupar i publicar sense interrompre l’estudi

La versió d’estudi es llegeix de `frontend/releases/<versió>/`. El servidor fixa aquesta carpeta en arrencar. `npm --prefix frontend run dev` obre la versió de desenvolupament a **http://localhost:5178/**, amb dades separades. `npm --prefix frontend run build` prepara una candidata a `frontend/dist/`, sense substituir la versió d’estudi.

1. Escriu les lliçons a `content/`, els bancs a `question-bank/` i les targetes a `flashcards/`. Mantén els identificadors quan corregeixis textos o fonts. Els fitxers sense enllaç no es carreguen. Pots deixar esborranys fora del catàleg fins que estiguin preparats.
2. A `datasets/syllabus.json`, utilitza `pendent`, `desenvolupament`, `parcial`, `completat` o `revisio`. Només els tres últims estats mostren lliçons `redactada`. En un tema parcial pots conservar altres lliçons com a `esborrany`. Un tema complet exigeix la fitxa i el banc acumulatiu. No trenquis el JSON del manifest compartit.
3. A `datasets/review.json`, documenta la verificació del tema independentment de la publicació i les exclusions per identificador. `answerValid: false` i els estats `partial`, `invalid`, `pending` i `disputed` de les preguntes també les exclouen dels simulacres i repassos avaluables. Una pregunta antiga sense camp de verificació no es considera per això verificada jurídicament.
4. Valida la candidata. Prepara una nova versió amb `npm --prefix frontend version patch --no-git-tag-version` i afegeix una entrada a l’inici de `datasets/updates.json` amb la mateixa versió. Actualitza `COVERAGE.md` i `PROGRESS.md`.

```bash
node scripts/validate_content.mjs
node scripts/test_score.mjs
npm --prefix frontend test
npm --prefix frontend run build
```

5. `npm --prefix frontend run release` executa les comprovacions de puntuació, les proves de frontend, la validació estructural i la compilació. Només després copia la versió a una carpeta nova i actualitza el selector `releases/stable`. No sobreescriu versions existents ni publica res a Internet. Els indicadors, el cercador i el banc de simulacres es calculen a partir dels recursos publicats.
6. Acaba la sessió d’estudi, exporta les dades, atura el servidor i torna a iniciar `npm --prefix frontend run study`. Per obrir una versió anterior conservada: `npm --prefix frontend run study -- 0.2.0`. Mantén el mateix origen i no obris amb una versió que desconegui l’esquema de les dades.

Si s’adopta Git, es proposa `main` per a versions validades, branques `feature/...` per a funcionalitats i `content/tema-XX` per a continguts. Revisa i valida abans de publicar una versió etiquetada `vX.Y.Z`. No incloguis exportacions personals, credencials ni compilacions.

### Comprovacions complementàries

Amb Google Chrome instal·lat, el port 4178 lliure i un entorn Python aïllat:

```bash
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements-territori.txt playwright
.venv/bin/python -B scripts/test_territori.py
.venv/bin/python -B scripts/test_study.py
```

La prova d’estudi inicia i atura el servidor amb un perfil temporal. Per provar una candidata després de compilar-la, utilitza `CANDIDATE=1 .venv/bin/python -B scripts/test_study.py`. Si conserves una versió anterior, `PREVIOUS=0.2.0` permet verificar la transició amb notes i marques. Les comprovacions automàtiques no certifiquen la vigència normativa.

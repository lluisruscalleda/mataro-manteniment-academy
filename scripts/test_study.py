"""Prova d'estudi amb un perfil de Chrome temporal. No toca el perfil personal."""
import json
import os
import signal
import subprocess
from contextlib import contextmanager
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "http://localhost:4178"
errors = []


@contextmanager
def session(browser, profile, previous=None):
    command = ["study"] if not os.getenv("CANDIDATE") else ["preview", "--", "--port", "4178", "--strictPort"]
    if previous:
        command = ["study", "--", previous]
    server = subprocess.Popen(
        ["npm", "--prefix", "frontend", "run", *command], cwd=ROOT,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, start_new_session=True,
        env={**os.environ, "STUDY_PORT": "4178"},
    )
    try:
        for line in server.stdout:
            if "4178" in line and "localhost" in line:
                break
        else:
            raise RuntimeError("No s’ha pogut obrir el servidor d’estudi al port 4178")
        ctx = browser.launch_persistent_context(profile, channel="chrome", headless=True, locale="ca-ES")
        try:
            page = ctx.pages[0]
            page.set_default_timeout(6000)
            page.on("pageerror", lambda err: errors.append(str(err)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
            page.goto(ORIGIN)
            page.get_by_text("Acadèmia en desenvolupament", exact=True).wait_for()
            yield page
        finally:
            ctx.close()
    finally:
        if server.poll() is None:
            os.killpg(server.pid, signal.SIGTERM)
        server.wait(timeout=5)


def restore(page, data, confirm):
    page.once("dialog", lambda dialog: dialog.accept() if confirm else dialog.dismiss())
    page.locator('input[type=file]').set_input_files({
        "name": "prova.json", "mimeType": "application/json", "buffer": json.dumps(data).encode(),
    })
    page.get_by_text("Progrés restaurat." if confirm else "Restauració cancel·lada.").wait_for()


with TemporaryDirectory() as profile, sync_playwright() as pw:
    previous = os.getenv("PREVIOUS")
    if previous:
        with session(pw.chromium, profile, previous) as page:
            page.get_by_text("Començar a estudiar").click()
            page.locator("summary", has_text="Notes personals").click()
            page.get_by_label("Notes personals").fill("Nota de la versió anterior")
            page.get_by_text("Marcar com a llegida").click()
            page.get_by_text("Marcada com a llegida").wait_for()
    with session(pw.chromium, profile) as page:
        if previous:
            page.get_by_text("Continuar estudiant").click()
            page.get_by_text("Marcada com a llegida").wait_for()
            assert page.get_by_label("Notes personals").input_value() == "Nota de la versió anterior"
            print(f"Marques i notes preservades des de la versió {previous}.")
        page.goto(ORIGIN + "/temari")
        links = page.locator("main a[href^='/temari/']")
        links.first.wait_for()
        urls = links.evaluate_all("links => links.map(a => a.href)")
        assert len(urls) == 40
        n = 0
        for url in urls:
            page.goto(url)
            page.get_by_text("Publicació:", exact=False).wait_for()
            first = page.locator("main a[href^='/llico/']").first
            if first.count():
                first.click()
                page.locator(".lesson-prose").wait_for()
                page.locator("#test-heading").wait_for()
                page.locator("#cards-heading").wait_for()
                n += 1
            else:
                page.get_by_text("encara no hi ha lliçons", exact=False).wait_for()
        assert n >= 18
        print(f"Temari: {n} temes amb lliçons i {len(urls)-n} sense publicar.")
        page.goto(ORIGIN + "/temari/1")
        page.get_by_text("Test acumulatiu del tema").click()
        page.locator("#test-heading").wait_for()
        assert page.locator("main ol > li").count() == 30
        page.goto(ORIGIN + "/temari/1")
        page.locator("main ul a").first.click()
        if not previous:
            page.get_by_text("Marcar com a llegida").click()
        page.get_by_text("Afegir als favorits").click()
        page.locator("summary", has_text="Notes personals").click()
        page.get_by_label("Notes personals").fill("Anotació sintètica de prova")
        page.get_by_label("La meva resolució").fill("Resolució sintètica")
        page.get_by_label("Exercici resolt", exact=False).check()
        solution = page.locator("summary", has_text="Solució").first
        solution.click()
        assert solution.locator("..").get_attribute("open") is not None
        page.locator('input[type="radio"]').first.check()
        page.get_by_role("button", name="Corregir", exact=True).click()
        page.get_by_text("Repetir el test").wait_for()
        page.get_by_text("Mostra la resposta", exact=True).click()
        page.get_by_text("Ho recordo", exact=True).click()
        page.goto(ORIGIN + "/simulacres")
        page.get_by_text("Començar", exact=True).click()
        assert page.locator("main ol > li").count() == 22
        page.locator('input[type="radio"]').first.check()
        page.get_by_role("button", name="Corregir", exact=True).click()
        page.get_by_text("Les reserves no puntuen.", exact=False).wait_for()
        page.goto(ORIGIN + "/copies")
        page.get_by_text("Desar còpia local").click()
        page.get_by_text("Còpia local desada.").wait_for()
        with page.expect_download() as export:
            page.get_by_text("Exportar el progrés en JSON").click()
        data = json.loads(export.value.path().read_text())
        assert len(data["history"]) == 2, data["history"]
        assert data["reviews"], "Falta la repetició espaiada"
        assert data["solved"], "Falta la marca de l’exercici"
        assert data["favorites"], "Falta el favorit"
    with session(pw.chromium, profile) as page:
        page.get_by_text("Continuar estudiant").click()
        page.get_by_text("Marcada com a llegida").wait_for()
        assert page.get_by_label("La meva resolució").input_value() == "Resolució sintètica"
        page.goto(ORIGIN + "/temari")
        page.locator('input[type=search]').fill("anotacio sintetica")
        assert page.locator("main a[href^='/llico/']").count() == 1
        page.goto(ORIGIN + "/copies")
        page.locator("input[type=file]").wait_for(state="attached")
        old = {"completedLessons": [], "answers": {}}
        restore(page, old, False)
        restore(page, old, True)
        page.goto(ORIGIN)
        page.get_by_text("Començar a estudiar").wait_for()
        page.goto(ORIGIN + "/copies")
        restore(page, data, True)
        page.reload()
        page.once("dialog", lambda dialog: dialog.accept())
        page.get_by_text("Recuperar l’estat anterior").click()
        page.get_by_text("Progrés restaurat.").wait_for()
        page.goto(ORIGIN)
        page.get_by_text("Començar a estudiar").wait_for()
        page.goto(ORIGIN + "/copies")
        page.once("dialog", lambda dialog: dialog.accept())
        page.get_by_text("Restaurar còpia local").click()
        page.get_by_text("Progrés restaurat.").wait_for()
        page.goto(ORIGIN + "/historial")
        page.get_by_text("Simulacre de temes publicats", exact=True).wait_for()
        page.goto(ORIGIN + "/repas")
        page.get_by_text("Mostra la resposta", exact=True).wait_for()
        page.set_viewport_size({"width": 360, "height": 780})
        for route in ["/", "/temari", "/novetats", "/copies"]:
            page.goto(ORIGIN + route)
            page.locator("main h1").wait_for()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
    assert not errors, errors[:5]
    print("Estudi, simulacre, reinici del servidor i del navegador, exportació i restauració: correctes. Consola sense errors.")

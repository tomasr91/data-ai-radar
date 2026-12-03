"""E2E-test van de Python-cursus in Leren, met een lokale kopie van Pyodide (geen internet nodig).

Gebruik: python3 tests/e2e_python.py [map-met-pyodide]
De map bevat pyodide.js, pyodide.asm.js, pyodide.asm.wasm en python_stdlib.zip (npm-pakket pyodide@0.29.x).
Zonder map: alleen de onderdelen die geen Python nodig hebben, plus de melding als Python niet kan laden.
"""
import shutil
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).parent))
ROOT = Path(__file__).resolve().parent.parent
PYO = Path(sys.argv[1]) if len(sys.argv) > 1 else None

import functools, http.server, threading  # noqa: E402

results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(("OK  " if ok else "FOUT") + " " + name + ("" if ok else f"  ({detail})"))


def serve(d):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(d))
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{srv.server_address[1]}"


d = Path(tempfile.mkdtemp())
shutil.copytree(ROOT / "app" / "leren", d / "leren")
if PYO:
    shutil.copytree(PYO, d / "pyodide")
base = serve(d)


def open_hash(pg, h):
    pg.goto(base + "/leren/index.html#" + h)
    pg.evaluate("localStorage.removeItem('cca-round')")
    pg.reload()
    pg.wait_for_timeout(600)   # Leren laadt de voortgang asynchroon

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 412, "height": 900})
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto(base + "/leren/index.html")
    pg.evaluate(f"localStorage.setItem('leren:pyodide', '{base}/pyodide/' )" if PYO else "localStorage.setItem('leren:pyodide', 'http://127.0.0.1:9/nergens/')")

    # Overzicht: Python staat erbij
    pg.goto(base + "/leren/index.html"); pg.wait_for_selector(".course"); pg.wait_for_timeout(600)
    names = pg.locator(".course b").all_inner_texts()
    check("Python staat in het cursusoverzicht", any("Python" in n for n in names), str(names))

    # Gemengd oefenen: eerste vraag komt uit onderwerp 1 (opbouw)
    pg.locator(".course", has_text="Python").locator(".c-main").click()
    pg.wait_for_selector(".qmeta")
    check("Gemengd oefenen begint bij onderwerp 1", pg.locator(".qmeta span").first.inner_text().startswith("D1"), pg.locator(".qmeta span").first.inner_text())

    # Onderwerpen zijn los te kiezen
    open_hash(pg, "py"); pg.wait_for_selector(".topic")
    check("6 onderwerpen zijn los te kiezen", pg.locator(".topic").count() == 6)

    # Meerkeuze met codeblok
    open_hash(pg, "py:p1-02"); pg.wait_for_selector("pre.code")
    check("'Wat doet deze code?': codeblok en soortlabel", "12501250" not in pg.locator(".qtext + pre.code").inner_text() and pg.locator(".pill.kind").inner_text() == "Wat doet deze code?")

    # 'Zo loopt de code' na controleren bij een meerkeuzevraag
    open_hash(pg, "py:p2-01"); pg.wait_for_selector("pre.code")
    pg.locator(".opt").first.click(); pg.click('[data-act="check"]')
    check("Meerkeuze: na controleren 'Zo loopt de code' met tabel", pg.locator(".walk .trace").count() == 1)
    vraag = pg.locator(".qtext").inner_text() + pg.locator(".qtext + pre.code").inner_text()
    check("Eerste vraag: nog geen knop Vorige", pg.locator('[data-act="prevq"]').count() == 0)
    pg.click('[data-act="next"]'); pg.wait_for_selector('[data-act="prevq"]')
    nieuw = pg.locator(".qtext").inner_text()
    pg.click('[data-act="prevq"]')
    terug = pg.locator(".qtext").inner_text() + pg.locator(".qtext + pre.code").inner_text()
    check("Vorige: de vorige vraag met je antwoord en uitleg", terug == vraag and pg.locator(".verdict-line, .verdict").count() >= 1 and pg.locator(".walk").count() == 1)
    pg.click('[data-act="next"]')
    check("Verder: terug naar de vraag waar je was", pg.locator(".qtext").inner_text() == nieuw and pg.locator('[data-act="prevq"]').count() == 1)

    # Code-opdracht: editor, hints, voorbeeldoplossing pas na een poging
    open_hash(pg, "py:p1-16"); pg.wait_for_selector("#codeBox")
    check("Code-opdracht toont editor met startcode", "def volledige_naam" in pg.locator("#codeBox").input_value())
    pg.click('[data-act="chint"]')
    check("Hint 1 verschijnt", pg.locator("ol.hints li").count() == 1)
    check("Voorbeeldoplossing nog niet zichtbaar vóór een poging", pg.locator("details.more summary", has_text="Voorbeeldoplossing").count() == 0)

    # Editor: Enter na een regel met : springt in
    pg.locator("#codeBox").fill("def f():")
    pg.locator("#codeBox").press("End"); pg.locator("#codeBox").press("Enter"); pg.keyboard.type("return 1")
    check("Enter na ':' springt 4 spaties in", pg.locator("#codeBox").input_value() == "def f():\n    return 1", repr(pg.locator("#codeBox").input_value()))

    # Uitlegkaartjes: bij een nieuw onderwerp eerst de kaartjes, met brug naar SQL, uitvoer en veelgemaakte fout
    pg.evaluate("localStorage.removeItem('cca-academy-v2')")
    open_hash(pg, "py:p1-06"); pg.wait_for_selector(".ccard")
    first = pg.locator(".explain, .qtext").first.get_attribute("class") or ""
    check("Nieuw onderwerp: uitlegkaartjes staan vóór de vraag", "explain" in first, first)
    check("Kaartje heeft SQL-brug, uitvoer en veelgemaakte fout", pg.locator("#card-c-dict .bridge").count() == 1 and pg.locator("#card-c-dict pre.code.out").count() == 1 and pg.locator("#card-c-dict .mistake").count() == 1)
    check("Begrippen bij het onderwerp", pg.locator("details.more summary", has_text="Begrippen").count() == 1)

    if PYO:
        # Probeer: voorbeeld aanpassen en uitvoeren
        pg.locator('#card-c-dict [data-act="try"]').click()
        pg.wait_for_selector("#card-c-dict pre.code.out", timeout=120000)
        check("Probeer voert het voorbeeld uit", "incremental" in pg.locator("#card-c-dict pre.code.out").inner_text())
        pg.locator("#card-c-dict .try-ed").fill('mat = {"a": "view"}\nprint(mat["a"].upper())')
        pg.locator('#card-c-dict [data-act="tryrun"]').click(); pg.wait_for_selector("#card-c-dict pre.code.out", timeout=30000)
        pg.wait_for_function("document.querySelector('#card-c-dict pre.code.out') && document.querySelector('#card-c-dict pre.code.out').textContent.includes('VIEW')", timeout=30000)
        check("Aangepast voorbeeld draait", "VIEW" in pg.locator("#card-c-dict pre.code.out").inner_text())

        # Fout → link naar het kaartje
        open_hash(pg, "py:p1-01"); pg.wait_for_selector("#codeBox")
        pg.locator("#codeBox").fill('d = {}\nprint(d["x"])')
        pg.click('[data-act="crun"]'); pg.wait_for_selector(".pyerr", timeout=30000)
        pg.locator('.pyerr [data-act="showcard"]').click()
        check("KeyError linkt naar het kaartje over dictionaries", pg.locator(".feedback-card, #card-c-dict").count() >= 1)

        # Zo werkt de oplossing
        open_hash(pg, "py:p1-13"); pg.wait_for_selector("#codeBox")
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector(".verdict-line", timeout=30000)
        pg.locator("details.more summary", has_text="Voorbeeldoplossing").click()
        check("Na controleren: 'Zo werkt de oplossing' met stappen en tabel", pg.locator(".walk ol li").count() >= 3 and pg.locator(".walk .trace").count() == 1)

        open_hash(pg, "py:p1-16"); pg.wait_for_selector("#codeBox")
        # Uitvoeren: uitvoer zien, telt niet mee
        pg.locator("#codeBox").fill('print("hallo")')
        pg.click('[data-act="crun"]'); pg.wait_for_selector(".q > pre.code.out", timeout=120000)
        check("Uitvoeren toont de uitvoer", pg.locator(".q > pre.code.out").inner_text().strip() == "hallo")
        check("Uitvoeren telt niet mee (nog niet gecontroleerd)", pg.locator('[data-act="ccheck"]').inner_text() == "Controleer")

        # Fout antwoord: geen print maar return vergeten
        pg.locator("#codeBox").fill('def volledige_naam(schema, model):\n    print(schema + "." + model)')
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector(".verdict-line", timeout=30000)
        txt = pg.locator(".q").inner_text()
        check("Fout antwoord: 'Nog niet' en welke controles falen", "Nog niet" in txt and "controles geslaagd" in txt and "return" in txt, txt[:300])
        check("Na de poging: voorbeeldoplossing beschikbaar", pg.locator("details.more summary", has_text="Voorbeeldoplossing").count() == 1)
        st = pg.evaluate("JSON.parse(localStorage.getItem('cca-academy-v2')).certs.py.q['p1-16']")
        check("Fout telt in de planning (leerfase)", st and st["ok"] is False and st.get("ls") == 1, str(st))

        # Opnieuw controleren met goede code: goed, maar telt niet mee
        pg.locator("#codeBox").fill('def volledige_naam(schema, model):\n    return f"{schema}.{model}"')
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector("text=Opnieuw gecontroleerd", timeout=30000)
        txt = pg.locator(".q").inner_text()
        check("Opnieuw controleren: alle controles geslaagd, telt niet mee", "3 van 3 controles geslaagd" in txt or "2 van 2" in txt or "controles geslaagd: je code" in txt, txt[:300])

        # Goede eerste poging bij een andere vraag → beheerst-pad
        open_hash(pg, "py:p1-04"); pg.wait_for_selector("#codeBox")
        pg.locator("#codeBox").fill('naam = "  Silver.Opnames  "\nschoon = naam.strip().lower()\nprint(schoon)')
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector(".verdict-line", timeout=30000)
        check("Goed antwoord: '✓ Goed'", pg.locator(".verdict-line").inner_text().strip() == "✓ Goed")
        st = pg.evaluate("JSON.parse(localStorage.getItem('cca-academy-v2')).certs.py.q['p1-04']")
        check("Goed antwoord telt in de planning", st and st["ok"] is True, str(st))

        # Hints vanaf 2 → telt als gegokt
        open_hash(pg, "py:p1-07"); pg.wait_for_selector("#codeBox")
        pg.click('[data-act="chint"]'); pg.click('[data-act="chint"]')
        pg.locator("#codeBox").fill('lagen = ["bronze", "silver"]\nlagen.append("gold")\nprint(len(lagen))')
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector(".verdict-line", timeout=30000)
        st = pg.evaluate("JSON.parse(localStorage.getItem('cca-academy-v2')).certs.py.q['p1-07']")
        check("Met hint 2: goed, maar gegokt", "met hints" in pg.locator(".verdict-line").inner_text() and st["g"] is True, str(st))

        # Oneindige lus: gestopt na 8 seconden, app blijft werken
        open_hash(pg, "py:p1-14"); open_hash(pg, "py:p1-01"); pg.wait_for_selector("#codeBox")
        pg.locator("#codeBox").fill("while True:\n    pass")
        pg.click('[data-act="crun"]'); pg.wait_for_selector("text=Gestopt na 8 seconden", timeout=150000)
        check("Oneindige lus wordt gestopt", True)
        pg.locator("#codeBox").fill('print(1 + 1)')
        pg.click('[data-act="crun"]'); pg.wait_for_selector(".q > pre.code.out", timeout=150000)
        check("Na het stoppen werkt Python weer", pg.locator(".q > pre.code.out").inner_text().strip() == "2")

        # Foutmelding met uitleg
        pg.locator("#codeBox").fill('print("a" + 1)')
        pg.click('[data-act="crun"]'); pg.wait_for_selector(".pyerr", timeout=30000)
        check("Python-fout met uitleg in gewone taal", "TypeError" in pg.locator(".pyerr").inner_text() and "types" in pg.locator(".pyerr").inner_text())
    else:
        open_hash(pg, "py:p1-16"); pg.wait_for_selector("#codeBox")
        pg.locator("#codeBox").fill('def volledige_naam(schema, model):\n    return f"{schema}.{model}"')
        pg.click('[data-act="ccheck"]'); pg.wait_for_selector("text=niets uitgevoerd", timeout=120000)
        st = pg.evaluate("(JSON.parse(localStorage.getItem('cca-academy-v2') || '{}').certs || {}).py")
        check("Zonder Python: eerlijke melding en de poging telt niet", not (st and st.get("q", {}).get("p1-16")), str(st))

    check("Geen JavaScript-fouten", not errors, str(errors[:3]))
    b.close()

print(f"{sum(results)} van {len(results)} controles geslaagd")
sys.exit(0 if all(results) else 1)

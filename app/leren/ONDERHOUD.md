# Examens (tabblad Leren): onderhoud

Het Claude-examen (Claude Certification Academy) staat sinds 31 oktober 2026 in deze map en draait in de Radar onder **Leren**. Het oude artifact op claude.ai blijft voorlopig bestaan als reserve, maar wordt niet meer bijgewerkt.

## Opbouw

| Pad | Wat |
|---|---|
| `index.html` | Pagina, opmaak en de lijst met scripts (volgorde telt). Onderaan het blok "Data & AI Radar" met de donkere kleuren. |
| `js/core.js` | Opslag (browser), herhaalsysteem (bakken 0–5, wachttijden 0/1/3/7/16/35 dagen), statistiek, meldingen. Geen DOM-code. |
| `js/app.js` | Schermen en knoppen. |
| `content/registry.js` | Per certificering: examengegevens, domeinen met wegingen en subonderwerpen, bronnen, `guideVersion`, `verifiedOn`. |
| `content/<cert>/modules-*.js` | Uitleg per subonderwerp. |
| `content/<cert>/questions-*.js` | Oefenvragen. Velden: `id`, `s` (subonderwerp), `t` (`"s"` één antwoord, `"m"` meerdere), `q`, `o` (opties), `a` (indexen juiste opties), `w` (uitleg per optie), `ex` (kernles). |

Een nieuw inhoudsbestand moet ook als `<script>` in `index.html` staan, vóór `js/core.js`.

## dbt Analytics Engineering (`dbtae`, sinds 24 november 2026)

- Examen van dbt Labs over **dbt Core 1.11** (65 vragen, 2 uur, slagen bij 65%). Bronnen: de examenpagina en de studiegids op getdbt.com (staan in `registry.js`).
- De studiegids geeft **geen wegingen**; de wegingen in `registry.js` zijn een schatting naar het aantal leerdoelen.
- T werkt met **dbt v2**. Uitleg noemt verschillen onder "In v2"; domein 8 (`d8`) is geen examenstof maar v2-kennis voor het werk. Bron: docs.getdbt.com, "Upgrading to v2".
- Vragen: `content/dbtae/questions-1.js` (domein 1) en `questions-2.js` (domein 2–8); uitleg: `content/dbtae/modules-1.js`.

## Databricks Data Engineer Associate (`dbxdea`, sinds 25 november 2026)

- Examen sinds 4 mei 2026; examengids bijgewerkt 6 augustus 2026. Wegingen komen uit de officiële gids; de gids noemt geen slaaggrens.
- Bron: de examengids-PDF op databricks.com (staat in `registry.js`) en docs.databricks.com.
- Vragen: `content/dbxdea/questions-1.js`; uitleg: `content/dbxdea/modules-1.js`.

## Get Started with Databricks for Data Engineering (`dbxgs`, sinds 26 november 2026)

- Geen examen: een korte beginnerscursus van Databricks Academy (onboarding, ongeveer 2 uur). De onderwerpen volgen de cursuspagina (staat in `registry.js`); de weging is gelijk verdeeld.
- Vragen: `content/dbxgs/questions-1.js` t/m `questions-3.js`; uitleg: `content/dbxgs/modules-1.js`.

## Associate Developer for Apache Spark (`sparkda`, sinds 26 november 2026)

- Examen en gids van 8 oktober 2026 (gids heet "August 2026"): 45 vragen die meetellen, 90 minuten, geen slaaggrens in de gids. Wegingen uit de gids: 20/20/30/10/10/5/5.
- Code in de vragen is Python (PySpark), net als de voorbeeldvragen in de gids. Bronnen: de examengids-PDF op databricks.com en spark.apache.org/docs.
- Vragen: `content/sparkda/questions-1.js` (domein 1–2) en `questions-2.js` (domein 3–7); uitleg: `content/sparkda/modules-1.js`.

## Python voor Analytics Engineers (`py`, sinds 2 december 2026)

- Geen examen: eigen leerpad van T (korte dagelijkse sessies), 6 onderwerpen met voorbeelden uit dbt, Databricks, SQL, JSON/YAML en datakwaliteit. `progressive: true`: bij gemengd oefenen gaat een volgend onderwerp open zodra de helft van het vorige gezien is; nieuwe vragen met het laagste niveau (`lv`) komen eerst. Zelf een onderwerp kiezen kan altijd.
- **Code-opdrachten** (`t: "c"`) draaien echt in de browser met Pyodide (`js/pyrun.js`, laadt pas bij de eerste code-opdracht van de officiële CDN, in een Web Worker met tijdslimiet 8 s). Velden: `q`, `start` (`____` = invullen), `tests` (Python-asserts met uitleg; `OUT` = geprinte uitvoer), optioneel `must`/`not` ([regex, uitleg]), `h` (3 hints), `sol` (voorbeeldoplossing = 4e hint, pas na een poging), `ex`, `x`, `pkgs` (bijv. `["pandas"]`, `["pyyaml"]`), `k` (soort), `lv`.
- Planning: alleen de eerste keer Controleren telt; vanaf hint 2 telt een goed antwoord als gegokt. Lukt laden niet (offline), dan zegt de app dat er niets is uitgevoerd en telt de poging niet.
- Meerkeuze met code: veld `code` (getoond als codeblok) en bij "Wat doet deze code?" `out` (verwachte uitvoer).
- PySpark draait niet in de browser: Spark-vragen zijn lees-, kies- en verbetervragen.
- Controle: `python3 scripts/check_python_course.py` draait elke voorbeeldoplossing en elke `out`-vraag met echte Python (pandas en PyYAML nodig): 0 fouten. E2E met een lokale Pyodide-kopie: `python3 tests/e2e_python.py <map met pyodide 0.29>`.
- **Uitleg** (sinds 2 december 2026):
  - `content/py/cards-1.js` en `cards-2.js`: 55 uitlegkaartjes, één per begrip, met `what`, `sql` (brug naar SQL/dbt), `code` + `out` (met ▶ Probeer), optioneel `trace` (stap-voor-stap-tabel) en `fout` (veelgemaakte fout, met `err`), en `terms`.
  - In hetzelfde bestand staat de begrippenlijst (`Academy.addTerms`).
  - Bij de eerste vraag van een nieuw onderwerp staan de kaartjes vóór de vraag. Het oude blok uit `modules-1.js` staat eronder als "Spiekbriefje".
  - Een Python-fout linkt naar het kaartje erover (`ERRCARD` in `js/app.js`).
  - `content/py/walks.js`: "Zo werkt de oplossing" en "Zo loopt de code" per vraag (`steps`, `trace`, `note`), getoond na het controleren.
  - De controle draait elk kaartje: het voorbeeld moet precies `out` printen, en elk fout-voorbeeld moet de genoemde fout geven.
- Vragen: `content/py/questions-1.js` (onderwerp 1–2), `questions-2.js` (3–4), `questions-3.js` (5–6). Link naar één vraag: `#py:p1-16`.

## Opslag en meldingen

- **Voortgang**: in de browser (`localStorage`, sleutel `cca-academy-v2`). Export/import via "Voortgang en back-up".
- **Meldingen**: de knop "Klopt deze vraag niet?" opent een GitHub-issue met titel `Examenmelding: <cert> <vraag-id>`. Alleen issues van de eigenaar van de repository tellen.

## Maandcontrole (geplande taak)

1. Lees de open issues met titel `Examenmelding:` van de eigenaar. Beoordeel elke melding; pas de vraag aan als de melding klopt.
2. Controleer de officiële bronnen (examengidsen op anthropic-partners.skilljar.com) tegen `content/registry.js`: gidsversie, aantal vragen, tijd, slaaggrens, domeinen en wegingen.
3. Controleer productfeiten in vragen en uitleg tegen support.claude.com, docs.claude.com / platform.claude.com, code.claude.com en de Anthropic-nieuwspagina. Zoek ook naar nieuwe functies die in de examenstof horen.
3c. **Databricks**: zoek de actuele examengids van de Data Engineer Associate op databricks.com en vergelijk datum, aantal vragen, tijd, onderwerpen en wegingen met `dbxdea` in `registry.js`. Controleer feiten tegen docs.databricks.com. Doe hetzelfde voor de examengids van de Associate Developer for Apache Spark (`sparkda`), met spark.apache.org/docs als bron.
3b. **dbt**: vergelijk de examenpagina en studiegids van dbt Labs (versie, aantal vragen, tijd, slaaggrens, onderwerpen) met `registry.js` (`dbtae`). Komt er een nieuwe examenversie, pas de onderwerpen aan. Controleer feiten tegen docs.getdbt.com, ook wat er in dbt v2 verandert (domein 8 en de regels "In v2").
4. Pas aan wat nodig is. Zet `verifiedOn` in `registry.js` op de datum van vandaag.
5. Controleer: `node scripts/validate_leren.js` moet 0 fouten geven (unieke id's, antwoorden binnen bereik, één antwoord bij `t:"s"`, minstens twee bij `t:"m"`, `w` even lang als `o`, elk subonderwerp heeft vragen, lengte verraadt het antwoord niet: juiste antwoord het langste bij 15–32% van de vragen en hooguit 15% duidelijk het langste). Bij het schrijven: maak foute opties net zo concreet en lang als de goede.
6. Commit alleen bestanden in `app/leren/`, met `Closes #<n>` per verwerkte melding op een eigen regel. Push naar `main`; GitHub Actions zet het binnen een minuut online.

Twijfel je of een productfeit veranderd is en kun je het niet in een officiële bron bevestigen: pas de vraag niet aan, maar noem het in de samenvatting.

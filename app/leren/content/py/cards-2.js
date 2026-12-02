/* Python voor Analytics Engineers: uitlegkaartjes onderwerp 3 t/m 6.
   PySpark-voorbeelden draaien niet in de browser: die kaartjes hebben geen 'out' en geen Probeer-knop (geen code-veld,
   maar code in de tekst). Alles met 'code' wordt door scripts/check_python_course.py met echte Python gecontroleerd. */
Academy.addCards("py", [

/* ---------- d3.1 Bestanden: CSV, JSON en YAML ---------- */
{ id: "c-json", s: "d3.1", title: "JSON: van tekst naar dict en terug",
  what: "<code>json.loads(tekst)</code> maakt van JSON een dict of list; <code>json.dumps(d)</code> maakt er weer tekst van. JSON-objecten <code>{ }</code> worden dicts, JSON-lijsten <code>[ ]</code> worden lists. Geneste waarden lees je stap voor stap.",
  sql: "Zoals <code>from_json()</code> en <code>to_json()</code>; <code>d[\"config\"][\"materialized\"]</code> is <code>config.materialized</code>.",
  code: `import json
tekst = '{"name": "fct_opnames", "config": {"materialized": "incremental"}}'
d = json.loads(tekst)
print(d["config"]["materialized"])
print(json.dumps({"ok": True}))`,
  out: "incremental\n{\"ok\": true}\n",
  fout: { text: "Python-tekst is geen JSON: JSON wil dubbele aanhalingstekens.", code: `import json
json.loads("{'a': 1}")`, err: "JSONDecodeError: Expecting property name enclosed in double quotes" },
  terms: ["JSON", "dict"] },

{ id: "c-files", s: "d3.1", title: "Bestanden lezen en schrijven",
  what: "<code>with open(pad, \"w\") as f:</code> opent een bestand om te schrijven, <code>open(pad)</code> om te lezen. <code>with</code> sluit het bestand vanzelf. Voor JSON: <code>json.dump(d, f)</code> en <code>json.load(f)</code>, zonder s, omdat het om een bestand gaat.",
  code: `import json
with open("samenvatting.json", "w") as f:
    json.dump({"geslaagd": 41}, f)
with open("samenvatting.json") as f:
    print(json.load(f))`,
  out: "{'geslaagd': 41}\n",
  fout: { text: "loads gebruiken op een bestand (loads is voor tekst).", code: `import json
with open("x.json", "w") as f:
    f.write("{}")
with open("x.json") as f:
    json.loads(f)`, err: "TypeError: the JSON object must be str, bytes or bytearray, not TextIOWrapper" },
  terms: ["JSON"] },

{ id: "c-csv", s: "d3.1", title: "CSV met de module csv",
  what: "<code>csv.DictReader</code> leest elke rij als dict met de kolomnamen uit de kopregel. Dan maakt de kolomvolgorde niet uit, en waarden met een komma tussen aanhalingstekens gaan goed. Let op: alle waarden zijn tekst.",
  code: `import csv, io
tekst = 'id,afdeling,opmerking\\n1,CARD,"spoed, nacht"\\n2,NEUR,\\n'
for rij in csv.DictReader(io.StringIO(tekst)):
    print(rij["afdeling"], "|", rij["opmerking"])`,
  out: "CARD | spoed, nacht\nNEUR | \n",
  fout: { text: "Zelf splitsen op komma's. Dat breekt bij een komma in een waarde.", code: `regel = '1,CARD,"spoed, nacht"'
print(len(regel.split(",")))`, err: "geeft 4 delen in plaats van 3" },
  terms: ["dict"] },

{ id: "c-yaml", s: "d3.1", title: "YAML lezen (dbt-YAML)",
  what: "<code>yaml.safe_load(tekst)</code> maakt van YAML dicts en lists. Een regel met <code>sleutel: waarde</code> wordt een dict-item; een streepje <code>- </code> is een element van een list. Gebruik altijd safe_load.",
  sql: "Zo lees je je <code>schema.yml</code>: <code>models</code> is een list met een dict per model.",
  code: `import yaml
yml = """
models:
  - name: stg_opnames
  - name: dim_afdeling
"""
print([m["name"] for m in yaml.safe_load(yml)["models"]])`,
  out: "['stg_opnames', 'dim_afdeling']\n",
  pkgs: ["pyyaml"],
  terms: ["YAML"] },

/* ---------- d3.2 pandas: filteren en groeperen ---------- */
{ id: "c-df", s: "d3.2", title: "DataFrame: een tabel in pandas",
  what: "Een DataFrame heeft kolommen met een naam en rijen. Eén kolom pak je met <code>df[\"kolom\"]</code>: dat is een <b>Series</b>. Meerdere kolommen pak je met een list: <code>df[[\"a\", \"b\"]]</code>. Bekijk snel met <code>df.head()</code>, <code>df.shape</code> en <code>df.dtypes</code>.",
  sql: "<code>df[[\"afdeling\", \"ligduur\"]]</code> is <code>SELECT afdeling, ligduur</code>.",
  code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
print(df.shape)
print(df["ligduur"].sum())`,
  out: "(3, 2)\n17\n",
  pkgs: ["pandas"],
  fout: { text: "Een kolomnaam met een typfout.", code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD"]})
df["Afdeling"]`, err: "KeyError: 'Afdeling'" },
  terms: ["DataFrame", "Series"] },

{ id: "c-filter", s: "d3.2", title: "Filteren: rijen kiezen",
  what: "<code>df[voorwaarde]</code> houdt de rijen waar de voorwaarde True is. De voorwaarde zelf is een kolom met True/False. Meerdere voorwaarden combineer je met <code>&amp;</code> (en) of <code>|</code> (of), met haakjes om elke voorwaarde.",
  sql: "<code>df[(df[\"afdeling\"] == \"CARD\") &amp; (df[\"ligduur\"] &gt; 5)]</code> is <code>WHERE afdeling = 'CARD' AND ligduur &gt; 5</code>.",
  code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
print((df["ligduur"] > 5).tolist())
print(df[(df["afdeling"] == "CARD") & (df["ligduur"] > 5)]["ligduur"].tolist())`,
  out: "[False, True, True]\n[6]\n",
  pkgs: ["pandas"],
  fout: { text: "<code>and</code> gebruiken tussen twee kolomvoorwaarden.", code: `import pandas as pd
df = pd.DataFrame({"a": [1, 2]})
df[(df["a"] > 0) and (df["a"] < 2)]`, err: "ValueError: The truth value of a Series is ambiguous" },
  terms: ["DataFrame"] },

{ id: "c-groupby", s: "d3.2", title: "Groeperen: per groep tellen en rekenen",
  what: "<code>df.groupby(\"kolom\")</code> maakt groepen; daarna kies je wat je per groep wilt: <code>.size()</code> (aantal rijen), <code>[\"x\"].mean()</code>, <code>.agg(...)</code> voor meerdere tegelijk. Met <code>.to_dict()</code> krijg je een gewone dict.",
  sql: "<code>df.groupby(\"afdeling\")[\"ligduur\"].mean()</code> is <code>SELECT afdeling, avg(ligduur) ... GROUP BY afdeling</code>.",
  code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
print(df.groupby("afdeling").size().to_dict())
print(df.groupby("afdeling")["ligduur"].mean().to_dict())`,
  out: "{'CARD': 2, 'NEUR': 1}\n{'CARD': 4.5, 'NEUR': 8.0}\n",
  pkgs: ["pandas"],
  terms: ["DataFrame"] },

/* ---------- d3.3 Joins, lege waarden, types en datums ---------- */
{ id: "c-merge", s: "d3.3", title: "merge: tabellen koppelen",
  what: "<code>links.merge(rechts, on=\"sleutel\", how=\"left\")</code> koppelt twee DataFrames. De standaard is <code>how=\"inner\"</code>: rijen zonder match vallen dan stil weg. Met <code>\"left\"</code> blijven ze, met lege waarden (NaN).",
  sql: "Precies een JOIN: <code>how=\"left\"</code> is LEFT JOIN, <code>\"inner\"</code> is INNER JOIN.",
  code: `import pandas as pd
o = pd.DataFrame({"id": [1, 2], "afd": ["CARD", "XXX"]})
a = pd.DataFrame({"afd": ["CARD"], "naam": ["Cardiologie"]})
print(len(o.merge(a, on="afd")), len(o.merge(a, on="afd", how="left")))`,
  out: "1 2\n",
  pkgs: ["pandas"],
  fout: { text: "Dubbele sleutels rechts: dan verdubbelen je rijen links, net als in SQL.", code: "", err: "" },
  terms: ["DataFrame"] },

{ id: "c-na", s: "d3.3", title: "Lege waarden (NaN/None)",
  what: "<code>df.isna().sum()</code> telt lege waarden per kolom. <code>fillna(\"onbekend\")</code> vult ze, <code>dropna()</code> haalt die rijen weg. Een lege waarde is niet gelijk aan iets, zelfs niet aan zichzelf: test met <code>isna()</code>, niet met <code>==</code>.",
  sql: "<code>fillna</code> is <code>COALESCE</code>; <code>isna()</code> is <code>IS NULL</code>.",
  code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", None, "NEUR"]})
print(int(df["afdeling"].isna().sum()))
print(df["afdeling"].fillna("onbekend").tolist())`,
  out: "1\n['CARD', 'onbekend', 'NEUR']\n",
  pkgs: ["pandas"],
  terms: ["DataFrame"] },

{ id: "c-dtypes", s: "d3.3", title: "Types en datums in pandas",
  what: "Uit CSV komt vaak tekst. Getallen als tekst sorteren alfabetisch (<code>\"3\" &gt; \"10\"</code>). Zet om met <code>astype(int)</code> of <code>pd.to_numeric</code>. Datums met <code>pd.to_datetime</code>; daarna kun je <code>.dt.month</code>, <code>.dt.year</code> of verschillen in dagen gebruiken.",
  sql: "<code>astype(int)</code> is <code>CAST(... AS INT)</code>; <code>.dt.month</code> is <code>month(datum)</code>.",
  code: `import pandas as pd
s = pd.Series(["3", "10", "2"])
print(s.max(), s.astype(int).max())
d = pd.to_datetime(pd.Series(["2026-11-03", "2026-12-01"]))
print(d.dt.month.tolist(), (d.iloc[1] - d.iloc[0]).days)`,
  out: "3 10\n[11, 12] 28\n",
  pkgs: ["pandas"],
  terms: ["type"] },

/* ---------- d4.1 manifest.json en modelmetadata ---------- */
{ id: "c-manifest", s: "d4.1", title: "manifest.json: wat er in je project zit",
  what: "dbt schrijft na <code>parse</code>, <code>compile</code>, <code>run</code> en <code>build</code> het bestand <code>target/manifest.json</code>. Onder <code>nodes</code> staat een dict: sleutel = unique_id, waarde = details (resource_type, name, config, depends_on, description …). Je loopt erover met <code>.items()</code> of <code>.values()</code>.",
  sql: "Zie <code>nodes</code> als een tabel met één rij per model of test; <code>resource_type</code> is een kolom om op te filteren.",
  code: `manifest = {"nodes": {
    "model.zorg.stg_opnames": {"resource_type": "model", "name": "stg_opnames", "config": {"materialized": "view"}},
    "test.zorg.not_null_id": {"resource_type": "test", "name": "not_null_id", "config": {"materialized": "test"}},
}}
for uid, n in manifest["nodes"].items():
    if n["resource_type"] == "model":
        print(n["name"], n["config"]["materialized"])`,
  out: "stg_opnames view\n",
  fout: { text: "Over manifest[\"nodes\"] lopen en verwachten dat je de details krijgt. Zonder .values() of .items() krijg je alleen de sleutels (teksten).", code: `nodes = {"model.z.a": {"name": "a"}}
for n in nodes:
    print(n["name"])`, err: "TypeError: string indices must be integers" },
  terms: ["artefact", "unique_id", "dict"] },

{ id: "c-uid", s: "d4.1", title: "unique_id ontleden",
  what: "Een unique_id ziet eruit als <code>soort.project.naam</code>. Met <code>split(\".\")</code> krijg je de delen; uitpakken in drie namen gaat in één regel.",
  code: `uid = "model.zorg.fct_opnames"
soort, project, naam = uid.split(".")
print(soort, naam, uid.split(".")[-1])`,
  out: "model fct_opnames fct_opnames\n",
  fout: { text: "Uitpakken met het verkeerde aantal namen.", code: `soort, naam = "model.zorg.x".split(".")`, err: "ValueError: too many values to unpack (expected 2)" },
  terms: ["unique_id"] },

/* ---------- d4.2 run_results.json en testresultaten ---------- */
{ id: "c-runresults", s: "d4.2", title: "run_results.json: wat er gebeurde",
  what: "Na een run schrijft dbt <code>target/run_results.json</code> met een list <code>results</code>. Elk resultaat heeft een <code>unique_id</code>, <code>status</code> en <code>execution_time</code>. Modellen: success, error of skipped. Tests: pass, fail, warn of error.",
  code: `rr = {"results": [
    {"unique_id": "model.zorg.fct_opnames", "status": "error", "execution_time": 4.2},
    {"unique_id": "test.zorg.not_null_id", "status": "fail", "execution_time": 0.8},
    {"unique_id": "model.zorg.stg_opnames", "status": "success", "execution_time": 1.1},
]}
fout = [r["unique_id"].split(".")[-1] for r in rr["results"] if r["status"] == "error"]
print(fout, round(sum(r["execution_time"] for r in rr["results"]), 1))`,
  out: "['fct_opnames'] 6.1\n",
  terms: ["artefact"] },

{ id: "c-sort", s: "d4.2", title: "Sorteren op een veld",
  what: "<code>sorted(lijst, key=lambda r: r[\"veld\"], reverse=True)</code> sorteert dicts op één veld, hoogste eerst. <code>lambda r: ...</code> is een korte functie: \"geef voor r dit veld\". Met <code>[:3]</code> neem je de eerste drie.",
  sql: "<code>ORDER BY execution_time DESC LIMIT 3</code>.",
  code: `res = [{"m": "a", "t": 1.0}, {"m": "b", "t": 9.5}, {"m": "c", "t": 4.2}]
top = sorted(res, key=lambda r: r["t"], reverse=True)[:2]
print([(r["m"], r["t"]) for r in top])`,
  out: "[('b', 9.5), ('c', 4.2)]\n",
  fout: { text: "Dicts sorteren zonder key: Python weet niet waarop.", code: `sorted([{"t": 1}, {"t": 2}])`, err: "TypeError: '<' not supported between instances of 'dict' and 'dict'" },
  terms: [] },

/* ---------- d4.3 Afhankelijkheden, logging en rapporten ---------- */
{ id: "c-deps", s: "d4.3", title: "Afhankelijkheden: upstream en downstream",
  what: "<code>depends_on.nodes</code> zegt waar een node van afhangt (upstream). Downstream vind je andersom: zoek welke nodes jóu noemen. Voor alles erna (ook indirect) herhaal je dat met een lijst <code>te_doen</code> en een set <code>gezien</code>.",
  sql: "Wat <code>dbt ls -s model+</code> voor je uitrekent.",
  code: `nodes = {"s": [], "i": ["s"], "f": ["i"], "d": ["f", "i"]}
gezien, te_doen = set(), ["s"]
while te_doen:
    huidig = te_doen.pop()
    for k, ouders in nodes.items():
        if huidig in ouders and k not in gezien:
            gezien.add(k)
            te_doen.append(k)
print(sorted(gezien))`,
  out: "['d', 'f', 'i']\n",
  trace: { cols: ["stap", "huidig", "nieuw gevonden", "te_doen na stap"], rows: [["1", "s", "i", "[i]"], ["2", "i", "f, d", "[f, d]"], ["3", "d", "-", "[f]"], ["4", "f", "- (d al gezien)", "[]"]] },
  terms: ["set"] },

{ id: "c-logging", s: "d4.3", title: "logging in plaats van print",
  what: "In een script gebruik je <code>logging</code>: elk bericht krijgt een niveau (DEBUG &lt; INFO &lt; WARNING &lt; ERROR &lt; CRITICAL). Met <code>basicConfig(level=...)</code> kies je vanaf welk niveau je iets ziet. Gebruik <code>%s</code> in het bericht en geef de waarden los mee.",
  code: `import logging, io
uitvoer = io.StringIO()
logging.basicConfig(stream=uitvoer, level=logging.WARNING, format="%(levelname)s %(message)s", force=True)
log = logging.getLogger("rapport")
log.info("start")
log.warning("Model %s faalde", "fct_opnames")
print(uitvoer.getvalue().strip())`,
  out: "WARNING Model fct_opnames faalde\n",
  terms: [] },

/* ---------- d5.1 PySpark en Spark DataFrames ---------- */
{ id: "c-spark", s: "d5.1", title: "Spark DataFrame: verdeeld en lazy",
  what: "In een Databricks-notebook staat <code>spark</code> klaar. <code>spark.read.table(\"zorg.silver.opnames\")</code> geeft een Spark DataFrame. Dat is verdeeld over het cluster en <b>lazy</b>: <code>select</code>, <code>filter</code> en <code>join</code> bouwen een plan, en pas een actie (<code>count</code>, <code>display</code>, <code>write</code>) voert het uit.<br><br><code>df = spark.read.table(\"zorg.silver.opnames\")</code><br><code>lang = df.filter(F.col(\"ligduur\") &gt; 5)</code> → nog niets gedaan<br><code>lang.count()</code> → nu rekent Spark",
  sql: "Een Spark DataFrame is een query die nog moet draaien; <code>spark.sql(\"...\")</code> geeft er ook een.",
  terms: ["DataFrame", "lazy", "transformatie", "actie"] },

{ id: "c-sparkcols", s: "d5.1", title: "Kolommen in PySpark",
  what: "Kolommen maak je met <code>F.col(\"naam\")</code> (na <code>from pyspark.sql import functions as F</code>). Voorwaarden combineer je net als in pandas met <code>&amp;</code>, <code>|</code> en haakjes. DataFrames veranderen niet: <code>df = df.withColumn(\"jaar\", F.year(\"opname_datum\"))</code> geeft een nieuwe DataFrame, die je opnieuw opslaat.",
  sql: "<code>df.filter((F.col(\"afdeling\") == \"CARD\") &amp; (F.col(\"ligduur\") &gt; 5)).select(\"afdeling\", \"ligduur\")</code> is <code>SELECT afdeling, ligduur WHERE afdeling = 'CARD' AND ligduur &gt; 5</code>.",
  terms: ["DataFrame"] },

/* ---------- d5.2 Transformaties, joins en SQL vanuit Python ---------- */
{ id: "c-sparkjoin", s: "d5.2", title: "Groeperen, joinen en wegschrijven",
  what: "<code>df.groupBy(\"afdeling\").agg(F.avg(\"ligduur\").alias(\"gem\"))</code> rekent per groep.<br><code>opnames.join(afdelingen, on=\"afd_code\", how=\"left\")</code> koppelt.<br><code>F.when(voorwaarde, \"ja\").otherwise(\"nee\")</code> maakt een kolom op voorwaarde.<br><code>df.write.mode(\"overwrite\").saveAsTable(\"zorg.gold.x\")</code> schrijft weg. Laat Spark het zware werk doen; haal geen grote data naar Python met <code>collect()</code>.",
  sql: "groupBy = GROUP BY, join = JOIN, when/otherwise = CASE WHEN, saveAsTable met overwrite = CREATE OR REPLACE TABLE.",
  terms: ["DataFrame"] },

{ id: "c-sparksql", s: "d5.2", title: "SQL vanuit Python, veilig",
  what: "Maak van een DataFrame een tijdelijke view: <code>df.createOrReplaceTempView(\"opn\")</code>. Daarna geeft <code>spark.sql(\"SELECT ... FROM opn\")</code> weer een DataFrame. Waarden van buiten zet je als <b>parameter</b> in de query: <code>spark.sql(\"... WHERE jaar = :jaar\", args={\"jaar\": 2026})</code>. Gebruik geen f-string met invoer, want dan kan iemand SQL meegeven.",
  sql: "Je kunt SQL en Python mengen: SQL voor de query, Python voor de logica eromheen.",
  code: `def select_sql(tabel, kolommen):
    return f"SELECT {', '.join(kolommen)} FROM {tabel}"
print(select_sql("zorg.silver.opnames", ["afdeling", "ligduur"]))`,
  out: "SELECT afdeling, ligduur FROM zorg.silver.opnames\n",
  terms: [] },

/* ---------- d5.3 Databricks-API ---------- */
{ id: "c-api", s: "d5.3", title: "Een API-antwoord uitlezen",
  what: "De Databricks-API (en de SDK <code>databricks-sdk</code>) geeft JSON terug: in Python dicts en lists. Velden die (nog) niet bestaan laat de API vaak weg. Gebruik dus <code>.get()</code>, zoals bij <code>result_state</code> van een run die nog loopt.",
  code: `antwoord = {"runs": [
    {"run_id": 101, "state": {"result_state": "SUCCESS"}},
    {"run_id": 102, "state": {"result_state": "FAILED"}},
    {"run_id": 103, "state": {"life_cycle_state": "RUNNING"}},
]}
print([r["run_id"] for r in antwoord.get("runs", []) if r["state"].get("result_state") == "FAILED"])`,
  out: "[102]\n",
  fout: { text: "<code>[ ]</code> gebruiken op een veld dat ontbreekt bij een lopende run.", code: `run = {"run_id": 103, "state": {"life_cycle_state": "RUNNING"}}
print(run["state"]["result_state"])`, err: "KeyError: 'result_state'" },
  terms: ["API", "JSON"] },

{ id: "c-pages", s: "d5.3", title: "Pagina's en opnieuw proberen",
  what: "Lange lijsten komen in pagina's: blijf de volgende pagina ophalen zolang er een vervolgtoken is (<code>while</code>). Bij een tijdelijke fout probeer je het opnieuw, met steeds langer wachten (1, 2, 4 …) en een maximum aantal pogingen. Geheimen (tokens) komen uit secrets of omgevingsvariabelen, nooit uit de code.",
  code: `paginas = {None: {"items": [1, 2], "next": "p2"}, "p2": {"items": [3]}}
alles, token = [], None
while True:
    p = paginas[token]
    alles.extend(p["items"])
    token = p.get("next")
    if not token:
        break
print(alles, [1 * 2 ** i for i in range(4)])`,
  out: "[1, 2, 3] [1, 2, 4, 8]\n",
  terms: ["API", "token"] },

/* ---------- d6.1 Structuur, packages en omgevingen ---------- */
{ id: "c-struct", s: "d6.1", title: "Een script netjes opbouwen",
  what: "Zet code in functies, zet bovenaan de imports en onderaan <code>if __name__ == \"__main__\":</code>. Het blok onder die regel draait alleen als je het bestand direct start, niet als een ander bestand (of een test) het importeert. Instellingen die per omgeving verschillen, haal je uit omgevingsvariabelen.",
  code: `import os

def catalog():
    return os.environ.get("CATALOG", "dev")

def main():
    print("catalog:", catalog())

if __name__ == "__main__":
    main()`,
  out: "catalog: dev\n",
  terms: ["module", "package"] },

{ id: "c-venv", s: "d6.1", title: "venv en requirements.txt",
  what: "Een virtual environment geeft elk project eigen packages: <code>python -m venv .venv</code>, daarna activeren. In <code>requirements.txt</code> leg je vast wat het project nodig heeft (bijv. <code>pandas==2.2.3</code>); <code>pip install -r requirements.txt</code> installeert het, ook in CI. <code>.venv/</code> en <code>.env</code> horen in <code>.gitignore</code>.",
  sql: "Vergelijk met <code>packages.yml</code> plus <code>dbt deps</code> in dbt: vastleggen wat je nodig hebt en het met één commando installeren.",
  terms: ["venv", "package"] },

/* ---------- d6.2 Logging en testen met pytest ---------- */
{ id: "c-pytest", s: "d6.2", title: "Testen met pytest",
  what: "Een test is een functie die met <code>test_</code> begint, in een bestand <code>test_*.py</code>. Erin roep je je code aan en controleer je met <code>assert</code>. pytest vindt en draait ze allemaal. Test met verschillende invoeren, ook randgevallen zoals een lege lijst. Een verwachte fout test je met <code>pytest.raises</code>.",
  sql: "Zoals dbt-tests, maar dan voor je Python-functies.",
  code: `def tabelnaam(model, schema="silver"):
    return f"{schema}.{model}"

def test_tabelnaam():
    assert tabelnaam("opnames") == "silver.opnames"
    assert tabelnaam("x", "gold") == "gold.x"

test_tabelnaam()
print("alle asserts geslaagd")`,
  out: "alle asserts geslaagd\n",
  fout: { text: "Een assert die faalt, stopt met een AssertionError en je uitleg.", code: `assert 1 + 1 == 3, "rekenen gaat mis"`, err: "AssertionError: rekenen gaat mis" },
  terms: ["assert", "fixture"] },

{ id: "c-raise", s: "d6.2", title: "Zelf een fout geven: raise",
  what: "Is de invoer onbruikbaar, stop dan met een duidelijke fout: <code>raise ValueError(\"ontbreekt: schema\")</code>. Dat is beter dan doorgaan met halve data. De aanroeper (of een test) kan hem opvangen.",
  code: `def controleer(cfg):
    for k in ("schema", "materialized"):
        if k not in cfg:
            raise ValueError(f"ontbreekt: {k}")
    return True

try:
    controleer({"schema": "gold"})
except ValueError as e:
    print(e)`,
  out: "ontbreekt: materialized\n",
  terms: ["exception"] },

/* ---------- d6.3 API's, Git, scripts en snelheid ---------- */
{ id: "c-speed", s: "d6.3", title: "Snelheid: set, regel voor regel, blokken",
  what: "Opzoeken in een <b>set</b> is bijna direct; in een list moet Python alles langs. Zet een grote lijst dus één keer om met <code>set(...)</code>. Grote bestanden lees je regel voor regel (<code>for regel in f</code>). Een API die maximaal n ids per keer wil: knip de lijst in blokken.",
  code: `ids = list(range(1, 8))
print([ids[i:i + 3] for i in range(0, len(ids), 3)])
bekend = set(["stg_a", "stg_b"])
print("stg_c" in bekend)`,
  out: "[[1, 2, 3], [4, 5, 6], [7]]\nFalse\n",
  terms: ["set"] },

{ id: "c-requests", s: "d6.3", title: "API's aanroepen en Git",
  what: "Met de package <code>requests</code>: <code>r = requests.get(url, headers=..., timeout=10)</code>, dan <code>r.raise_for_status()</code> (stopt bij 4xx/5xx) en <code>r.json()</code> voor de data. Zonder timeout kan je script eindeloos wachten. In Git: kleine commits, nooit <code>.env</code> of tokens, en <code>argparse</code> voor opties, zodat je script herbruikbaar is (<code>python rapport.py --target target/</code>).",
  terms: ["API", "token"] }

]);

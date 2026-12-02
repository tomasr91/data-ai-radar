/* Python voor Analytics Engineers: onderwerp 3 (Python voor data) en 4 (Python voor dbt).
   dbt-artefacten zijn vereenvoudigd en fictief, maar volgen de echte structuur (docs.getdbt.com/reference/artifacts). */
Academy.addQuestions("py", [

/* ---------- d3.1 Bestanden: CSV, JSON en YAML ---------- */
{ id: "p3-01", s: "d3.1", t: "s", k: "", lv: 1,
  q: "Wat is het verschil tussen <code>json.loads</code> en <code>json.load</code>?",
  o: ["loads leest JSON uit een tekst; load leest uit een geopend bestand", "loads is de oude versie; load is de nieuwe en snellere variant", "loads maakt altijd een list van de JSON, load altijd een dict", "loads leest meerdere bestanden; load leest er één"],
  a: [0],
  w: ["Juist. De s staat voor string. Schrijven: dumps (tekst) en dump (bestand).", "Beide bestaan gewoon naast elkaar.", "Beide geven terug wat er in de JSON staat.", "Nee."],
  ex: "loads/dumps: tekst. load/dump: bestand." },

{ id: "p3-02", s: "d3.1", t: "c", k: "write", lv: 1,
  q: "Je krijgt de config van een model als JSON-tekst. Zet hem om naar een dict <code>cfg</code> en print de materialization.",
  start: `import json
tekst = '{"name": "fct_opnames", "config": {"materialized": "incremental", "schema": "gold"}}'
# jouw code
`,
  tests: [`assert isinstance(cfg, dict), "cfg moet een dict zijn (gebruik json.loads)"`,
          `assert OUT.strip() == "incremental", "Print alleen de materialization: incremental"`],
  must: [["json\\.loads\\(", "Gebruik json.loads om de tekst om te zetten."]],
  h: ["<code>json.loads(tekst)</code> geeft een dict.",
      "De materialization zit genest: eerst <code>\"config\"</code>, dan <code>\"materialized\"</code>.",
      "<code>cfg = json.loads(tekst)</code> en <code>print(cfg[\"config\"][\"materialized\"])</code>"],
  sol: `import json
tekst = '{"name": "fct_opnames", "config": {"materialized": "incremental", "schema": "gold"}}'
cfg = json.loads(tekst)
print(cfg["config"]["materialized"])`,
  ex: "json.loads maakt van JSON-tekst een dict; geneste waarden lees je met d[\"a\"][\"b\"].",
  x: "JSON-objecten worden dicts, JSON-arrays worden lists. Zo lees je ook dbt-artefacten en API-antwoorden." },

{ id: "p3-03", s: "d3.1", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>tel_afdeling(csv_tekst, afdeling)</code>: tel hoeveel rijen in de CSV bij die afdeling horen. Gebruik de module <code>csv</code>.",
  start: `import csv, io

def tel_afdeling(csv_tekst, afdeling):
    # tip: csv.DictReader(io.StringIO(csv_tekst))
    pass

voorbeeld = """opname_id,afdeling,ligduur
1,CARD,3
2,NEUR,8
3,CARD,6
"""
print(tel_afdeling(voorbeeld, "CARD"))`,
  tests: [`assert tel_afdeling("opname_id,afdeling,ligduur\\n1,CARD,3\\n2,NEUR,8\\n3,CARD,6\\n", "CARD") == 2, "In het voorbeeld zijn er 2 rijen CARD"`,
          `assert tel_afdeling("opname_id,afdeling\\n1,NEUR\\n", "CARD") == 0, "Geen CARD geeft 0"`,
          `assert tel_afdeling("afdeling,opname_id\\nCARD,1\\nCARD,2\\nCARD,3\\n", "CARD") == 3, "Werkt ook als de kolommen in een andere volgorde staan"`],
  must: [["csv\\.", "Gebruik de module csv (bijv. csv.DictReader)."]],
  h: ["<code>csv.DictReader</code> geeft per rij een dict met de kolomnamen uit de kopregel.",
      "Loop over <code>csv.DictReader(io.StringIO(csv_tekst))</code> en tel de rijen waar <code>rij[\"afdeling\"] == afdeling</code>.",
      "<code>return sum(1 for rij in csv.DictReader(io.StringIO(csv_tekst)) if rij[\"afdeling\"] == afdeling)</code>"],
  sol: `import csv, io

def tel_afdeling(csv_tekst, afdeling):
    n = 0
    for rij in csv.DictReader(io.StringIO(csv_tekst)):
        if rij["afdeling"] == afdeling:
            n += 1
    return n`,
  ex: "csv.DictReader leest elke rij als dict op kolomnaam, zodat de kolomvolgorde niet uitmaakt.",
  x: "Splitsen op komma's met <code>split(\",\")</code> gaat mis bij waarden met een komma tussen aanhalingstekens. De module csv regelt dat. io.StringIO laat tekst eruitzien als een bestand." },

{ id: "p3-04", s: "d3.1", t: "c", k: "write", lv: 2, pkgs: ["pyyaml"],
  q: "Schrijf <code>modelnamen(yml_tekst)</code> die de namen van alle modellen uit een dbt-<code>schema.yml</code> teruggeeft, als list.",
  start: `import yaml

def modelnamen(yml_tekst):
    # jouw code
    pass

voorbeeld = """
version: 2
models:
  - name: stg_opnames
    description: Opnames uit HiX
  - name: dim_afdeling
"""
print(modelnamen(voorbeeld))`,
  tests: [`assert modelnamen("version: 2\\nmodels:\\n  - name: stg_opnames\\n  - name: dim_afdeling\\n") == ["stg_opnames", "dim_afdeling"], "Verwacht ['stg_opnames', 'dim_afdeling']"`,
          `assert modelnamen("version: 2\\nmodels:\\n  - name: x\\n    columns:\\n      - name: kolom_a\\n") == ["x"], "Alleen modelnamen, geen kolomnamen"`],
  must: [["safe_load", "Gebruik yaml.safe_load."]],
  h: ["<code>yaml.safe_load(tekst)</code> geeft een dict; <code>models</code> is een list met dicts.",
      "Elke model-dict heeft een sleutel <code>name</code>.",
      "<code>data = yaml.safe_load(yml_tekst)</code> en <code>return [m[\"name\"] for m in data[\"models\"]]</code>"],
  sol: `import yaml

def modelnamen(yml_tekst):
    data = yaml.safe_load(yml_tekst)
    return [m["name"] for m in data["models"]]`,
  ex: "yaml.safe_load maakt van YAML dicts en lists, net als JSON.",
  x: "Een streepje in YAML (<code>- name: ...</code>) is een element van een list. Daarom is <code>data[\"models\"]</code> een list met dicts." },

{ id: "p3-05", s: "d3.1", t: "s", k: "", lv: 2,
  q: "Waarom gebruik je <code>yaml.safe_load</code> in plaats van <code>yaml.load</code> met een volledige loader?",
  o: ["safe_load maakt alleen gewone types en voert niets uit de YAML uit", "safe_load is sneller omdat hij commentaarregels overslaat", "load kan geen geneste YAML lezen", "safe_load controleert ook of de dbt-YAML aan het schema van dbt voldoet"],
  a: [0],
  w: ["Juist. Met een volledige loader kan YAML van buitenaf objecten laten maken: een risico.", "Snelheid is niet het verschil.", "Beide lezen geneste YAML.", "PyYAML kent dbt niet."],
  ex: "Lees YAML altijd met safe_load." },

{ id: "p3-06", s: "d3.1", t: "s", k: "", lv: 1,
  q: "Wat is het voordeel van <code>with open(\"x.json\") as f:</code>?",
  o: ["Het bestand wordt vanzelf gesloten, ook als er een fout optreedt", "Het bestand wordt in het geheugen gecachet voor later gebruik", "Het bestand wordt automatisch als JSON gelezen", "Andere programma's kunnen het bestand dan niet meer openen"],
  a: [0],
  w: ["Juist.", "Nee.", "Lezen als JSON doe je zelf met json.load(f).", "Nee."],
  ex: "with open(...) sluit het bestand altijd netjes." },

{ id: "p3-07", s: "d3.1", t: "c", k: "write", lv: 2,
  q: "Schrijf de dict <code>samenvatting</code> als JSON naar het bestand <code>samenvatting.json</code> (met inspringing 2). Lees het daarna terug in <code>terug</code>.",
  start: `import json
samenvatting = {"geslaagd": 41, "gefaald": 2, "overgeslagen": 3}
# schrijven

# terug lezen
terug = ____
print(terug)`,
  tests: [`import json\nassert json.load(open("samenvatting.json")) == {"geslaagd": 41, "gefaald": 2, "overgeslagen": 3}, "samenvatting.json moet de samenvatting bevatten"`,
          `assert terug == samenvatting, "terug moet gelijk zijn aan samenvatting (lees het bestand terug)"`,
          `assert "\\n  " in open("samenvatting.json").read(), "Gebruik indent=2, zodat het bestand leesbaar is"`],
  must: [["json\\.dump\\(", "Schrijf met json.dump(..., f)."], ["json\\.load\\(", "Lees terug met json.load(f)."]],
  h: ["Schrijven: <code>with open(\"samenvatting.json\", \"w\") as f:</code>",
      "Daarin <code>json.dump(samenvatting, f, indent=2)</code>. Lezen gaat met <code>\"r\"</code> (of zonder tweede argument) en <code>json.load(f)</code>.",
      "<code>with open(\"samenvatting.json\") as f: terug = json.load(f)</code>"],
  sol: `import json
samenvatting = {"geslaagd": 41, "gefaald": 2, "overgeslagen": 3}
with open("samenvatting.json", "w") as f:
    json.dump(samenvatting, f, indent=2)
with open("samenvatting.json") as f:
    terug = json.load(f)
print(terug)`,
  ex: "Schrijven: open(..., \"w\") + json.dump; lezen: open(...) + json.load.",
  x: "\"w\" maakt het bestand (opnieuw) aan. indent=2 maakt het leesbaar voor mensen, bijvoorbeeld als bijlage bij een rapport." },

/* ---------- d3.2 pandas: filteren en groeperen ---------- */
{ id: "p3-08", s: "d3.2", t: "s", k: "", lv: 1,
  q: "Wat is een pandas DataFrame?",
  o: ["Een tabel in het geheugen van je eigen machine", "Een verbinding met een database die query's doorstuurt", "Een verdeelde tabel over een cluster, zoals een DataFrame in Spark", "Een bestand op schijf in het formaat Parquet"],
  a: [0],
  w: ["Juist. Eén kolom is een Series.", "pandas haalt data op en houdt die zelf in het geheugen.", "Dat is een Spark DataFrame.", "pandas kan Parquet lezen, maar een DataFrame is de tabel in het geheugen."],
  ex: "pandas: één machine, in het geheugen. Spark: verdeeld over een cluster." },

{ id: "p3-09", s: "d3.2", t: "c", k: "write", lv: 2, pkgs: ["pandas"],
  q: "Maak een DataFrame <code>lang</code> met alleen de opnames met een ligduur van meer dan 5 dagen.",
  start: `import pandas as pd
df = pd.DataFrame({
    "opname_id": [1, 2, 3, 4],
    "afdeling": ["CARD", "NEUR", "CARD", "ORTH"],
    "ligduur": [3, 8, 6, 5],
})
lang = ____
print(lang)`,
  tests: [`assert list(lang["opname_id"]) == [2, 3], "Alleen opname 2 (8 dagen) en 3 (6 dagen); 5 is niet méér dan 5"`],
  must: [["df\\[\\s*df\\[[\"']ligduur[\"']\\]\\s*>\\s*5\\s*\\]|query\\(", "Filter met een voorwaarde: df[df[\"ligduur\"] > 5]"]],
  h: ["Een filter in pandas: <code>df[voorwaarde]</code>.",
      "De voorwaarde is een kolom die je vergelijkt: <code>df[\"ligduur\"] &gt; 5</code>.",
      "<code>lang = df[df[\"ligduur\"] &gt; 5]</code>"],
  sol: `import pandas as pd
df = pd.DataFrame({
    "opname_id": [1, 2, 3, 4],
    "afdeling": ["CARD", "NEUR", "CARD", "ORTH"],
    "ligduur": [3, 8, 6, 5],
})
lang = df[df["ligduur"] > 5]
print(lang)`,
  ex: "Filteren: df[df[\"kolom\"] > waarde]. Het binnenste deel geeft per rij True of False.",
  x: "<code>df[\"ligduur\"] &gt; 5</code> is een Series met True/False; df[...] houdt alleen de rijen met True. Dat is dezelfde gedachte als WHERE in SQL." },

{ id: "p3-10", s: "d3.2", t: "c", k: "write", lv: 2, pkgs: ["pandas"],
  q: "Schrijf <code>opnames_per_afdeling(df)</code> die per afdeling het aantal rijen teruggeeft als dict, bijvoorbeeld <code>{\"CARD\": 2, \"NEUR\": 1}</code>.",
  start: `import pandas as pd

def opnames_per_afdeling(df):
    # jouw code
    pass

df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
print(opnames_per_afdeling(df))`,
  tests: [`import pandas as pd\nassert opnames_per_afdeling(pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"]})) == {"CARD": 2, "NEUR": 1}, "Verwacht {'CARD': 2, 'NEUR': 1}"`,
          `import pandas as pd\nassert opnames_per_afdeling(pd.DataFrame({"afdeling": ["ORTH"]})) == {"ORTH": 1}, "Eén rij ORTH geeft {'ORTH': 1}"`],
  must: [["groupby|value_counts", "Laat pandas tellen met groupby (of value_counts)."]],
  h: ["Groeperen: <code>df.groupby(\"afdeling\")</code>.",
      "<code>.size()</code> telt rijen per groep; <code>.to_dict()</code> maakt er een dict van.",
      "<code>return df.groupby(\"afdeling\").size().to_dict()</code>"],
  sol: `import pandas as pd

def opnames_per_afdeling(df):
    return df.groupby("afdeling").size().to_dict()`,
  ex: "Tellen per groep: df.groupby(kolom).size().",
  x: "Het lijkt op <code>SELECT afdeling, count(*) ... GROUP BY afdeling</code>. <code>df[\"afdeling\"].value_counts()</code> kan ook." },

{ id: "p3-11", s: "d3.2", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR"], "ligduur": [3, 8]})
print(type(df["afdeling"]).__name__, type(df[["afdeling"]]).__name__)`,
  out: "Series DataFrame\n",
  o: ["<code>Series DataFrame</code>", "<code>DataFrame DataFrame</code>", "<code>Series Series</code>", "<code>list DataFrame</code>"],
  a: [0],
  w: ["Juist. Eén naam geeft een kolom (Series); een list met namen een tabel.", "Met één naam (zonder extra haken) krijg je een Series.", "Met een list van namen krijg je een DataFrame, ook bij één naam.", "pandas geeft geen gewone list."],
  ex: "df[\"a\"] is een Series; df[[\"a\"]] is een DataFrame met één kolom." },

{ id: "p3-12", s: "d3.2", t: "c", k: "fill", lv: 2, pkgs: ["pandas"],
  q: "Vul de ____ in zodat <code>gem</code> de gemiddelde ligduur per afdeling bevat.",
  start: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
gem = df.groupby("afdeling")["ligduur"].____()
print(gem)`,
  tests: [`assert abs(gem["CARD"] - 4.5) < 1e-9 and abs(gem["NEUR"] - 8) < 1e-9, "CARD moet 4.5 zijn en NEUR 8"`],
  h: ["Na groupby kies je een kolom en een berekening.",
      "Gemiddelde heet in pandas zoals in het Engels.",
      "<code>.mean()</code>"],
  sol: `import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
gem = df.groupby("afdeling")["ligduur"].mean()
print(gem)`,
  ex: "groupby(kolom)[andere_kolom].mean() = gemiddelde per groep.",
  x: "Andere berekeningen: <code>sum()</code>, <code>max()</code>, <code>count()</code>, of meerdere tegelijk met <code>.agg([\"mean\", \"max\"])</code>." },

{ id: "p3-13", s: "d3.2", t: "s", k: "", lv: 2,
  q: "Hoe filter je op afdeling CARD én ligduur boven 5?",
  o: ["<code>df[(df[\"afdeling\"] == \"CARD\") &amp; (df[\"ligduur\"] &gt; 5)]</code>", "<code>df[df[\"afdeling\"] == \"CARD\" and df[\"ligduur\"] &gt; 5]</code>", "<code>df[df[\"afdeling\"] == \"CARD\" &amp; df[\"ligduur\"] &gt; 5]</code>", "<code>df.where(\"afdeling = 'CARD' AND ligduur &gt; 5\")</code>"],
  a: [0],
  w: ["Juist. &amp; met haakjes om elke voorwaarde.", "and werkt niet op hele kolommen: ValueError.", "Zonder haakjes gaat &amp; eerst en klopt de volgorde niet.", "where werkt anders en neemt geen SQL-tekst."],
  ex: "In pandas combineer je voorwaarden met & en |, met haakjes eromheen." },

{ id: "p3-14", s: "d3.2", t: "s", k: "case", lv: 2,
  q: "Je wilt een tabel van 300 miljoen rijen uit silver analyseren. Wat past het best?",
  o: ["In Databricks aggregeren en alleen het kleine resultaat naar pandas halen", "Alles met toPandas() naar je notebook halen en in pandas groeperen", "De tabel als CSV downloaden en lokaal met pandas openen", "Per afdeling een aparte pandas-DataFrame maken en die daarna samenvoegen tot één tabel"],
  a: [0],
  w: ["Juist. pandas is voor wat in het geheugen van één machine past.", "Dan moet alles in het geheugen van één machine: traag of geheugenfout.", "Groot, traag, en data die buiten het platform belandt.", "Lost het geheugenprobleem niet op."],
  ex: "Groot: Spark/SQL laten rekenen. Klein resultaat: pandas mag." },

/* ---------- d3.3 Joins, lege waarden, types en datums ---------- */
{ id: "p3-15", s: "d3.3", t: "c", k: "write", lv: 2, pkgs: ["pandas"],
  q: "Schrijf <code>met_afdeling(opnames, afdelingen)</code> die de naam van de afdeling toevoegt via <code>afd_code</code>. Alle opnames moeten blijven, ook met een onbekende code.",
  start: `import pandas as pd

def met_afdeling(opnames, afdelingen):
    # jouw code
    pass

opnames = pd.DataFrame({"opname_id": [1, 2, 3], "afd_code": ["CARD", "NEUR", "XXX"]})
afdelingen = pd.DataFrame({"afd_code": ["CARD", "NEUR"], "afd_naam": ["Cardiologie", "Neurologie"]})
print(met_afdeling(opnames, afdelingen))`,
  tests: [`import pandas as pd\no = pd.DataFrame({"opname_id": [1, 2, 3], "afd_code": ["CARD", "NEUR", "XXX"]})\na = pd.DataFrame({"afd_code": ["CARD", "NEUR"], "afd_naam": ["Cardiologie", "Neurologie"]})\nr = met_afdeling(o, a)\nassert len(r) == 3, "Alle 3 opnames moeten blijven (ook XXX): gebruik een left join"`,
          `import pandas as pd\no = pd.DataFrame({"opname_id": [1, 3], "afd_code": ["CARD", "XXX"]})\na = pd.DataFrame({"afd_code": ["CARD"], "afd_naam": ["Cardiologie"]})\nr = met_afdeling(o, a).set_index("opname_id")\nassert r.loc[1, "afd_naam"] == "Cardiologie" and pd.isna(r.loc[3, "afd_naam"]), "Opname 1 krijgt Cardiologie; opname 3 (XXX) blijft leeg"`],
  must: [["merge\\(", "Gebruik merge om de tabellen te koppelen."]],
  h: ["Koppelen in pandas: <code>links.merge(rechts, on=\"kolom\", how=...)</code>.",
      "Alle rijen links houden is een left join.",
      "<code>return opnames.merge(afdelingen, on=\"afd_code\", how=\"left\")</code>"],
  sol: `import pandas as pd

def met_afdeling(opnames, afdelingen):
    return opnames.merge(afdelingen, on="afd_code", how="left")`,
  ex: "merge(..., how=\"left\") houdt alle rijen links; zonder match krijg je NaN.",
  x: "De standaard is <code>how=\"inner\"</code>: dan was opname 3 stil verdwenen. Bij datakwaliteit wil je die juist zien." },

{ id: "p3-16", s: "d3.3", t: "s", k: "", lv: 2,
  q: "Je merge zonder <code>how</code> geeft minder rijen dan je opnames-tabel. Waarom?",
  o: ["De standaard is een inner join: opnames zonder match vallen weg", "merge haalt standaard dubbele rijen weg", "merge pakt standaard alleen de eerste 1000 rijen", "De kolomnamen zijn hoofdlettergevoelig, dus pandas slaat rijen over"],
  a: [0],
  w: ["Juist. Gebruik how=\"left\" en controleer daarna op lege waarden.", "merge ontdubbelt niet; het kan juist rijen verdubbelen bij dubbele sleutels.", "Er is geen limiet.", "Dan zou je een fout krijgen, geen minder rijen."],
  ex: "merge is standaard inner; kies bewust left als alle rijen moeten blijven." },

{ id: "p3-17", s: "d3.3", t: "c", k: "write", lv: 2, pkgs: ["pandas"],
  q: "Schrijf <code>vul_aan(df)</code>: lege waarden in <code>afdeling</code> worden <code>\"onbekend\"</code>. Geef de aangepaste DataFrame terug; andere kolommen blijven gelijk.",
  start: `import pandas as pd

def vul_aan(df):
    # jouw code
    pass

df = pd.DataFrame({"opname_id": [1, 2, 3], "afdeling": ["CARD", None, "NEUR"]})
print(vul_aan(df))`,
  tests: [`import pandas as pd\nr = vul_aan(pd.DataFrame({"opname_id": [1, 2, 3], "afdeling": ["CARD", None, "NEUR"]}))\nassert list(r["afdeling"]) == ["CARD", "onbekend", "NEUR"], "De lege afdeling moet 'onbekend' worden"`,
          `import pandas as pd\nr = vul_aan(pd.DataFrame({"opname_id": [7], "afdeling": [None]}))\nassert list(r["opname_id"]) == [7], "Andere kolommen blijven gelijk"`],
  must: [["fillna\\(", "Gebruik fillna."]],
  h: ["Lege waarden vul je met <code>fillna</code>.",
      "Doe het alleen voor de kolom afdeling: <code>df[\"afdeling\"].fillna(...)</code>, en zet het resultaat terug in de kolom.",
      "<code>df = df.copy()</code>, <code>df[\"afdeling\"] = df[\"afdeling\"].fillna(\"onbekend\")</code>, <code>return df</code>"],
  sol: `import pandas as pd

def vul_aan(df):
    df = df.copy()
    df["afdeling"] = df["afdeling"].fillna("onbekend")
    return df`,
  ex: "fillna vult lege waarden; zet het resultaat terug in de kolom.",
  x: "<code>df.copy()</code> voorkomt dat je de DataFrame van de aanroeper aanpast. Tel lege waarden vooraf met <code>df.isna().sum()</code>, zodat je weet hoeveel je invult." },

{ id: "p3-18", s: "d3.3", t: "s", k: "", lv: 1,
  q: "Wat geeft <code>df.isna().sum()</code>?",
  o: ["Per kolom het aantal lege waarden", "Het totaal van alle getallen in de tabel", "De rijen die helemaal leeg zijn", "True als de tabel lege waarden bevat"],
  a: [0],
  w: ["Juist. isna geeft True/False per cel; sum telt de True's per kolom.", "Dat is df.sum().", "Daarvoor filter je met isna().all(axis=1).", "Dat zou df.isna().any().any() zijn."],
  ex: "isna().sum() = aantal lege waarden per kolom: de snelste datakwaliteitscheck." },

{ id: "p3-19", s: "d3.3", t: "c", k: "write", lv: 3, pkgs: ["pandas"],
  q: "Schrijf <code>per_maand(df)</code>: zet de tekstkolom <code>datum</code> (zoals <code>2026-11-03</code>) om naar een datum en geef het aantal opnames per maandnummer terug als dict, bijvoorbeeld <code>{11: 2, 12: 1}</code>.",
  start: `import pandas as pd

def per_maand(df):
    # jouw code
    pass

df = pd.DataFrame({"datum": ["2026-11-03", "2026-11-28", "2026-12-01"]})
print(per_maand(df))`,
  tests: [`import pandas as pd\nassert per_maand(pd.DataFrame({"datum": ["2026-11-03", "2026-11-28", "2026-12-01"]})) == {11: 2, 12: 1}, "Verwacht {11: 2, 12: 1}"`,
          `import pandas as pd\nassert per_maand(pd.DataFrame({"datum": ["2026-01-31"]})) == {1: 1}, "Eén opname in januari geeft {1: 1}"`],
  must: [["to_datetime", "Zet de tekst om met pd.to_datetime."]],
  not: [["\\[5:7\\]|split\\([\"']-", "Knip niet zelf in de tekst; laat pandas de datum lezen."]],
  h: ["<code>pd.to_datetime(df[\"datum\"])</code> maakt er echte datums van.",
      "Van een datumkolom haal je de maand met <code>.dt.month</code>; tel daarna per maand.",
      "<code>maanden = pd.to_datetime(df[\"datum\"]).dt.month</code> en <code>return maanden.value_counts().sort_index().to_dict()</code>"],
  sol: `import pandas as pd

def per_maand(df):
    maanden = pd.to_datetime(df["datum"]).dt.month
    return {int(k): int(v) for k, v in maanden.value_counts().sort_index().items()}`,
  ex: "pd.to_datetime maakt datums; .dt.month, .dt.year en .dt.day halen delen eruit.",
  x: "Met echte datums kun je ook rekenen (verschil in dagen, per week groeperen). Zelf knippen in tekst breekt zodra een bron een ander formaat levert." },

{ id: "p3-20", s: "d3.3", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `import pandas as pd
rijen = pd.Series(["3", "10", "2"])
print(rijen.max())`,
  out: "3\n",
  o: ["<code>3</code>", "<code>10</code>", "<code>2</code>", "Een TypeError"],
  a: [0],
  w: ["Juist. Het is tekst, en als tekst is \"3\" groter dan \"10\" (3 &gt; 1).", "Dat klopt pas na <code>.astype(int)</code>.", "\"2\" is als tekst kleiner dan \"3\".", "Tekst vergelijken mag gewoon."],
  ex: "Getallen als tekst sorteren alfabetisch; zet ze eerst om met astype(int) of pd.to_numeric." },

/* ---------- d4.1 manifest.json en modelmetadata ---------- */
{ id: "p4-01", s: "d4.1", t: "s", k: "", lv: 1,
  q: "Wat staat er in <code>target/manifest.json</code> van dbt?",
  o: ["Een beschrijving van het hele project: modellen, tests, configs en afhankelijkheden", "Alleen de resultaten en looptijden van de laatste run, per model en per test", "De gecompileerde SQL van één model", "De inloggegevens voor het dataplatform"],
  a: [0],
  w: ["Juist.", "Dat is run_results.json.", "Die staat in target/compiled.", "Die staan in profiles.yml (en horen nooit in Git)."],
  ex: "manifest.json = wat er ís (het project); run_results.json = wat er gebeurde (de run)." },

{ id: "p4-02", s: "d4.1", t: "c", k: "write", lv: 1,
  q: "Lees uit deze (vereenvoudigde) node de materialization en print die.",
  start: `node = {
    "resource_type": "model",
    "name": "fct_opnames",
    "config": {"materialized": "incremental", "unique_key": "opname_id"},
}
# jouw code
`,
  tests: [`assert OUT.strip() == "incremental", "Print incremental"`],
  not: [["print\\([\"']incremental", "Lees de waarde uit node; typ hem niet zelf."]],
  h: ["De materialization staat in <code>config</code>.",
      "Twee stappen diep: <code>node[\"config\"]</code> en daarin <code>\"materialized\"</code>.",
      "<code>print(node[\"config\"][\"materialized\"])</code>"],
  sol: `node = {
    "resource_type": "model",
    "name": "fct_opnames",
    "config": {"materialized": "incremental", "unique_key": "opname_id"},
}
print(node["config"]["materialized"])`,
  ex: "Geneste dicts lees je stap voor stap: d[\"a\"][\"b\"].",
  x: "In het echte manifest staat dit onder <code>nodes[\"model.&lt;project&gt;.fct_opnames\"]</code>. Kan een sleutel ontbreken, gebruik dan <code>.get()</code>." },

{ id: "p4-03", s: "d4.1", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>modellen(manifest)</code> die de namen van alle nodes met <code>resource_type</code> <code>model</code> teruggeeft, alfabetisch gesorteerd.",
  start: `def modellen(manifest):
    # jouw code
    pass

manifest = {"nodes": {
    "model.zorg.stg_opnames": {"resource_type": "model", "name": "stg_opnames"},
    "test.zorg.not_null_stg_opnames_id": {"resource_type": "test", "name": "not_null_stg_opnames_id"},
    "model.zorg.dim_afdeling": {"resource_type": "model", "name": "dim_afdeling"},
    "seed.zorg.afdelingscodes": {"resource_type": "seed", "name": "afdelingscodes"},
}}
print(modellen(manifest))`,
  tests: [`m = {"nodes": {"model.p.b": {"resource_type": "model", "name": "b"}, "test.p.t": {"resource_type": "test", "name": "t"}, "model.p.a": {"resource_type": "model", "name": "a"}}}\nassert modellen(m) == ["a", "b"], "Alleen modellen, gesorteerd: ['a', 'b']"`,
          `assert modellen({"nodes": {}}) == [], "Geen nodes geeft een lege lijst"`,
          `assert modellen({"nodes": {"seed.p.s": {"resource_type": "seed", "name": "s"}}}) == [], "Seeds tellen niet mee"`],
  h: ["De nodes staan in <code>manifest[\"nodes\"]</code>, een dict. Je hebt alleen de waarden nodig: <code>.values()</code>.",
      "Houd de nodes waarvan <code>n[\"resource_type\"] == \"model\"</code>, pak <code>n[\"name\"]</code>, en sorteer met <code>sorted()</code>.",
      "<code>return sorted(n[\"name\"] for n in manifest[\"nodes\"].values() if n[\"resource_type\"] == \"model\")</code>"],
  sol: `def modellen(manifest):
    return sorted(n["name"] for n in manifest["nodes"].values() if n["resource_type"] == "model")`,
  ex: "Over de waarden van een dict lopen: .values(); filteren op resource_type.",
  x: "nodes bevat modellen, tests, seeds en snapshots door elkaar; resource_type zegt wat het is." },

{ id: "p4-04", s: "d4.1", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>materializations(manifest)</code> die per model de materialization geeft: dict naam → materialized. Alleen modellen.",
  start: `def materializations(manifest):
    # jouw code
    pass
`,
  tests: [`m = {"nodes": {"model.p.a": {"resource_type": "model", "name": "a", "config": {"materialized": "view"}}, "model.p.b": {"resource_type": "model", "name": "b", "config": {"materialized": "table"}}, "test.p.t": {"resource_type": "test", "name": "t", "config": {"materialized": "test"}}}}\nassert materializations(m) == {"a": "view", "b": "table"}, "Verwacht {'a': 'view', 'b': 'table'} (tests niet)"`],
  h: ["Loop over <code>manifest[\"nodes\"].values()</code> en sla niet-modellen over.",
      "Sleutel: <code>n[\"name\"]</code>; waarde: <code>n[\"config\"][\"materialized\"]</code>.",
      "<code>return {n[\"name\"]: n[\"config\"][\"materialized\"] for n in manifest[\"nodes\"].values() if n[\"resource_type\"] == \"model\"}</code>"],
  sol: `def materializations(manifest):
    return {
        n["name"]: n["config"]["materialized"]
        for n in manifest["nodes"].values()
        if n["resource_type"] == "model"
    }`,
  ex: "Dict-comprehension met filter: {k: v for n in ... if ...}.",
  x: "Met zo'n overzicht zie je snel welke grote modellen nog als view draaien, of welke incremental zijn." },

{ id: "p4-05", s: "d4.1", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `uid = "model.zorg.fct_opnames"
soort, project, naam = uid.split(".")
print(soort, naam)`,
  out: "model fct_opnames\n",
  o: ["<code>model fct_opnames</code>", "<code>model.zorg fct_opnames</code>", "Een ValueError: te veel waarden om uit te pakken", "<code>zorg fct_opnames</code>"],
  a: [0],
  w: ["Juist. split geeft 3 delen; die gaan naar 3 namen.", "split knipt op elke punt.", "Er zijn precies 3 delen en 3 namen.", "soort is het eerste deel: model."],
  ex: "a, b, c = lijst pakt een list van drie uit in drie variabelen." },

{ id: "p4-06", s: "d4.1", t: "c", k: "write", lv: 3,
  q: "Documentatie-check: schrijf <code>zonder_beschrijving(manifest)</code> die de namen van modellen geeft met een lege of ontbrekende <code>description</code>, gesorteerd.",
  start: `def zonder_beschrijving(manifest):
    # jouw code
    pass
`,
  tests: [`m = {"nodes": {"model.p.a": {"resource_type": "model", "name": "a", "description": "Opnames"}, "model.p.b": {"resource_type": "model", "name": "b", "description": ""}, "model.p.c": {"resource_type": "model", "name": "c"}, "test.p.t": {"resource_type": "test", "name": "t", "description": ""}}}\nassert zonder_beschrijving(m) == ["b", "c"], "b (leeg) en c (ontbreekt) hebben geen beschrijving; tests tellen niet"`,
          `m = {"nodes": {"model.p.x": {"resource_type": "model", "name": "x", "description": "   "}}}\nassert zonder_beschrijving(m) == ["x"], "Alleen spaties telt ook als leeg"`],
  h: ["Een sleutel die kan ontbreken lees je met <code>.get(\"description\", \"\")</code>.",
      "Leeg of alleen spaties: <code>not tekst.strip()</code> is dan True.",
      "<code>return sorted(n[\"name\"] for n in manifest[\"nodes\"].values() if n[\"resource_type\"] == \"model\" and not n.get(\"description\", \"\").strip())</code>"],
  sol: `def zonder_beschrijving(manifest):
    uit = []
    for n in manifest["nodes"].values():
        if n["resource_type"] != "model":
            continue
        if not n.get("description", "").strip():
            uit.append(n["name"])
    return sorted(uit)`,
  ex: "Ontbrekend én leeg tegelijk afvangen: not d.get(k, \"\").strip().",
  x: "Lege tekst is in Python 'falsy': <code>not \"\"</code> is True. Zo'n check kun je in CI draaien zodat nieuwe modellen altijd een beschrijving krijgen." },

{ id: "p4-07", s: "d4.1", t: "s", k: "case", lv: 2,
  q: "Je wilt een overzicht van alle modellen met hun tags en eigenaar, zonder iets te draaien op het platform. Welk artefact lees je?",
  o: ["<code>manifest.json</code>, na <code>dbt parse</code>", "<code>run_results.json</code>, na <code>dbt run</code>", "<code>catalog.json</code>, na <code>dbt test</code>", "<code>sources.json</code>, na <code>dbt build</code>"],
  a: [0],
  w: ["Juist. dbt parse maakt het manifest zonder query's te draaien.", "Dat bevat uitkomsten van een run, geen tags of eigenaren.", "catalog.json komt van dbt docs generate en gaat over kolommen in het platform.", "sources.json komt van dbt source freshness."],
  ex: "Metadata over het project: manifest.json (dbt parse is genoeg)." },

/* ---------- d4.2 run_results.json en testresultaten ---------- */
{ id: "p4-08", s: "d4.2", t: "c", k: "write", lv: 1,
  q: "Schrijf <code>aantal_fouten(run_results)</code> die telt hoeveel resultaten status <code>error</code> hebben.",
  start: `def aantal_fouten(run_results):
    # jouw code
    pass

rr = {"results": [
    {"unique_id": "model.zorg.stg_opnames", "status": "success"},
    {"unique_id": "model.zorg.fct_opnames", "status": "error"},
    {"unique_id": "model.zorg.dim_bed", "status": "skipped"},
]}
print(aantal_fouten(rr))`,
  tests: [`assert aantal_fouten({"results": [{"status": "success"}, {"status": "error"}, {"status": "skipped"}]}) == 1, "Eén error"`,
          `assert aantal_fouten({"results": []}) == 0, "Geen resultaten geeft 0"`,
          `assert aantal_fouten({"results": [{"status": "error"}, {"status": "error"}]}) == 2, "Twee errors geeft 2"`],
  h: ["De resultaten staan in de list <code>run_results[\"results\"]</code>.",
      "Tel de elementen waarvoor <code>r[\"status\"] == \"error\"</code>.",
      "<code>return sum(1 for r in run_results[\"results\"] if r[\"status\"] == \"error\")</code>"],
  sol: `def aantal_fouten(run_results):
    n = 0
    for r in run_results["results"]:
        if r["status"] == "error":
            n += 1
    return n`,
  ex: "run_results.json heeft een list results; elke rij heeft een status.",
  x: "Dit is stap 1 van een Run Analyzer: eerst tellen, daarna laten zien wélke modellen faalden." },

{ id: "p4-09", s: "d4.2", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>mislukte_modellen(run_results)</code>: de namen (laatste deel van de unique_id) van <b>modellen</b> met status <code>error</code>, gesorteerd. Tests tellen niet mee.",
  start: `def mislukte_modellen(run_results):
    # jouw code
    pass
`,
  tests: [`rr = {"results": [{"unique_id": "model.zorg.fct_opnames", "status": "error"}, {"unique_id": "test.zorg.unique_x", "status": "error"}, {"unique_id": "model.zorg.dim_a", "status": "error"}, {"unique_id": "model.zorg.stg_b", "status": "success"}]}\nassert mislukte_modellen(rr) == ["dim_a", "fct_opnames"], "Verwacht ['dim_a', 'fct_opnames']: alleen modellen, alleen error, gesorteerd"`,
          `assert mislukte_modellen({"results": [{"unique_id": "model.zorg.x", "status": "skipped"}]}) == [], "skipped is geen error"`],
  h: ["Of iets een model is, zie je aan het begin van de unique_id: <code>uid.startswith(\"model.\")</code>.",
      "De naam is het laatste deel: <code>uid.split(\".\")[-1]</code>.",
      "<code>return sorted(r[\"unique_id\"].split(\".\")[-1] for r in run_results[\"results\"] if r[\"unique_id\"].startswith(\"model.\") and r[\"status\"] == \"error\")</code>"],
  sol: `def mislukte_modellen(run_results):
    namen = []
    for r in run_results["results"]:
        uid = r["unique_id"]
        if uid.startswith("model.") and r["status"] == "error":
            namen.append(uid.split(".")[-1])
    return sorted(namen)`,
  ex: "Soort en naam uit de unique_id: startswith(\"model.\") en split(\".\")[-1].",
  x: "Een gefaalde test heeft status <code>fail</code> (of <code>error</code> als de test zelf niet kon draaien). Daarom filter je op het type in de unique_id." },

{ id: "p4-10", s: "d4.2", t: "s", k: "", lv: 2,
  q: "Welke statussen kan een <b>test</b> in run_results.json hebben?",
  o: ["<code>pass</code>, <code>fail</code>, <code>warn</code> en <code>error</code>", "<code>success</code>, <code>error</code> en <code>skipped</code>", "Alleen <code>true</code> of <code>false</code>", "<code>green</code>, <code>orange</code> en <code>red</code>"],
  a: [0],
  w: ["Juist. warn als de test faalt met severity warn; error als hij niet kon draaien.", "Dat zijn de statussen van modellen.", "Het zijn teksten, geen booleans.", "Nee."],
  ex: "Modellen: success/error/skipped. Tests: pass/fail/warn/error." },

{ id: "p4-11", s: "d4.2", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>totale_tijd(run_results)</code>: de som van alle <code>execution_time</code>, afgerond op 1 decimaal.",
  start: `def totale_tijd(run_results):
    # jouw code
    pass
`,
  tests: [`assert totale_tijd({"results": [{"execution_time": 1.25}, {"execution_time": 2.5}, {"execution_time": 0.3}]}) == 4.0 or totale_tijd({"results": [{"execution_time": 1.25}, {"execution_time": 2.5}, {"execution_time": 0.3}]}) == 4.1, "1.25 + 2.5 + 0.3 = 4.05, afgerond 4.0 of 4.1"`,
          `assert totale_tijd({"results": [{"execution_time": 12.34}]}) == 12.3, "12.34 wordt 12.3"`,
          `assert totale_tijd({"results": []}) == 0, "Geen resultaten: 0"`],
  must: [["round\\(", "Rond af met round(..., 1)."]],
  h: ["Tel met <code>sum(...)</code> over alle resultaten.",
      "<code>sum(r[\"execution_time\"] for r in run_results[\"results\"])</code>",
      "Zet er <code>round(..., 1)</code> omheen en geef het terug."],
  sol: `def totale_tijd(run_results):
    return round(sum(r["execution_time"] for r in run_results["results"]), 1)`,
  ex: "sum() over een generator telt op; round(x, 1) rondt af op één decimaal.",
  x: "Let op: de som van looptijden is niet de doorlooptijd als modellen parallel draaien (threads). Die staat apart in <code>elapsed_time</code>." },

{ id: "p4-12", s: "d4.2", t: "c", k: "write", lv: 3,
  q: "Schrijf <code>traagste(run_results, n=3)</code>: een list met tuples <code>(naam, tijd)</code> van de n traagste resultaten, traagste eerst. Naam = laatste deel van de unique_id.",
  start: `def traagste(run_results, n=3):
    # jouw code
    pass
`,
  tests: [`rr = {"results": [{"unique_id": "model.z.a", "execution_time": 1.0}, {"unique_id": "model.z.b", "execution_time": 9.5}, {"unique_id": "model.z.c", "execution_time": 4.2}, {"unique_id": "model.z.d", "execution_time": 0.1}]}\nassert traagste(rr) == [("b", 9.5), ("c", 4.2), ("a", 1.0)], "Verwacht [('b', 9.5), ('c', 4.2), ('a', 1.0)]"`,
          `rr = {"results": [{"unique_id": "model.z.a", "execution_time": 1.0}, {"unique_id": "model.z.b", "execution_time": 9.5}]}\nassert traagste(rr, n=1) == [("b", 9.5)], "Met n=1 alleen de traagste"`],
  must: [["sorted\\(|\\.sort\\(", "Sorteer de resultaten op tijd."]],
  h: ["Sorteren op een veld: <code>sorted(lijst, key=lambda r: r[\"execution_time\"], reverse=True)</code>.",
      "Neem daarna de eerste n met <code>[:n]</code> en maak per element een tuple.",
      "<code>rs = sorted(run_results[\"results\"], key=lambda r: r[\"execution_time\"], reverse=True)[:n]</code> en <code>return [(r[\"unique_id\"].split(\".\")[-1], r[\"execution_time\"]) for r in rs]</code>"],
  sol: `def traagste(run_results, n=3):
    rs = sorted(run_results["results"], key=lambda r: r["execution_time"], reverse=True)
    return [(r["unique_id"].split(".")[-1], r["execution_time"]) for r in rs[:n]]`,
  ex: "sorted(..., key=lambda x: x[\"veld\"], reverse=True)[:n] = top n.",
  x: "key zegt waarop gesorteerd wordt; lambda is een korte functie. Dit is de basis voor een 'traagste modellen'-rapport." },

{ id: "p4-13", s: "d4.2", t: "c", k: "write", lv: 2,
  q: "Lees het bestand <code>run_results.json</code> in (het wordt in de startcode gemaakt) en print het aantal resultaten.",
  start: `import json
# Dit maakt een fictief bestand, zoals dbt het in target/ zet:
with open("run_results.json", "w") as f:
    json.dump({"results": [{"status": "success"}, {"status": "error"}, {"status": "pass"}], "elapsed_time": 12.3}, f)

# jouw code: lees het bestand en print len(...) van de results
`,
  tests: [`assert OUT.strip() == "3", "Print het aantal resultaten: 3"`],
  must: [["json\\.load\\(", "Lees het bestand met json.load."]],
  not: [["print\\(\\s*3\\s*\\)", "Lees het aantal uit het bestand."]],
  h: ["Open het bestand met <code>with open(\"run_results.json\") as f:</code>.",
      "<code>data = json.load(f)</code>; de resultaten zitten in <code>data[\"results\"]</code>.",
      "<code>print(len(data[\"results\"]))</code>"],
  sol: `import json
with open("run_results.json", "w") as f:
    json.dump({"results": [{"status": "success"}, {"status": "error"}, {"status": "pass"}], "elapsed_time": 12.3}, f)

with open("run_results.json") as f:
    data = json.load(f)
print(len(data["results"]))`,
  ex: "Een artefact lezen: with open(pad) as f: data = json.load(f).",
  x: "In je project is het pad <code>target/run_results.json</code>. Met <code>pathlib.Path(\"target\") / \"run_results.json\"</code> bouw je paden die op elk systeem werken." },

{ id: "p4-14", s: "d4.2", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `results = [
    {"unique_id": "model.z.a", "execution_time": 2.0},
    {"unique_id": "model.z.b", "execution_time": 7.5},
]
traag = sorted(results, key=lambda r: r["execution_time"], reverse=True)
print(traag[0]["unique_id"])`,
  out: "model.z.b\n",
  o: ["<code>model.z.b</code>", "<code>model.z.a</code>", "<code>7.5</code>", "Een TypeError: dicts kun je niet sorteren"],
  a: [0],
  w: ["Juist. reverse=True zet de grootste tijd vooraan.", "Zonder reverse zou a vooraan staan.", "Er wordt unique_id geprint, niet de tijd.", "Met key sorteer je op één veld; dat mag."],
  ex: "key bepaalt waarop gesorteerd wordt; reverse=True = hoogste eerst." },

/* ---------- d4.3 Afhankelijkheden, logging en rapporten ---------- */
{ id: "p4-15", s: "d4.3", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>kinderen(manifest, uid)</code>: de unique_ids van alle nodes die <b>direct</b> van <code>uid</code> afhangen (via <code>depends_on.nodes</code>), gesorteerd.",
  start: `def kinderen(manifest, uid):
    # jouw code
    pass
`,
  tests: [`m = {"nodes": {"model.z.stg": {"depends_on": {"nodes": []}}, "model.z.int": {"depends_on": {"nodes": ["model.z.stg"]}}, "model.z.fct": {"depends_on": {"nodes": ["model.z.int", "model.z.stg"]}}, "model.z.dim": {"depends_on": {"nodes": ["model.z.int"]}}}}\nassert kinderen(m, "model.z.stg") == ["model.z.fct", "model.z.int"], "stg wordt direct gebruikt door int en fct"`,
          `m = {"nodes": {"model.z.a": {"depends_on": {"nodes": []}}}}\nassert kinderen(m, "model.z.a") == [], "Geen kinderen geeft []"`],
  h: ["Loop over <code>manifest[\"nodes\"].items()</code>: dan heb je de unique_id én de node.",
      "Een node is een kind als <code>uid in node[\"depends_on\"][\"nodes\"]</code>.",
      "<code>return sorted(k for k, n in manifest[\"nodes\"].items() if uid in n[\"depends_on\"][\"nodes\"])</code>"],
  sol: `def kinderen(manifest, uid):
    return sorted(k for k, n in manifest["nodes"].items() if uid in n["depends_on"]["nodes"])`,
  ex: "depends_on.nodes = upstream; downstream vind je door te zoeken wie jóu noemt.",
  x: "dbt zet ook <code>parent_map</code> en <code>child_map</code> in het manifest. Zelf rekenen helpt om te snappen hoe de DAG in elkaar zit." },

{ id: "p4-16", s: "d4.3", t: "c", k: "write", lv: 3,
  q: "Impactanalyse: schrijf <code>alles_erna(manifest, uid)</code> die <b>alle</b> nodes geeft die direct of indirect van <code>uid</code> afhangen, als gesorteerde list. Een functie <code>kinderen(manifest, uid)</code> staat al klaar.",
  start: `def kinderen(manifest, uid):
    return sorted(k for k, n in manifest["nodes"].items() if uid in n["depends_on"]["nodes"])

def alles_erna(manifest, uid):
    # jouw code
    pass
`,
  tests: [`m = {"nodes": {"s": {"depends_on": {"nodes": []}}, "i": {"depends_on": {"nodes": ["s"]}}, "f": {"depends_on": {"nodes": ["i"]}}, "d": {"depends_on": {"nodes": ["f", "i"]}}, "x": {"depends_on": {"nodes": []}}}}\nassert alles_erna(m, "s") == ["d", "f", "i"], "Na s komen i, f en d (ook indirect); x niet"`,
          `m = {"nodes": {"a": {"depends_on": {"nodes": []}}}}\nassert alles_erna(m, "a") == [], "Niets erna geeft []"`],
  h: ["Houd een set <code>gezien</code> bij en een lijst <code>te_doen</code> die begint met <code>[uid]</code>.",
      "Zolang er iets in te_doen staat: pak er één uit (<code>pop()</code>) en voeg zijn kinderen toe die je nog niet gezien hebt.",
      "<code>while te_doen: huidig = te_doen.pop(); for k in kinderen(manifest, huidig): if k not in gezien: gezien.add(k); te_doen.append(k)</code> en tot slot <code>return sorted(gezien)</code>"],
  sol: `def kinderen(manifest, uid):
    return sorted(k for k, n in manifest["nodes"].items() if uid in n["depends_on"]["nodes"])

def alles_erna(manifest, uid):
    gezien = set()
    te_doen = [uid]
    while te_doen:
        huidig = te_doen.pop()
        for k in kinderen(manifest, huidig):
            if k not in gezien:
                gezien.add(k)
                te_doen.append(k)
    return sorted(gezien)`,
  ex: "Alles downstream: een lijst te_doen plus een set gezien, tot er niets meer bij komt.",
  x: "De set voorkomt dat je een model twee keer verwerkt (d hangt van f én i af). Dit is wat <code>dbt ls -s model+</code> voor je doet." },

{ id: "p4-17", s: "d4.3", t: "s", k: "", lv: 1,
  q: "Waarom gebruik je in een script <code>logging</code> in plaats van <code>print</code>?",
  o: ["Je kiest niveaus en zet berichten aan of uit zonder code te wijzigen", "print werkt niet in scripts, alleen in notebooks", "logging is sneller omdat het niets op het scherm zet", "logging slaat de berichten automatisch op in de database van het dataplatform"],
  a: [0],
  w: ["Juist.", "print werkt overal.", "logging toont standaard wel berichten (vanaf WARNING).", "Waarheen het gaat, stel je zelf in (scherm, bestand …)."],
  ex: "logging = print met niveaus, opmaak en een aan/uit-knop." },

{ id: "p4-18", s: "d4.3", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>rapport(run_results)</code> die één regel teruggeeft zoals <code>3 geslaagd, 1 fout, 1 overgeslagen</code>. Tel success als geslaagd, error als fout en skipped als overgeslagen.",
  start: `def rapport(run_results):
    # jouw code
    pass
`,
  tests: [`rr = {"results": [{"status": "success"}] * 3 + [{"status": "error"}, {"status": "skipped"}]}\nassert rapport(rr) == "3 geslaagd, 1 fout, 1 overgeslagen", "Verwacht '3 geslaagd, 1 fout, 1 overgeslagen'"`,
          `assert rapport({"results": []}) == "0 geslaagd, 0 fout, 0 overgeslagen", "Leeg: '0 geslaagd, 0 fout, 0 overgeslagen'"`],
  h: ["Maak eerst een lijst met alle statussen.",
      "<code>statussen.count(\"success\")</code> telt hoe vaak iets voorkomt.",
      "<code>s = [r[\"status\"] for r in run_results[\"results\"]]</code> en <code>return f\"{s.count('success')} geslaagd, {s.count('error')} fout, {s.count('skipped')} overgeslagen\"</code>"],
  sol: `def rapport(run_results):
    s = [r["status"] for r in run_results["results"]]
    return f"{s.count('success')} geslaagd, {s.count('error')} fout, {s.count('skipped')} overgeslagen"`,
  ex: "list.count(x) telt hoe vaak x voorkomt; een f-string maakt de rapportregel.",
  x: "In een f-string tussen dubbele aanhalingstekens gebruik je binnen de { } enkele aanhalingstekens." },

{ id: "p4-19", s: "d4.3", t: "s", k: "case", lv: 2,
  q: "Na elke <code>dbt build</code> in CI wil je een korte samenvatting in de pull request: wat faalde en wat was traag. Wat is de handigste aanpak?",
  o: ["Een klein Python-script dat run_results.json leest en samenvat", "De logs van dbt kopiëren en met de hand samenvatten", "Een extra dbt-model dat de resultaten in een tabel zet, met een dashboard erop", "dbt build twee keer draaien en de uitvoer vergelijken"],
  a: [0],
  w: ["Juist. De artefacten zijn er al; lezen is snel en herhaalbaar.", "Werkt, maar is handwerk.", "Kan voor historie, maar is meer werk voor een PR-samenvatting.", "Kost dubbele tijd en zegt niets extra."],
  ex: "Automatiseren rond dbt: lees de artefacten in target/." },

{ id: "p4-20", s: "d4.3", t: "s", k: "", lv: 2,
  q: "<code>logging.basicConfig(level=logging.WARNING)</code>. Welke regel komt niet in de uitvoer?",
  o: ["<code>log.info(\"Start rapport\")</code>", "<code>log.warning(\"2 modellen faalden\")</code>", "<code>log.error(\"Bestand niet gevonden\")</code>", "<code>log.critical(\"Stoppen\")</code>"],
  a: [0],
  w: ["Juist. INFO is lager dan WARNING en valt weg.", "WARNING haalt het niveau precies.", "ERROR is hoger dan WARNING.", "CRITICAL is het hoogste niveau."],
  ex: "Niveaus: DEBUG < INFO < WARNING < ERROR < CRITICAL; je ziet alles vanaf het ingestelde niveau." }

]);

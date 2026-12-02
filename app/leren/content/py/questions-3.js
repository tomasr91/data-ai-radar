/* Python voor Analytics Engineers: onderwerp 5 (Databricks) en 6 (professioneel Python).
   PySpark draait niet in de browser: Spark-vragen zijn daarom lees-, kies- en verbetervragen. Code-opdrachten in dit deel
   gebruiken gewoon Python (bijv. een API-antwoord uitlezen). Jobs-API-antwoorden zijn vereenvoudigd en fictief. */
Academy.addQuestions("py", [

/* ---------- d5.1 PySpark en Spark DataFrames ---------- */
{ id: "p5-01", s: "d5.1", t: "s", k: "", lv: 1,
  q: "Hoe lees je in een Databricks-notebook de tabel <code>zorg.silver.opnames</code> in als Spark DataFrame?",
  o: ["<code>df = spark.read.table(\"zorg.silver.opnames\")</code>", "<code>df = pd.read_table(\"zorg.silver.opnames\")</code>", "<code>df = spark.open(\"zorg.silver.opnames\")</code>", "<code>df = SELECT * FROM zorg.silver.opnames</code>"],
  a: [0],
  w: ["Juist (of <code>spark.table(...)</code>). spark staat in een notebook al klaar.", "Dat is pandas en leest een tekstbestand, geen tabel uit Unity Catalog.", "Die methode bestaat niet.", "SQL is geen Python; via Python wordt het <code>spark.sql(\"SELECT ...\")</code>."],
  ex: "Tabel lezen in PySpark: spark.read.table(\"catalog.schema.tabel\")." },

{ id: "p5-02", s: "d5.1", t: "s", k: "", lv: 1,
  q: "Wat is het belangrijkste verschil tussen een pandas DataFrame en een Spark DataFrame?",
  o: ["Spark verdeelt de data en rekent pas bij een actie; pandas werkt op één machine", "pandas is altijd sneller dan Spark, omdat het geen cluster hoeft op te starten", "Spark DataFrames kunnen geen kolommen met tekst bevatten", "Er is geen verschil; Spark is een andere naam voor pandas"],
  a: [0],
  w: ["Juist.", "Voor kleine data vaak wel; voor grote data niet.", "Dat kan gewoon.", "Het zijn twee verschillende libraries."],
  ex: "Spark: verdeeld en lazy. pandas: één machine, direct." },

{ id: "p5-03", s: "d5.1", t: "s", k: "", lv: 1,
  q: "Je schrijft <code>lang = df.filter(F.col(\"ligduur\") &gt; 5)</code>. Wat gebeurt er op dat moment?",
  o: ["Alleen een plan: er wordt nog niets gelezen of gefilterd", "De hele tabel wordt gelezen en gefilterd in het geheugen van de driver", "De gefilterde rijen worden weggeschreven naar een nieuwe tabel", "Er verschijnt een tabel met de eerste 1000 rijen"],
  a: [0],
  w: ["Juist. filter is een transformatie; pas een actie (count, display, write) voert het uit.", "Spark rekent pas bij een actie, en dan op de executors.", "Schrijven doe je met write.", "Dat doet display(lang)."],
  ex: "Transformaties zijn lazy; acties starten het werk." },

{ id: "p5-04", s: "d5.1", t: "s", k: "bug", lv: 2,
  q: "Deze regel geeft een fout. Wat is de goede versie?",
  code: `df.filter(F.col("afdeling") == "CARD" and F.col("ligduur") > 5)`,
  o: ["<code>df.filter((F.col(\"afdeling\") == \"CARD\") &amp; (F.col(\"ligduur\") &gt; 5))</code>", "<code>df.filter(F.col(\"afdeling\") == \"CARD\" &amp;&amp; F.col(\"ligduur\") &gt; 5)</code>", "<code>df.filter(\"afdeling\" == \"CARD\" and \"ligduur\" &gt; 5)</code>", "<code>df.filter(F.col(\"afdeling\" and \"ligduur\") == (\"CARD\", 5))</code>"],
  a: [0],
  w: ["Juist. Kolomvoorwaarden combineer je met &amp; en haakjes, net als in pandas.", "&amp;&amp; bestaat niet in Python.", "Dan vergelijk je twee teksten met elkaar, geen kolommen.", "Dat is geen geldige voorwaarde."],
  ex: "In PySpark (en pandas): & en | met haakjes, geen and/or." },

{ id: "p5-05", s: "d5.1", t: "s", k: "fill", lv: 2,
  q: "Wat hoort op de ____ voor de gemiddelde ligduur per afdeling?",
  code: `from pyspark.sql import functions as F
gem = df.groupBy("afdeling").agg(F.____("ligduur").alias("gem_ligduur"))`,
  o: ["<code>avg</code>", "<code>mean_of</code>", "<code>average</code>", "<code>sum</code>"],
  a: [0],
  w: ["Juist (<code>F.mean</code> kan ook).", "Bestaat niet.", "Bestaat niet in pyspark.sql.functions.", "Dat telt op, geen gemiddelde."],
  ex: "Aggregaties in PySpark: F.avg, F.sum, F.count, F.max … binnen agg()." },

{ id: "p5-06", s: "d5.1", t: "s", k: "bug", lv: 2,
  q: "Na deze code heeft <code>df</code> geen kolom <code>jaar</code>. Waarom?",
  code: `df.withColumn("jaar", F.year("opname_datum"))
display(df)`,
  o: ["withColumn geeft een nieuwe DataFrame terug: <code>df = df.withColumn(...)</code>", "withColumn werkt alleen op tabellen uit bronze", "display toont nooit nieuwe kolommen, alleen kolommen die al in de tabel stonden", "F.year werkt alleen in SQL, niet in Python"],
  a: [0],
  w: ["Juist. DataFrames zijn onveranderlijk.", "Werkt op elke DataFrame.", "Het toont wat in df staat; df is niet veranderd.", "F.year is een gewone PySpark-functie."],
  ex: "Spark-DataFrames veranderen niet: wijs het resultaat opnieuw toe." },

{ id: "p5-07", s: "d5.1", t: "s", k: "", lv: 1,
  q: "Welke van deze is een <b>actie</b> (start het werk) in PySpark?",
  o: ["<code>df.count()</code>", "<code>df.select(\"afdeling\")</code>", "<code>df.withColumn(\"x\", F.lit(1))</code>", "<code>df.filter(F.col(\"x\") &gt; 1)</code>"],
  a: [0],
  w: ["Juist. Ook display, collect en write zijn acties.", "Transformatie.", "Transformatie.", "Transformatie."],
  ex: "Acties: count, display/show, collect, write." },

/* ---------- d5.2 Transformaties, joins en SQL vanuit Python ---------- */
{ id: "p5-08", s: "d5.2", t: "s", k: "", lv: 2,
  q: "Hoe koppel je opnames aan afdelingen op <code>afd_code</code>, waarbij alle opnames blijven?",
  o: ["<code>opnames.join(afdelingen, on=\"afd_code\", how=\"left\")</code>", "<code>opnames.merge(afdelingen, on=\"afd_code\")</code>", "<code>opnames.union(afdelingen)</code>", "<code>opnames.join(afdelingen)</code> zonder verdere opties"],
  a: [0],
  w: ["Juist.", "merge is pandas; in PySpark heet het join.", "union zet rijen onder elkaar, het koppelt niet.", "Zonder on en how krijg je geen left join op afd_code."],
  ex: "PySpark: df.join(ander, on=..., how=\"left\")." },

{ id: "p5-09", s: "d5.2", t: "s", k: "", lv: 2,
  q: "Je wilt SQL schrijven op een DataFrame <code>df</code>. Wat werkt?",
  o: ["Een temp view maken en daarop <code>spark.sql(...)</code> draaien", "<code>df.sql(\"SELECT afdeling FROM df\")</code>", "<code>spark.sql(\"SELECT * FROM df\")</code> zonder verdere stappen", "Eerst <code>df.toPandas()</code>, want SQL werkt alleen op pandas-DataFrames"],
  a: [0],
  w: ["Juist. spark.sql geeft weer een DataFrame terug.", "Zo'n methode bestaat niet.", "Spark kent de Python-variabele df niet als tabel.", "Juist niet: SQL draait in Spark."],
  ex: "DataFrame → temp view → spark.sql(...) → DataFrame." },

{ id: "p5-10", s: "d5.2", t: "s", k: "improve", lv: 2,
  q: "Wat is het probleem met deze code op een grote tabel?",
  code: `totaal = {}
for rij in df.collect():
    totaal[rij["afdeling"]] = totaal.get(rij["afdeling"], 0) + 1`,
  o: ["collect haalt alle rijen naar de driver; laat Spark tellen", "Een dict kan niet meer dan 1000 sleutels bevatten", "collect geeft de rijen in willekeurige volgorde, dus het totaal per afdeling klopt niet", "rij[\"afdeling\"] werkt niet op Spark-rijen"],
  a: [0],
  w: ["Juist. Het werk blijft verdeeld en er gaat geen data naar één machine.", "Dicts hebben geen zo'n grens.", "Voor tellen maakt de volgorde niet uit.", "Een Row kun je zo lezen."],
  ex: "Laat Spark rekenen (groupBy, join); haal alleen kleine resultaten naar Python." },

{ id: "p5-11", s: "d5.2", t: "s", k: "", lv: 2,
  q: "Je wilt een kolom <code>lang_verblijf</code>: \"ja\" als ligduur &gt; 5, anders \"nee\". Wat is de PySpark-manier?",
  o: ["<code>df.withColumn(\"lang_verblijf\", F.when(F.col(\"ligduur\") &gt; 5, \"ja\").otherwise(\"nee\"))</code>", "<code>df[\"lang_verblijf\"] = \"ja\" if df.ligduur &gt; 5 else \"nee\"</code>", "Een Python-lus over <code>df.collect()</code> met een if per rij", "<code>df.withColumn(\"lang_verblijf\", \"ja\" if F.col(\"ligduur\") &gt; 5 else \"nee\")</code>"],
  a: [0],
  w: ["Juist. F.when is de CASE WHEN van PySpark.", "Toewijzen aan een kolom kan niet in PySpark; en if werkt niet op een kolom.", "Traag en haalt alles naar de driver.", "Python-if beoordeelt de kolom niet per rij."],
  ex: "Voorwaardelijke kolom: F.when(...).otherwise(...)." },

{ id: "p5-12", s: "d5.2", t: "s", k: "improve", lv: 3,
  q: "Een notebook-widget levert <code>afd</code> (ingevuld door een gebruiker). Wat is de veiligste manier om die in een query te gebruiken?",
  code: `spark.sql(f"SELECT * FROM zorg.gold.opnames WHERE afdeling = '{afd}'")`,
  o: ["Een parameter: <code>... = :afd</code> met <code>args={\"afd\": afd}</code>", "De f-string houden en de tekst eerst met <code>.upper()</code> of <code>.strip()</code> bewerken", "<code>afd</code> tussen dubbele in plaats van enkele aanhalingstekens zetten", "Eerst alle data lezen en dan in Python filteren"],
  a: [0],
  w: ["Juist. Dan wordt de invoer als waarde behandeld, nooit als SQL.", "Dat houdt SQL-injectie niet tegen.", "Dat houdt het ook niet tegen.", "Onnodig zwaar en lost het niet netjes op."],
  ex: "Invoer in SQL: parameters (:naam + args), geen f-string." },

{ id: "p5-13", s: "d5.2", t: "s", k: "case", lv: 2,
  q: "Een gold-tabel wordt elke nacht volledig opnieuw berekend uit silver. Hoe schrijf je hem weg?",
  o: ["<code>df.write.mode(\"overwrite\").saveAsTable(\"zorg.gold.ligduur\")</code>", "<code>df.write.mode(\"append\").saveAsTable(\"zorg.gold.ligduur\")</code>", "<code>df.toPandas().to_csv(\"ligduur.csv\")</code>", "<code>df.write.mode(\"ignore\").saveAsTable(\"zorg.gold.ligduur\")</code>"],
  a: [0],
  w: ["Juist. De oude inhoud wordt vervangen; met Delta blijft time travel werken.", "Dan staan de rijen er elke nacht een keer extra in.", "Dan is het geen tabel in Unity Catalog meer.", "ignore doet niets als de tabel al bestaat: hij wordt nooit bijgewerkt."],
  ex: "Volledig herberekenen: overwrite. Alleen nieuwe rijen toevoegen: append (of MERGE)." },

{ id: "p5-14", s: "d5.2", t: "c", k: "write", lv: 2,
  q: "Je genereert eenvoudige SQL vanuit Python. Schrijf <code>select_sql(tabel, kolommen)</code> die bijvoorbeeld <code>SELECT afdeling, ligduur FROM zorg.silver.opnames</code> teruggeeft.",
  start: `def select_sql(tabel, kolommen):
    # jouw code
    pass

print(select_sql("zorg.silver.opnames", ["afdeling", "ligduur"]))`,
  tests: [`assert select_sql("zorg.silver.opnames", ["afdeling", "ligduur"]) == "SELECT afdeling, ligduur FROM zorg.silver.opnames", "Verwacht 'SELECT afdeling, ligduur FROM zorg.silver.opnames'"`,
          `assert select_sql("t", ["a"]) == "SELECT a FROM t", "Eén kolom: 'SELECT a FROM t' (geen komma aan het eind)"`],
  must: [["join\\(", "Gebruik \", \".join(...) voor de kolommen."]],
  h: ["Maak eerst de kolomlijst met komma's ertussen.",
      "<code>\", \".join(kolommen)</code> geeft <code>afdeling, ligduur</code>.",
      "<code>return f\"SELECT {', '.join(kolommen)} FROM {tabel}\"</code>"],
  sol: `def select_sql(tabel, kolommen):
    return f"SELECT {', '.join(kolommen)} FROM {tabel}"`,
  ex: "Teksten met een scheidingsteken samenvoegen: \", \".join(lijst).",
  x: "Tabel- en kolomnamen genereren mag. Waarden van gebruikers horen niet in zo'n string, maar in parameters." },

/* ---------- d5.3 Databricks-API ---------- */
{ id: "p5-15", s: "d5.3", t: "s", k: "", lv: 1,
  q: "Een script roept de Databricks-API aan. Waar hoort het token (of de OAuth-gegevens)?",
  o: ["In een omgevingsvariabele of Databricks-secret, nooit in code of Git", "Bovenaan het script als constante, zodat je het makkelijk terugvindt en kunt wijzigen", "In een notebook-cel die je na gebruik weer leegmaakt", "In de README, zodat collega's het ook kunnen gebruiken"],
  a: [0],
  w: ["Juist. Liefst OAuth; zeker geen tokens in code.", "Dan staat het geheim in je code en in Git.", "De uitvoer en historie van het notebook kunnen het bewaren.", "Dan is het geen geheim meer."],
  ex: "Geheimen: secrets of omgevingsvariabelen, nooit in code of Git." },

{ id: "p5-16", s: "d5.3", t: "c", k: "write", lv: 2,
  q: "Je krijgt een (vereenvoudigd) antwoord van de Jobs-API met runs. Schrijf <code>mislukte_runs(antwoord)</code> die de <code>run_id</code>'s geeft waarvan <code>state.result_state</code> <code>FAILED</code> is.",
  start: `def mislukte_runs(antwoord):
    # jouw code
    pass

antwoord = {"runs": [
    {"run_id": 101, "run_name": "nacht-silver", "state": {"life_cycle_state": "TERMINATED", "result_state": "SUCCESS"}},
    {"run_id": 102, "run_name": "nacht-gold", "state": {"life_cycle_state": "TERMINATED", "result_state": "FAILED"}},
    {"run_id": 103, "run_name": "nacht-gold", "state": {"life_cycle_state": "RUNNING"}},
]}
print(mislukte_runs(antwoord))`,
  tests: [`a = {"runs": [{"run_id": 1, "state": {"result_state": "SUCCESS"}}, {"run_id": 2, "state": {"result_state": "FAILED"}}, {"run_id": 3, "state": {"life_cycle_state": "RUNNING"}}]}\nassert mislukte_runs(a) == [2], "Alleen run 2 is FAILED; run 3 heeft nog geen result_state"`,
          `assert mislukte_runs({"runs": []}) == [], "Geen runs geeft []"`,
          `assert mislukte_runs({}) == [], "Zonder sleutel runs (zoals bij een lege lijst in de API) ook []"`],
  h: ["Een lopende run heeft nog geen <code>result_state</code>: lees die met <code>.get()</code>.",
      "Ook <code>runs</code> kan ontbreken: <code>antwoord.get(\"runs\", [])</code>.",
      "<code>return [r[\"run_id\"] for r in antwoord.get(\"runs\", []) if r[\"state\"].get(\"result_state\") == \"FAILED\"]</code>"],
  sol: `def mislukte_runs(antwoord):
    return [
        r["run_id"]
        for r in antwoord.get("runs", [])
        if r["state"].get("result_state") == "FAILED"
    ]`,
  ex: "API-antwoorden zijn geneste dicts; gebruik .get() voor velden die kunnen ontbreken.",
  x: "API's laten lege lijsten of nog onbekende velden vaak gewoon weg. Met <code>[...]</code> zou je dan een KeyError krijgen." },

{ id: "p5-17", s: "d5.3", t: "c", k: "write", lv: 3,
  q: "De API geeft resultaten in pagina's. <code>haal_pagina(token)</code> (staat klaar) geeft een dict met <code>items</code>, en <code>next_page_token</code> zolang er meer is. Schrijf <code>alles_ophalen()</code> die alle items van alle pagina's in één list teruggeeft.",
  start: `PAGINAS = {None: {"items": [1, 2], "next_page_token": "p2"},
           "p2": {"items": [3, 4], "next_page_token": "p3"},
           "p3": {"items": [5]}}

def haal_pagina(token=None):
    return PAGINAS[token]

def alles_ophalen():
    # jouw code
    pass

print(alles_ophalen())`,
  tests: [`assert alles_ophalen() == [1, 2, 3, 4, 5], "Alle items van de drie pagina's: [1, 2, 3, 4, 5]"`,
          `PAGINAS.clear(); PAGINAS[None] = {"items": ["x"]}\nassert alles_ophalen() == ["x"], "Eén pagina zonder vervolgtoken: alleen ['x']"`],
  must: [["while", "Gebruik een while-lus: je weet vooraf niet hoeveel pagina's er zijn."]],
  h: ["Begin met <code>token = None</code> en een lege list.",
      "Herhaal: haal de pagina op, voeg <code>pagina[\"items\"]</code> toe (<code>extend</code>), en pak het volgende token met <code>.get(\"next_page_token\")</code>.",
      "<code>while True: p = haal_pagina(token); alles.extend(p[\"items\"]); token = p.get(\"next_page_token\"); if not token: break</code>"],
  sol: `PAGINAS = {None: {"items": [1, 2], "next_page_token": "p2"},
           "p2": {"items": [3, 4], "next_page_token": "p3"},
           "p3": {"items": [5]}}

def haal_pagina(token=None):
    return PAGINAS[token]

def alles_ophalen():
    alles, token = [], None
    while True:
        pagina = haal_pagina(token)
        alles.extend(pagina["items"])
        token = pagina.get("next_page_token")
        if not token:
            break
    return alles`,
  ex: "Pagineren: while-lus die doorgaat zolang er een vervolgtoken is.",
  x: "<code>extend</code> voegt alle elementen van een list toe; <code>append</code> zou de hele list als één element toevoegen. De Databricks SDK doet dit pagineren voor je." },

{ id: "p5-18", s: "d5.3", t: "s", k: "", lv: 2,
  q: "Wat is de Databricks SDK for Python?",
  o: ["Een Python-package om de API aan te roepen, bijv. <code>WorkspaceClient()</code>", "Een andere naam voor PySpark", "Een tool die notebooks omzet naar Python-bestanden", "Een betaalde uitbreiding die je per cluster moet activeren voordat je hem kunt gebruiken"],
  a: [0],
  w: ["Juist. Het regelt authenticatie en pagineren voor je.", "PySpark is voor dataverwerking; de SDK voor beheer van het platform.", "Nee.", "Het is een open-source package."],
  ex: "Platform beheren vanuit Python: databricks-sdk (WorkspaceClient)." },

{ id: "p5-19", s: "d5.3", t: "s", k: "case", lv: 2,
  q: "Een script moet elke nacht controleren welke jobs faalden en een samenvatting maken. Waar laat je het draaien?",
  o: ["Als geplande Databricks-job (of CI-pipeline), met secrets", "Op je laptop, die je 's nachts aan laat staan met het script in een terminal", "Met de hand elke ochtend in een notebook", "In een dashboard dat de API bij elke weergave aanroept"],
  a: [0],
  w: ["Juist: herhaalbaar, gelogd en zonder geheimen op je laptop.", "Kwetsbaar en afhankelijk van één machine.", "Werkt, maar is handwerk.", "Onnodig veel aanroepen en lastig te beheren."],
  ex: "Terugkerende scripts: als geplande job, niet op je laptop." },

{ id: "p5-20", s: "d5.3", t: "c", k: "write", lv: 3,
  q: "Bij een tijdelijke API-fout probeer je opnieuw, met steeds langer wachten. Schrijf <code>wachttijden(pogingen, start=1)</code> die de wachttijden geeft: verdubbelen per poging. <code>wachttijden(4)</code> → <code>[1, 2, 4, 8]</code>.",
  start: `def wachttijden(pogingen, start=1):
    # jouw code
    pass
`,
  tests: [`assert wachttijden(4) == [1, 2, 4, 8], "wachttijden(4) moet [1, 2, 4, 8] zijn"`,
          `assert wachttijden(3, start=5) == [5, 10, 20], "Met start=5: [5, 10, 20]"`,
          `assert wachttijden(0) == [], "0 pogingen: []"`],
  h: ["Begin met de starttijd en verdubbel na elke poging.",
      "Met een comprehension: de tijd bij poging i is <code>start * 2 ** i</code>.",
      "<code>return [start * 2 ** i for i in range(pogingen)]</code>"],
  sol: `def wachttijden(pogingen, start=1):
    return [start * 2 ** i for i in range(pogingen)]`,
  ex: "Exponential backoff: wachttijd verdubbelt per poging (start × 2^i).",
  x: "<code>2 ** i</code> is 2 tot de macht i. Zo belast je een overbelaste API niet nog meer. Zet altijd een maximum aantal pogingen." },

/* ---------- d6.1 Structuur, packages en omgevingen ---------- */
{ id: "p6-01", s: "d6.1", t: "s", k: "", lv: 1,
  q: "Waarvoor dient <code>if __name__ == \"__main__\":</code> onderaan een script?",
  o: ["Code eronder draait alleen bij direct starten, niet bij een import", "Het zorgt dat het script alleen op de hoofdbranch in Git draait", "Het maakt het script sneller door de hoofdfunctie te compileren", "Het is verplicht; zonder deze regel start Python het script helemaal niet"],
  a: [0],
  w: ["Juist. Zo kun je de functies uit het bestand ook importeren en testen.", "Heeft niets met Git te maken.", "Nee.", "Python draait elk bestand van boven naar beneden, ook zonder deze regel."],
  ex: "__main__-blok: alleen bij direct starten, niet bij import." },

{ id: "p6-02", s: "d6.1", t: "s", k: "", lv: 1,
  q: "Waarom maak je per project een virtual environment (<code>python -m venv .venv</code>)?",
  o: ["Elk project krijgt eigen packages en versies, zonder botsingen met andere projecten", "Het maakt Python sneller door een eigen versie van Python te compileren", "Het is nodig om scripts op Databricks te kunnen draaien", "Het versleutelt je code zodat anderen hem niet kunnen lezen"],
  a: [0],
  w: ["Juist.", "Het gebruikt de Python die je al hebt.", "Databricks heeft eigen omgevingen; dit is voor lokaal werken.", "Nee."],
  ex: "venv = eigen packages per project." },

{ id: "p6-03", s: "d6.1", t: "s", k: "", lv: 1,
  q: "Wat doet <code>pip install -r requirements.txt</code>?",
  o: ["Het installeert alle packages (en vastgelegde versies) uit dat bestand", "Het controleert alleen of de packages al geïnstalleerd zijn", "Het maakt requirements.txt aan uit je huidige omgeving", "Het verwijdert packages die niet in het bestand staan"],
  a: [0],
  w: ["Juist. Zo krijgt iedereen (en CI) dezelfde omgeving.", "Het installeert ze echt.", "Dat doet <code>pip freeze &gt; requirements.txt</code>.", "Het verwijdert niets."],
  ex: "requirements.txt legt vast wat je project nodig heeft; pip install -r installeert het." },

{ id: "p6-04", s: "d6.1", t: "c", k: "improve", lv: 2,
  q: "Deze code berekent twee keer een percentage op dezelfde manier, en gaat mis bij een totaal van 0. Maak een functie <code>pct(deel, totaal)</code> die het percentage afgerond op 1 decimaal geeft, en 0.0 bij totaal 0.",
  start: `geslaagd, totaal = 41, 46
print(round(geslaagd / totaal * 100, 1))
fouten, totaal_tests = 0, 0
print(round(fouten / totaal_tests * 100, 1))   # ZeroDivisionError

# maak hier pct(deel, totaal)
`,
  tests: [`assert pct(41, 46) == 89.1, "41 van 46 is 89.1%"`,
          `assert pct(0, 0) == 0.0, "Bij totaal 0: 0.0 (geen fout)"`,
          `assert pct(1, 3) == 33.3, "1 van 3 is 33.3%"`],
  must: [["def pct\\(", "Maak een functie pct(deel, totaal)."]],
  h: ["Begin met <code>def pct(deel, totaal):</code> en vang eerst het geval totaal == 0 af.",
      "<code>if totaal == 0: return 0.0</code>; anders de berekening.",
      "<code>return round(deel / totaal * 100, 1)</code>, en haal de oude regels met de fout weg (of gebruik daar pct)."],
  sol: `def pct(deel, totaal):
    if totaal == 0:
        return 0.0
    return round(deel / totaal * 100, 1)

print(pct(41, 46))
print(pct(0, 0))`,
  ex: "Herhaalde berekening → functie; vang randgevallen (zoals delen door 0) op één plek af.",
  x: "Eén functie betekent één plek om te testen en te verbeteren. Het randgeval zit er nu altijd in, ook bij nieuw gebruik." },

{ id: "p6-05", s: "d6.1", t: "s", k: "", lv: 2,
  q: "Wat doen type hints zoals <code>def tel(rijen: list[str]) -&gt; int:</code>?",
  o: ["Ze documenteren de types; tools controleren ze, Python zelf niet", "Python geeft tijdens het draaien een fout als je een ander type meegeeft", "Ze maken de functie sneller omdat Python het type al weet", "Ze zijn alleen toegestaan in notebooks"],
  a: [0],
  w: ["Juist.", "Python controleert ze niet tijdens het draaien.", "Geen snelheidswinst.", "Ze werken overal."],
  ex: "Type hints: documentatie en controle door tools, geen dwang tijdens het draaien." },

{ id: "p6-06", s: "d6.1", t: "s", k: "", lv: 2,
  q: "Je script heeft de naam van een catalog nodig die per omgeving (ontwikkel, productie) verschilt. Wat is netjes?",
  o: ["<code>os.environ.get(\"CATALOG\", \"dev\")</code>, per omgeving gezet", "Twee kopieën van het script, met in elke kopie een andere catalognaam erin", "De naam bij elke run met de hand aanpassen in de code", "Een if op de naam van je laptop"],
  a: [0],
  w: ["Juist. Code blijft gelijk; de omgeving bepaalt de waarde.", "Dan loopt de code uit elkaar.", "Foutgevoelig.", "Werkt niet in CI of op Databricks."],
  ex: "Wat per omgeving verschilt: uit omgevingsvariabelen of config, niet hardcoded." },

{ id: "p6-07", s: "d6.1", t: "s", k: "", lv: 2,
  q: "Je hebt <code>src/rapport/artefacten.py</code> met een functie <code>lees_run_results</code>. Hoe importeer je die in een ander bestand van hetzelfde package?",
  o: ["<code>from rapport.artefacten import lees_run_results</code>", "<code>import lees_run_results from artefacten</code>", "<code>include \"rapport/artefacten.py\"</code>", "<code>from artefacten.py import *</code> bovenaan het bestand"],
  a: [0],
  w: ["Juist: package.module, daarna de naam.", "Dat is JavaScript-syntax.", "Dat is geen Python.", "Geen .py in een import, en * maakt onduidelijk waar namen vandaan komen."],
  ex: "from package.module import naam." },

/* ---------- d6.2 Logging en testen met pytest ---------- */
{ id: "p6-08", s: "d6.2", t: "s", k: "", lv: 1,
  q: "Hoe vindt pytest je tests?",
  o: ["Bestanden <code>test_*.py</code> met functies <code>test_...</code>", "Alle functies met een docstring", "Alleen functies die je in pytest.ini opsomt, in de volgorde waarin ze daar staan", "Bestanden in een map die tests.json heet"],
  a: [0],
  w: ["Juist. Een gewone assert is de controle.", "Nee.", "Het kan geconfigureerd worden, maar standaard zoekt pytest op naam.", "Nee."],
  ex: "pytest: test_*.py en def test_...(): met assert." },

{ id: "p6-09", s: "d6.2", t: "c", k: "write", lv: 2,
  q: "Schrijf een test <code>test_volledige_naam()</code> voor de functie hieronder, met minstens twee asserts. Je test moet slagen voor de goede functie en falen als de functie fout is.",
  start: `def volledige_naam(schema, model):
    return f"{schema}.{model}"

def test_volledige_naam():
    # jouw asserts
    pass
`,
  tests: [`test_volledige_naam()`,
          `_goed = volledige_naam\ndef volledige_naam(schema, model):\n    return f"{model}.{schema}"\ntry:\n    test_volledige_naam()\n    _gevangen = False\nexcept AssertionError:\n    _gevangen = True\nvolledige_naam = _goed\nassert _gevangen, "Je test moet falen als de functie schema en model omdraait"`,
          `_goed = volledige_naam\ndef volledige_naam(schema, model):\n    return "silver.opnames"\ntry:\n    test_volledige_naam()\n    _gevangen = False\nexcept AssertionError:\n    _gevangen = True\nvolledige_naam = _goed\nassert _gevangen, "Je test moet ook falen als de functie altijd hetzelfde antwoord geeft: test met twee verschillende invoeren"`],
  must: [["assert[\\s\\S]*assert", "Gebruik minstens twee asserts."]],
  h: ["Een test roept de functie aan en controleert de uitkomst met <code>assert</code>.",
      "Test met twee verschillende invoeren, zodat een functie die altijd hetzelfde teruggeeft opvalt.",
      "<code>assert volledige_naam(\"silver\", \"opnames\") == \"silver.opnames\"</code> en <code>assert volledige_naam(\"gold\", \"dim_a\") == \"gold.dim_a\"</code>"],
  sol: `def volledige_naam(schema, model):
    return f"{schema}.{model}"

def test_volledige_naam():
    assert volledige_naam("silver", "opnames") == "silver.opnames"
    assert volledige_naam("gold", "dim_a") == "gold.dim_a"`,
  ex: "Een goede test faalt als de code fout is; test daarom met verschillende invoeren.",
  x: "Hier wordt je test zelf getest: met een kapotte functie moet hij falen. Een test die altijd slaagt, beschermt je nergens tegen." },

{ id: "p6-10", s: "d6.2", t: "s", k: "", lv: 2,
  q: "Je wilt testen dat <code>controleer_config({})</code> een ValueError geeft. Hoe doe je dat met pytest?",
  o: ["<code>with pytest.raises(ValueError): controleer_config({})</code>", "<code>assert controleer_config({}) == ValueError</code>", "<code>try: controleer_config({}) except: pass</code> in de test", "<code>assert ValueError in controleer_config({})</code>"],
  a: [0],
  w: ["Juist. De test faalt als er géén ValueError komt.", "De functie geeft de fout niet terug; hij gooit hem.", "Dan slaagt de test altijd, ook zonder fout.", "Dan stopt de test met de fout zelf."],
  ex: "Verwachte fout testen: with pytest.raises(Fouttype):" },

{ id: "p6-11", s: "d6.2", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>controleer_config(cfg)</code> die een <code>ValueError</code> geeft als <code>schema</code> of <code>materialized</code> ontbreekt, met de ontbrekende sleutel in de melding. Anders geeft hij <code>True</code>.",
  start: `def controleer_config(cfg):
    # jouw code
    pass
`,
  tests: [`assert controleer_config({"schema": "gold", "materialized": "table"}) is True, "Een volledige config geeft True"`,
          `try:\n    controleer_config({"materialized": "table"})\n    _ok = False\nexcept ValueError as e:\n    _ok = "schema" in str(e)\nassert _ok, "Zonder schema: ValueError met 'schema' in de melding"`,
          `try:\n    controleer_config({"schema": "gold"})\n    _ok = False\nexcept ValueError as e:\n    _ok = "materialized" in str(e)\nassert _ok, "Zonder materialized: ValueError met 'materialized' in de melding"`],
  must: [["raise ValueError", "Gebruik raise ValueError(...)."]],
  h: ["Loop over de verplichte sleutels en kijk of ze in cfg staan.",
      "<code>if sleutel not in cfg: raise ValueError(f\"ontbreekt: {sleutel}\")</code>",
      "<code>for k in (\"schema\", \"materialized\"): if k not in cfg: raise ValueError(f\"ontbreekt: {k}\")</code> en daarna <code>return True</code>"],
  sol: `def controleer_config(cfg):
    for k in ("schema", "materialized"):
        if k not in cfg:
            raise ValueError(f"ontbreekt: {k}")
    return True`,
  ex: "Ongeldige invoer: raise ValueError met een duidelijke melding.",
  x: "Stoppen met een duidelijke fout is beter dan doorgaan met een halve config. De melding zegt meteen wat er mist." },

{ id: "p6-12", s: "d6.2", t: "s", k: "", lv: 2,
  q: "Waarvoor gebruik je een pytest-fixture?",
  o: ["Om testdata of opzet één keer te maken voor meerdere tests", "Om tests in een vaste volgorde te laten draaien, zodat ze elkaars data kunnen gebruiken", "Om een test over te slaan als hij faalt", "Om de snelheid van een functie te meten"],
  a: [0],
  w: ["Juist. Een test vraagt de fixture via een parameter met dezelfde naam.", "Tests horen onafhankelijk te zijn van volgorde.", "Daarvoor bestaan markers zoals skip, maar dat is iets anders.", "Nee."],
  ex: "Fixture = herbruikbare opzet of testdata." },

{ id: "p6-13", s: "d6.2", t: "s", k: "improve", lv: 2,
  q: "Wat is beter in een script dat elke nacht draait?",
  code: `print("Start")
print("FOUT: model faalde")`,
  o: ["De logging-module: <code>log.info(...)</code> en <code>log.error(...)</code>", "Meer print-regels toevoegen, zodat je meer ziet", "De print-regels weghalen; de job laat toch zien of hij faalt", "Alles in één grote print aan het eind van het script zetten, met de tijd erbij"],
  a: [0],
  w: ["Juist. Niveaus en tijden erbij, en filteren kan zonder codewijziging.", "Meer ruis, geen niveaus.", "Dan weet je niet wat er misging.", "Bij een crash halverwege zie je dan niets."],
  ex: "In scripts: logging met niveaus in plaats van print." },

{ id: "p6-14", s: "d6.2", t: "s", k: "", lv: 3,
  q: "Je wilt dezelfde test draaien met vijf verschillende invoeren. Wat is de pytest-manier?",
  o: ["<code>@pytest.mark.parametrize(...)</code> boven één testfunctie", "Vijf kopieën van de testfunctie met elk een andere naam", "Een for-lus in de test, met vijf asserts achter elkaar voor elke invoer", "Vijf aparte testbestanden"],
  a: [0],
  w: ["Juist. Elke combinatie wordt een aparte test met eigen resultaat.", "Werkt, maar is herhaling.", "Werkt, maar stopt bij de eerste fout en je ziet niet welke invoer faalde.", "Onnodig."],
  ex: "Zelfde test, meerdere invoeren: pytest.mark.parametrize." },

/* ---------- d6.3 API's, Git, scripts en snelheid ---------- */
{ id: "p6-15", s: "d6.3", t: "s", k: "", lv: 1,
  q: "Wat is een goede gewoonte bij <code>requests.get(url)</code>?",
  o: ["Een <code>timeout</code> meegeven en daarna <code>r.raise_for_status()</code> aanroepen", "Altijd verify=False zetten, dan zijn er minder fouten", "Het antwoord meteen als tekst printen en verder niets controleren", "In een while True-lus aanroepen tot het lukt"],
  a: [0],
  w: ["Juist. Nooit eindeloos wachten, en een 404/500 niet stil negeren.", "Dat zet de certificaatcontrole uit: onveilig.", "Dan merk je fouten niet.", "Zonder maximum en wachttijd belast je de API en hangt je script."],
  ex: "requests: timeout + raise_for_status()." },

{ id: "p6-16", s: "d6.3", t: "s", k: "", lv: 1,
  q: "Wat hoort in <code>.gitignore</code> van een Python-project?",
  o: ["<code>.env</code>, <code>.venv/</code> en bestanden met geheimen", "<code>requirements.txt</code>, omdat de versies per persoon en per laptop verschillen", "Alle <code>.py</code>-bestanden, behalve main.py", "De tests, omdat die niet in productie draaien"],
  a: [0],
  w: ["Juist. Geheimen en lokale omgevingen horen niet in Git.", "Die hoort juist wél in Git.", "Je code hoort in Git.", "Tests horen in Git, zodat CI ze kan draaien."],
  ex: "Geen geheimen en geen .venv in Git; code, tests en requirements wel." },

{ id: "p6-17", s: "d6.3", t: "s", k: "", lv: 2,
  q: "Je wilt je rapportscript draaien met een ander pad naar <code>target/</code>, zonder de code te wijzigen. Wat gebruik je?",
  o: ["<code>argparse</code>: bijv. <code>python rapport.py --target pad/naar/target</code>", "Een input()-vraag elke keer dat het script start, voor het pad", "Het pad bovenaan het script aanpassen per keer", "Een tweede script met het andere pad erin"],
  a: [0],
  w: ["Juist. Werkt ook in CI en geeft gratis --help.", "Werkt niet zonder iemand die typt (zoals in CI).", "Dan wijzig je de code toch.", "Dan heb je twee kopieën om bij te houden."],
  ex: "Opties van buitenaf: argparse." },

{ id: "p6-18", s: "d6.3", t: "c", k: "improve", lv: 2,
  q: "Deze functie wordt traag bij veel modellen, omdat <code>x in lijst</code> elke keer de hele lijst doorzoekt. Herschrijf hem zodat hij snel is (gebruik een set). De uitkomst moet gelijk blijven.",
  start: `def onbekend(modellen, bekend):
    uit = []
    for m in modellen:
        if m not in bekend:      # bekend is een list met tienduizenden namen
            uit.append(m)
    return uit
`,
  tests: [`assert onbekend(["a", "b", "c"], ["b"]) == ["a", "c"], "Volgorde van modellen blijft: ['a', 'c']"`,
          `assert onbekend([], ["x"]) == [], "Lege invoer geeft []"`,
          `assert onbekend(["a", "a"], []) == ["a", "a"], "Dubbele namen in modellen blijven staan"`],
  must: [["set\\(", "Zet bekend eenmalig om naar een set."]],
  h: ["Zet <code>bekend</code> één keer om: <code>bekend_set = set(bekend)</code>.",
      "Gebruik daarna <code>m not in bekend_set</code>; dat is (bijna) direct, ongeacht de grootte.",
      "<code>bekend_set = set(bekend)</code> en <code>return [m for m in modellen if m not in bekend_set]</code>"],
  sol: `def onbekend(modellen, bekend):
    bekend_set = set(bekend)
    return [m for m in modellen if m not in bekend_set]`,
  ex: "Veel opzoekingen: zet de lijst eenmalig om naar een set.",
  x: "Zoeken in een list kost tijd per element; een set zoekt via een hash, bijna even snel bij 10 als bij 100.000 namen. Let op: <code>set(modellen) - set(bekend)</code> zou volgorde en dubbelen kwijtraken." },

{ id: "p6-19", s: "d6.3", t: "s", k: "improve", lv: 2,
  q: "Je verwerkt een logbestand van 5 GB. Wat is beter?",
  code: `regels = open("dbt.log").read().splitlines()
fouten = [r for r in regels if "ERROR" in r]`,
  o: ["Regel voor regel lezen: <code>for r in f</code> binnen <code>with open(...)</code>", "Het bestand eerst kopiëren naar een snellere schijf", "read() vervangen door read(5_000_000_000), zodat het hele bestand in één keer past", "Het bestand eerst omzetten naar JSON"],
  a: [0],
  w: ["Juist. Dan staat nooit het hele bestand in het geheugen, en sluit with het bestand netjes.", "Lost het geheugenprobleem niet op.", "Leest nog steeds alles in één keer.", "Onnodig, en ook dat moet je eerst lezen."],
  ex: "Grote bestanden: itereer regel voor regel over het bestand." },

{ id: "p6-20", s: "d6.3", t: "c", k: "write", lv: 3,
  q: "Een API accepteert maximaal n ids per aanroep. Schrijf <code>in_blokken(ids, n)</code> die de lijst opdeelt in lijsten van hoogstens n.",
  start: `def in_blokken(ids, n):
    # jouw code
    pass

print(in_blokken([1, 2, 3, 4, 5], 2))`,
  tests: [`assert in_blokken([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]], "Verwacht [[1, 2], [3, 4], [5]]"`,
          `assert in_blokken([1, 2, 3], 3) == [[1, 2, 3]], "Precies één vol blok"`,
          `assert in_blokken([], 4) == [], "Lege lijst: []"`],
  h: ["Met slicing pak je een stuk: <code>ids[0:2]</code>, <code>ids[2:4]</code> …",
      "<code>range(0, len(ids), n)</code> geeft de beginposities 0, n, 2n …",
      "<code>return [ids[i:i + n] for i in range(0, len(ids), n)]</code>"],
  sol: `def in_blokken(ids, n):
    return [ids[i:i + n] for i in range(0, len(ids), n)]`,
  ex: "Opdelen in blokken: [lijst[i:i+n] for i in range(0, len(lijst), n)].",
  x: "Slicing voorbij het eind geeft geen fout, alleen minder elementen: daarom werkt het laatste, kortere blok vanzelf." }

]);

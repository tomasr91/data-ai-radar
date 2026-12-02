/* Python voor Analytics Engineers: onderwerp 1 (basis) en 2 (begrijpen en schrijven).
   Soorten (k): out = wat doet deze code, fill = vul aan, write = schrijf code, bug = zoek de fout, improve = verbeter, case = praktijk.
   Code-vragen (t: "c") worden in de browser uitgevoerd en met de tests gecontroleerd; scripts/check_python_course.py
   controleert dat elke voorbeeldoplossing slaagt en de startcode niet. lv = niveau (1 makkelijk … 3 lastig). */
Academy.addQuestions("py", [

/* ---------- d1.1 Variabelen, tekst en getallen ---------- */
{ id: "p1-01", s: "d1.1", t: "c", k: "write", lv: 1,
  q: "Maak een variabele <code>model</code> met de tekst <code>stg_opnames</code> en een variabele <code>rijen</code> met het getal 1250. Print daarna precies: <code>stg_opnames: 1250 rijen</code>",
  start: `# jouw code
`,
  tests: [`assert model == "stg_opnames", "model moet de tekst stg_opnames zijn"`,
          `assert rijen == 1250 and isinstance(rijen, int), "rijen moet het getal 1250 zijn (int), geen tekst"`,
          `assert OUT.strip() == "stg_opnames: 1250 rijen", "De geprinte tekst moet precies 'stg_opnames: 1250 rijen' zijn"`],
  must: [["print\\(", "Gebruik print() om de regel te tonen."]],
  h: ["Een variabele maak je met <code>naam = waarde</code>. Tekst tussen aanhalingstekens, een getal zonder.",
      "Met een f-string zet je variabelen in tekst: <code>f\"{model}: ...\"</code>",
      "<code>model = \"stg_opnames\"</code>, <code>rijen = 1250</code> en dan <code>print(f\"{model}: {rijen} rijen\")</code>"],
  sol: `model = "stg_opnames"
rijen = 1250
print(f"{model}: {rijen} rijen")`,
  ex: "Tekst staat tussen aanhalingstekens, een getal niet; een f-string zet waarden in tekst.",
  x: "<code>\"1250\"</code> zou tekst zijn: daar kun je niet mee rekenen. De f-string (<code>f\"...\"</code>) is de gewone manier om waarden in een regel tekst te zetten." },

{ id: "p1-02", s: "d1.1", t: "s", k: "out", lv: 1,
  q: "Wat print deze code?",
  code: `rijen = "1250"
print(rijen * 2)`,
  out: "12501250\n",
  o: ["<code>12501250</code>", "<code>2500</code>", "Een TypeError over tekst en getallen", "<code>1250 1250</code>"],
  a: [0],
  w: ["Juist. rijen is tekst; tekst × 2 herhaalt de tekst.", "Dat zou zo zijn als rijen een int was: <code>rijen = 1250</code>.", "Tekst keer een int mag; tekst plus een int niet.", "Er komt geen spatie tussen."],
  ex: "Het type bepaalt wat * doet: getallen vermenigvuldigen, tekst herhalen." },

{ id: "p1-03", s: "d1.1", t: "s", k: "out", lv: 1,
  q: "Wat print deze code?",
  code: `duur = 12.345
print(f"{duur:.1f}s")`,
  out: "12.3s\n",
  o: ["<code>12.3s</code>", "<code>12.345s</code>", "<code>12s</code>", "<code>12.4s</code>"],
  a: [0],
  w: ["Juist. :.1f = één decimaal, afgerond.", "Het formaat :.1f rondt af op één decimaal.", ":.1f laat één decimaal staan.", "12.345 rondt af naar 12.3."],
  ex: "In een f-string bepaalt :.1f het aantal decimalen." },

{ id: "p1-04", s: "d1.1", t: "c", k: "fill", lv: 1,
  q: "De naam van een tabel komt binnen met spaties en hoofdletters. Vul de twee ____ in zodat <code>schoon</code> precies <code>silver.opnames</code> wordt.",
  start: `naam = "  Silver.Opnames  "
schoon = naam.____.____
print(schoon)`,
  tests: [`assert schoon == "silver.opnames", "schoon moet 'silver.opnames' zijn: zonder spaties en in kleine letters"`],
  must: [["\\.strip\\(\\)", "Gebruik strip() om de spaties aan begin en eind weg te halen."], ["\\.lower\\(\\)", "Gebruik lower() voor kleine letters."]],
  h: ["Er zijn twee tekstmethoden nodig: één voor de spaties, één voor de hoofdletters.",
      "Methoden kun je achter elkaar zetten: <code>tekst.a().b()</code>. Vergeet de haakjes niet.",
      "<code>naam.strip().lower()</code>"],
  sol: `naam = "  Silver.Opnames  "
schoon = naam.strip().lower()
print(schoon)`,
  ex: "strip() haalt spaties aan de randen weg, lower() maakt kleine letters; je kunt ze achter elkaar zetten.",
  x: "Een methode geeft een nieuwe tekst terug; de oude blijft ongewijzigd. Daarom kun je ketenen: <code>naam.strip().lower()</code>." },

{ id: "p1-05", s: "d1.1", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `uid = "model.zorg.fct_opnames"
print(uid.split(".")[-1])`,
  out: "fct_opnames\n",
  o: ["<code>fct_opnames</code>", "<code>model</code>", "<code>['model', 'zorg', 'fct_opnames']</code>", "<code>zorg.fct_opnames</code>"],
  a: [0],
  w: ["Juist. split maakt een list; [-1] is het laatste stuk.", "Dat is [0], het eerste stuk.", "Dat is de list zelf, zonder [-1].", "split knipt op elke punt."],
  ex: "split(\".\") maakt een list; [-1] pakt het laatste element." },

/* ---------- d1.2 Lists, dictionaries, tuples en sets ---------- */
{ id: "p1-06", s: "d1.2", t: "s", k: "", lv: 1,
  q: "Wat is het belangrijkste verschil tussen een list en een dictionary?",
  o: ["Een list heeft posities (0, 1, 2 …); een dict koppelt sleutels aan waarden", "Een list kan alleen tekst bevatten en een dict alleen getallen", "Een dict heeft altijd een vaste volgorde en een list niet", "Een list is niet aanpasbaar, een dict wel"],
  a: [0],
  w: ["Juist: <code>lagen[0]</code> tegenover <code>model[\"naam\"]</code>.", "Beide kunnen elk type bevatten.", "Juist een list heeft een vaste volgorde.", "Een list is wel aanpasbaar (append, remove); een tuple niet."],
  ex: "List: op positie. Dict: op sleutel." },

{ id: "p1-07", s: "d1.2", t: "c", k: "write", lv: 1,
  q: "Voeg <code>\"gold\"</code> toe aan het eind van de list <code>lagen</code> en print daarna het aantal lagen.",
  start: `lagen = ["bronze", "silver"]
# jouw code
`,
  tests: [`assert lagen == ["bronze", "silver", "gold"], "lagen moet bronze, silver, gold zijn, in die volgorde"`,
          `assert OUT.strip() == "3", "Print het aantal lagen (3), met len()"`],
  must: [["len\\(", "Gebruik len() om het aantal te tellen."]],
  not: [["lagen\\s*=\\s*\\[[^\\]]*gold", "Pas de bestaande list aan in plaats van een nieuwe te typen."]],
  h: ["Een list heeft een methode om iets aan het eind toe te voegen.",
      "<code>lagen.append(...)</code> en daarna <code>print(len(lagen))</code>.",
      "<code>lagen.append(\"gold\")</code>"],
  sol: `lagen = ["bronze", "silver"]
lagen.append("gold")
print(len(lagen))`,
  ex: "append() voegt één element toe aan het eind; len() telt de elementen.",
  x: "append verandert de list zelf (en geeft None terug). Schrijf dus niet <code>lagen = lagen.append(...)</code>." },

{ id: "p1-08", s: "d1.2", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `model = {"naam": "dim_patient", "materialized": "table"}
print(model.get("schema", "gold"))`,
  out: "gold\n",
  o: ["<code>gold</code>", "<code>None</code>", "Een KeyError, want schema bestaat niet", "<code>table</code>"],
  a: [0],
  w: ["Juist. De sleutel ontbreekt, dus get geeft de standaardwaarde.", "Zonder tweede argument zou het None zijn.", "Dat gebeurt bij <code>model[\"schema\"]</code>, niet bij get.", "Dat is de waarde van materialized."],
  ex: "d.get(sleutel, standaard) geeft de standaard als de sleutel ontbreekt; d[sleutel] geeft dan een KeyError." },

{ id: "p1-09", s: "d1.2", t: "c", k: "write", lv: 2,
  q: "Je hebt de modellen van gisteren en van vandaag. Maak een set <code>nieuw</code> met de modellen die vandaag zijn bijgekomen.",
  start: `gisteren = ["stg_opnames", "stg_patienten", "fct_opnames"]
vandaag = ["stg_opnames", "stg_patienten", "fct_opnames", "dim_afdeling"]
# jouw code
nieuw = ____
print(nieuw)`,
  tests: [`assert isinstance(nieuw, set), "nieuw moet een set zijn"`,
          `assert nieuw == {"dim_afdeling"}, "Alleen dim_afdeling is nieuw"`],
  not: [["nieuw\\s*=\\s*\\{\\s*[\"']dim", "Bereken het verschil in plaats van het antwoord uit te typen."]],
  h: ["Zet beide lists om naar een set met <code>set(...)</code>.",
      "Bij sets is <code>a - b</code> alles wat in a zit en niet in b.",
      "<code>nieuw = set(vandaag) - set(gisteren)</code>"],
  sol: `gisteren = ["stg_opnames", "stg_patienten", "fct_opnames"]
vandaag = ["stg_opnames", "stg_patienten", "fct_opnames", "dim_afdeling"]
nieuw = set(vandaag) - set(gisteren)
print(nieuw)`,
  ex: "Verschil tussen twee verzamelingen: set(a) - set(b).",
  x: "Sets zijn gemaakt voor dit soort vragen: verschil (<code>-</code>), overlap (<code>&amp;</code>) en samen (<code>|</code>). Bij grote lijsten is dit ook veel sneller dan zelf zoeken." },

{ id: "p1-10", s: "d1.2", t: "s", k: "", lv: 2,
  q: "<code>punt = (\"silver\", \"opnames\")</code>. Wat klopt?",
  o: ["Het is een tuple: je kunt hem lezen (<code>punt[0]</code>) maar niet aanpassen", "Het is een list met twee elementen, die je met append kunt aanvullen", "Het is een set; de volgorde kan dus veranderen", "Het is een dict met silver als sleutel en opnames als waarde"],
  a: [0],
  w: ["Juist. Handig voor vaste combinaties, zoals (schema, tabel).", "Ronde haakjes maken een tuple; een list heeft rechte haken.", "Een set heeft accolades.", "Een dict heeft accolades en dubbele punten."],
  ex: "Ronde haakjes = tuple: vast. Rechte haken = list. Accolades = set of dict." },

/* ---------- d1.3 If/else en loops ---------- */
{ id: "p1-11", s: "d1.3", t: "s", k: "out", lv: 1,
  q: "Wat print deze code?",
  code: `models = ["bronze", "silver", "gold"]

for model in models:
    print(model.upper())`,
  out: "BRONZE\nSILVER\nGOLD\n",
  o: ["BRONZE, SILVER en GOLD, elk op een eigen regel", "<code>['BRONZE', 'SILVER', 'GOLD']</code> op één regel", "Alleen <code>GOLD</code>, de laatste waarde", "bronze, silver en gold, in kleine letters"],
  a: [0],
  w: ["Juist. print draait één keer per ronde.", "print staat ín de lus en print één tekst per keer.", "print staat ín de lus (ingesprongen), dus elke ronde.", "upper() maakt hoofdletters."],
  ex: "Alles wat ingesprongen onder for staat, gebeurt één keer per element." },

{ id: "p1-12", s: "d1.3", t: "c", k: "fill", lv: 1,
  q: "Vul de ____ in zodat elke laag met het voorvoegsel <code>stg_</code> wordt geprint: <code>stg_bronze</code>, <code>stg_silver</code>, <code>stg_gold</code>.",
  start: `models = ["bronze", "silver", "gold"]

for model in models:
    print(____)`,
  tests: [`assert OUT.split() == ["stg_bronze", "stg_silver", "stg_gold"], "Verwacht: stg_bronze, stg_silver en stg_gold, elk op een regel"`],
  h: ["In de lus heet het huidige element <code>model</code>.",
      "Tekst plak je aan elkaar met + of met een f-string.",
      "<code>print(\"stg_\" + model)</code> of <code>print(f\"stg_{model}\")</code>"],
  sol: `models = ["bronze", "silver", "gold"]

for model in models:
    print(f"stg_{model}")`,
  ex: "In een for-lus gebruik je de lusvariabele (hier model) voor het huidige element.",
  x: "<code>\"stg_\" + model</code> en <code>f\"stg_{model}\"</code> doen hetzelfde. De f-string is handiger als er meer waarden in komen." },

{ id: "p1-13", s: "d1.3", t: "c", k: "write", lv: 2,
  q: "Print voor elk model met 0 rijen een regel <code>LEEG: &lt;model&gt;</code>. Gebruik een lus over <code>telling</code>.",
  start: `telling = {"stg_opnames": 1250, "stg_afas_uren": 0, "dim_afdeling": 42, "stg_hix_bedden": 0}
# jouw code
`,
  tests: [`assert OUT.strip().splitlines() == ["LEEG: stg_afas_uren", "LEEG: stg_hix_bedden"], "Verwacht precies twee regels: LEEG: stg_afas_uren en LEEG: stg_hix_bedden"`],
  must: [["for ", "Gebruik een for-lus over telling."], ["if ", "Gebruik if om te kiezen."]],
  not: [["print\\([\"']LEEG: stg", "Laat de lus de namen vinden; typ ze niet zelf in."]],
  h: ["Met <code>telling.items()</code> krijg je per ronde de sleutel én de waarde.",
      "<code>for model, rijen in telling.items():</code> en daarin een <code>if rijen == 0:</code>",
      "In de if: <code>print(f\"LEEG: {model}\")</code>"],
  sol: `telling = {"stg_opnames": 1250, "stg_afas_uren": 0, "dim_afdeling": 42, "stg_hix_bedden": 0}
for model, rijen in telling.items():
    if rijen == 0:
        print(f"LEEG: {model}")`,
  ex: "dict.items() geeft per ronde (sleutel, waarde); combineer met if om te filteren.",
  x: "Dit is een eerste datakwaliteitscheck: lege tabellen opsporen. Let op <code>==</code> (vergelijken) in de if, niet <code>=</code>." },

{ id: "p1-14", s: "d1.3", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `pogingen = 0
while pogingen < 3:
    pogingen += 1
print(pogingen)`,
  out: "3\n",
  o: ["<code>3</code>", "<code>2</code>", "<code>0</code>, <code>1</code> en <code>2</code> onder elkaar", "Niets: de lus stopt nooit"],
  a: [0],
  w: ["Juist. Bij 3 is de voorwaarde onwaar en stopt de lus.", "Na de ronde waarin pogingen 2 → 3 wordt, stopt hij pas.", "print staat ná de lus (niet ingesprongen).", "pogingen wordt elke ronde groter, dus de lus stopt."],
  ex: "while herhaalt zolang de voorwaarde waar is; wat niet ingesprongen is, komt pas erna." },

{ id: "p1-15", s: "d1.3", t: "c", k: "bug", lv: 2,
  q: "Deze code moet <code>Model faalde</code> printen, maar geeft een fout. Zoek en herstel de fout.",
  start: `status = "error"
if status = "error":
    print("Model faalde")`,
  tests: [`assert OUT.strip() == "Model faalde", "De code moet 'Model faalde' printen"`],
  h: ["Lees de foutmelding: welk type fout is het en op welke regel?",
      "In een if vergelijk je. Eén = geeft een waarde; vergelijken gaat anders.",
      "Vervang <code>=</code> door <code>==</code> in de if-regel."],
  sol: `status = "error"
if status == "error":
    print("Model faalde")`,
  ex: "= geeft een waarde, == vergelijkt. In een if hoort ==.",
  x: "Python geeft hier een SyntaxError: een toewijzing mag niet als voorwaarde. Daardoor vind je deze fout snel." },

/* ---------- d1.4 Functies en imports ---------- */
{ id: "p1-16", s: "d1.4", t: "c", k: "write", lv: 1,
  q: "Schrijf een functie <code>volledige_naam(schema, model)</code> die <code>schema.model</code> teruggeeft. Bijvoorbeeld <code>volledige_naam(\"silver\", \"opnames\")</code> → <code>\"silver.opnames\"</code>.",
  start: `def volledige_naam(schema, model):
    ____
`,
  tests: [`assert volledige_naam("silver", "opnames") == "silver.opnames", "volledige_naam('silver', 'opnames') moet 'silver.opnames' geven"`,
          `assert volledige_naam("gold", "dim_afdeling") == "gold.dim_afdeling", "Werkt niet voor andere invoer, bijv. ('gold', 'dim_afdeling')"`],
  must: [["return", "Geef de uitkomst terug met return (print alleen is niet genoeg)."]],
  h: ["Een functie geeft iets terug met <code>return</code>.",
      "Maak de tekst met een f-string van de twee parameters.",
      "<code>return f\"{schema}.{model}\"</code>"],
  sol: `def volledige_naam(schema, model):
    return f"{schema}.{model}"`,
  ex: "Een functie krijgt invoer via parameters en geeft de uitkomst terug met return.",
  x: "Met return kun je de uitkomst verder gebruiken: <code>tabel = volledige_naam(...)</code>. Met alleen print kan dat niet." },

{ id: "p1-17", s: "d1.4", t: "s", k: "out", lv: 1,
  q: "Wat print de laatste regel?",
  code: `def tel(rijen):
    print(len(rijen))

uitkomst = tel(["a", "b"])
print(uitkomst)`,
  out: "2\nNone\n",
  o: ["<code>None</code>", "<code>2</code>", "<code>['a', 'b']</code>", "Een TypeError"],
  a: [0],
  w: ["Juist. tel print 2, maar geeft niets terug; dan is de uitkomst None.", "2 wordt wel geprint, maar door de functie zelf (eerste regel uitvoer).", "De list wordt niet teruggegeven.", "Er gaat niets mis; de functie geeft gewoon None."],
  ex: "Zonder return geeft een functie None terug; print toont alleen iets op het scherm." },

{ id: "p1-18", s: "d1.4", t: "c", k: "write", lv: 2,
  q: "Je krijgt een lijst met dbt-modellen. Schrijf een functie <code>alleen_dims(modellen)</code> die alleen de modellen teruggeeft die met <code>dim_</code> beginnen, in dezelfde volgorde.",
  start: `def alleen_dims(modellen):
    # jouw code
    pass

print(alleen_dims(["stg_opnames", "dim_afdeling", "fct_opnames", "dim_datum"]))`,
  tests: [`assert alleen_dims(["stg_opnames", "dim_afdeling", "fct_opnames", "dim_datum"]) == ["dim_afdeling", "dim_datum"], "Verwacht ['dim_afdeling', 'dim_datum']"`,
          `assert alleen_dims([]) == [], "Een lege lijst moet een lege lijst opleveren"`,
          `assert alleen_dims(["fct_dim_mix", "dim_x"]) == ["dim_x"], "Alleen modellen die met dim_ BEGINNEN (fct_dim_mix niet)"`],
  h: ["Begin met een lege list en loop over <code>modellen</code>.",
      "<code>naam.startswith(\"dim_\")</code> zegt of de naam met dim_ begint; voeg die toe met append.",
      "<code>uit = []</code>, <code>for m in modellen:</code>, <code>if m.startswith(\"dim_\"): uit.append(m)</code>, en <code>return uit</code>"],
  sol: `def alleen_dims(modellen):
    uit = []
    for m in modellen:
        if m.startswith("dim_"):
            uit.append(m)
    return uit

print(alleen_dims(["stg_opnames", "dim_afdeling", "fct_opnames", "dim_datum"]))`,
  ex: "Filteren: lege list, lus, if, append, return.",
  x: "<code>\"dim_\" in m</code> zou ook <code>fct_dim_mix</code> pakken; <code>startswith</code> kijkt alleen naar het begin. Later leer je dit korter te schrijven met een comprehension." },

{ id: "p1-19", s: "d1.4", t: "s", k: "", lv: 1,
  q: "Je wilt <code>json.loads(...)</code> gebruiken. Wat zet je bovenaan het script?",
  o: ["<code>import json</code>", "<code>include json</code>", "<code>using json;</code>", "<code>require(\"json\")</code>"],
  a: [0],
  w: ["Juist. json zit in de standaardbibliotheek; installeren is niet nodig.", "Dat is geen Python.", "Dat is C#-achtig.", "Dat is JavaScript (Node)."],
  ex: "Modules laad je met import; daarna gebruik je module.functie()." },

{ id: "p1-20", s: "d1.4", t: "c", k: "write", lv: 3,
  q: "Schrijf <code>tabelnaam(model, schema=\"silver\")</code> die <code>schema.model</code> teruggeeft. Zonder schema wordt het <code>silver</code>.",
  start: `def tabelnaam(____):
    ____
`,
  tests: [`assert tabelnaam("opnames") == "silver.opnames", "Zonder schema: silver.opnames"`,
          `assert tabelnaam("opnames", "gold") == "gold.opnames", "Met schema gold: gold.opnames"`,
          `assert tabelnaam(model="x", schema="bronze") == "bronze.x", "Ook met namen (model=..., schema=...) moet het werken"`],
  h: ["Een standaardwaarde geef je in de definitie: <code>def f(a, b=\"x\"):</code>",
      "Parameters met een standaardwaarde komen ná de gewone parameters.",
      "<code>def tabelnaam(model, schema=\"silver\"):</code> en <code>return f\"{schema}.{model}\"</code>"],
  sol: `def tabelnaam(model, schema="silver"):
    return f"{schema}.{model}"`,
  ex: "Parameters met een standaardwaarde mag de aanroeper weglaten; ze staan achteraan.",
  x: "Zo maak je functies die in het gewone geval kort zijn (<code>tabelnaam(\"opnames\")</code>) en toch flexibel." },

/* ---------- d2.1 Code lezen, stap voor stap ---------- */
{ id: "p2-01", s: "d2.1", t: "s", k: "out", lv: 1,
  q: "Wat print deze code?",
  code: `totaal = 0
for n in [3, 5, 2]:
    totaal += n
print(totaal)`,
  out: "10\n",
  o: ["<code>10</code>", "<code>2</code>", "<code>3</code>, <code>8</code> en <code>10</code> onder elkaar", "<code>0</code>"],
  a: [0],
  w: ["Juist. 0 → 3 → 8 → 10.", "Dat is alleen de laatste n; += telt op.", "print staat na de lus, dus één keer.", "totaal wordt in de lus opgehoogd."],
  ex: "Houd per ronde bij wat elke variabele is: 0, 3, 8, 10." },

{ id: "p2-02", s: "d2.1", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `for status in ["success", "error", "success"]:
    if status == "error":
        print("stop")
        break
    print(status)`,
  out: "success\nstop\n",
  o: ["<code>success</code> en dan <code>stop</code>", "<code>success</code>, <code>stop</code>, <code>success</code>", "Alleen <code>stop</code>", "<code>success</code>, <code>error</code>, <code>success</code>"],
  a: [0],
  w: ["Juist. Bij error: stop printen en de lus verlaten.", "break stopt de hele lus; de derde ronde komt niet.", "De eerste ronde print success.", "error wordt nooit geprint: dan gaat de if-tak."],
  ex: "break stopt de lus direct; ook wat erna in dezelfde ronde staat, gebeurt niet." },

{ id: "p2-03", s: "d2.1", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `teller = 0

def verhoog():
    teller = 1

verhoog()
print(teller)`,
  out: "0\n",
  o: ["<code>0</code>", "<code>1</code>", "Een NameError", "<code>None</code>"],
  a: [0],
  w: ["Juist. teller in de functie is een nieuwe, lokale variabele.", "De functie verandert alleen haar eigen (lokale) teller.", "teller bestaat buiten de functie gewoon.", "print toont de waarde van teller, niet de uitkomst van verhoog."],
  ex: "Een waarde geven in een functie maakt een lokale variabele; de variabele buiten blijft gelijk." },

{ id: "p2-04", s: "d2.1", t: "s", k: "out", lv: 2,
  q: "Wat print deze code?",
  code: `a = ["bronze"]
b = a
b.append("silver")
print(len(a))`,
  out: "2\n",
  o: ["<code>2</code>", "<code>1</code>", "<code>0</code>", "Een fout: a en b zijn hetzelfde"],
  a: [0],
  w: ["Juist. a en b zijn twee namen voor dezelfde list.", "b = a maakt geen kopie; een wijziging via b zie je in a.", "Er staan elementen in.", "Twee namen voor één list mag gewoon."],
  ex: "b = a kopieert een list niet; gebruik a.copy() als je een kopie wilt." },

{ id: "p2-05", s: "d2.1", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>som_rijen(resultaten)</code> die het totaal van alle <code>\"rijen\"</code> optelt. Elke rij is een dict.",
  start: `def som_rijen(resultaten):
    # jouw code
    pass

data = [{"model": "stg_opnames", "rijen": 1250}, {"model": "dim_afdeling", "rijen": 42}]
print(som_rijen(data))`,
  tests: [`assert som_rijen([{"model": "a", "rijen": 1250}, {"model": "b", "rijen": 42}]) == 1292, "1250 + 42 = 1292"`,
          `assert som_rijen([]) == 0, "Een lege lijst geeft 0"`,
          `assert som_rijen([{"model": "x", "rijen": 5}]) == 5, "Eén resultaat met 5 rijen geeft 5"`],
  h: ["Begin met <code>totaal = 0</code> en loop over de resultaten.",
      "Elke r is een dict: de rijen staan in <code>r[\"rijen\"]</code>.",
      "<code>for r in resultaten: totaal += r[\"rijen\"]</code> en daarna <code>return totaal</code>"],
  sol: `def som_rijen(resultaten):
    totaal = 0
    for r in resultaten:
        totaal += r["rijen"]
    return totaal`,
  ex: "Optellen: begin bij 0, tel per ronde op, geef het totaal terug.",
  x: "Korter kan ook: <code>return sum(r[\"rijen\"] for r in resultaten)</code>. Eerst de lange vorm snappen, dan de korte." },

/* ---------- d2.2 Comprehensions en functies ---------- */
{ id: "p2-06", s: "d2.2", t: "s", k: "out", lv: 1,
  q: "Wat print deze code?",
  code: `lagen = ["bronze", "silver"]
print([l.upper() for l in lagen])`,
  out: "['BRONZE', 'SILVER']\n",
  o: ["<code>['BRONZE', 'SILVER']</code>", "<code>BRONZE SILVER</code>", "<code>['bronze', 'silver']</code>", "Een SyntaxError"],
  a: [0],
  w: ["Juist. Een comprehension maakt een nieuwe list.", "Er wordt één list geprint, met haken en aanhalingstekens.", "upper() wordt op elk element toegepast.", "Dit is geldige Python."],
  ex: "[expressie for x in lijst] maakt een nieuwe list met de expressie per element." },

{ id: "p2-07", s: "d2.2", t: "c", k: "fill", lv: 2,
  q: "Vul de ____ in zodat <code>fouten</code> alleen de modellen met status <code>error</code> bevat.",
  start: `resultaten = [
    {"model": "stg_opnames", "status": "success"},
    {"model": "fct_opnames", "status": "error"},
    {"model": "dim_afdeling", "status": "error"},
]
fouten = [r["model"] for r in resultaten if ____]
print(fouten)`,
  tests: [`assert fouten == ["fct_opnames", "dim_afdeling"], "Verwacht ['fct_opnames', 'dim_afdeling']"`],
  must: [["if\\s+r\\[[\"']status[\"']\\]", "Filter op r['status'] in de comprehension."]],
  h: ["Na <code>if</code> komt een voorwaarde die waar is voor de rijen die je wilt houden.",
      "De status van een rij staat in <code>r[\"status\"]</code>.",
      "<code>if r[\"status\"] == \"error\"</code>"],
  sol: `resultaten = [
    {"model": "stg_opnames", "status": "success"},
    {"model": "fct_opnames", "status": "error"},
    {"model": "dim_afdeling", "status": "error"},
]
fouten = [r["model"] for r in resultaten if r["status"] == "error"]
print(fouten)`,
  ex: "Met if achteraan in een comprehension houd je alleen de elementen die aan de voorwaarde voldoen.",
  x: "Dit is dezelfde filter als lege list + for + if + append, maar in één regel." },

{ id: "p2-08", s: "d2.2", t: "c", k: "write", lv: 2,
  q: "Schrijf <code>status_per_model(resultaten)</code> die een dict teruggeeft met model → status. Gebruik een dict-comprehension.",
  start: `def status_per_model(resultaten):
    return ____

print(status_per_model([{"model": "a", "status": "success"}, {"model": "b", "status": "error"}]))`,
  tests: [`assert status_per_model([{"model": "a", "status": "success"}, {"model": "b", "status": "error"}]) == {"a": "success", "b": "error"}, "Verwacht {'a': 'success', 'b': 'error'}"`,
          `assert status_per_model([]) == {}, "Lege invoer geeft een lege dict"`],
  must: [["\\{[^}]*:[^}]*for ", "Gebruik een dict-comprehension: {sleutel: waarde for ...}"]],
  h: ["Een dict-comprehension lijkt op een list-comprehension, maar met accolades en <code>sleutel: waarde</code>.",
      "De sleutel is <code>r[\"model\"]</code>, de waarde <code>r[\"status\"]</code>.",
      "<code>return {r[\"model\"]: r[\"status\"] for r in resultaten}</code>"],
  sol: `def status_per_model(resultaten):
    return {r["model"]: r["status"] for r in resultaten}`,
  ex: "{sleutel: waarde for x in lijst} bouwt een dict in één regel.",
  x: "Zo'n opzoek-dict is handig: daarna vind je de status van elk model direct met <code>status[\"fct_opnames\"]</code>." },

{ id: "p2-09", s: "d2.2", t: "s", k: "", lv: 2,
  q: "Welke regel geeft de namen van de modellen met meer dan 0 rijen? <code>telling</code> is een dict model → rijen.",
  o: ["<code>[m for m, n in telling.items() if n &gt; 0]</code>", "<code>[m for m in telling if telling &gt; 0]</code>", "<code>[telling.items() if n &gt; 0]</code>", "<code>[m for m, n in telling if n &gt; 0]</code>"],
  a: [0],
  w: ["Juist. items() geeft sleutel en waarde.", "telling &gt; 0 vergelijkt de hele dict met 0: TypeError.", "Er ontbreekt een for.", "Een lus over een dict geeft alleen sleutels; twee namen uitpakken lukt dan niet."],
  ex: "Over sleutel én waarde lopen: dict.items()." },

{ id: "p2-10", s: "d2.2", t: "c", k: "write", lv: 3,
  q: "Schrijf <code>aantal_per_status(resultaten)</code> die telt hoe vaak elke status voorkomt, als dict. Bijvoorbeeld <code>{\"success\": 2, \"error\": 1}</code>.",
  start: `def aantal_per_status(resultaten):
    # jouw code
    pass
`,
  tests: [`assert aantal_per_status([{"status": "success"}, {"status": "error"}, {"status": "success"}]) == {"success": 2, "error": 1}, "Verwacht {'success': 2, 'error': 1}"`,
          `assert aantal_per_status([]) == {}, "Lege invoer geeft {}"`,
          `assert aantal_per_status([{"status": "skipped"}]) == {"skipped": 1}, "Ook onbekende statussen tellen mee"`],
  h: ["Begin met een lege dict en loop over de resultaten.",
      "Ophogen als de sleutel misschien nog niet bestaat: <code>d[s] = d.get(s, 0) + 1</code>.",
      "<code>tel = {}</code>, <code>for r in resultaten: tel[r[\"status\"]] = tel.get(r[\"status\"], 0) + 1</code>, <code>return tel</code>"],
  sol: `def aantal_per_status(resultaten):
    tel = {}
    for r in resultaten:
        s = r["status"]
        tel[s] = tel.get(s, 0) + 1
    return tel`,
  ex: "Tellen per sleutel: d[k] = d.get(k, 0) + 1.",
  x: "De standaardbibliotheek heeft hier ook <code>collections.Counter</code> voor: <code>dict(Counter(r[\"status\"] for r in resultaten))</code>." },

/* ---------- d2.3 Fouten, debuggen en try/except ---------- */
{ id: "p2-11", s: "d2.3", t: "s", k: "", lv: 1,
  q: "<code>config = {\"materialized\": \"table\"}</code>. Wat gebeurt er bij <code>config[\"schema\"]</code>?",
  o: ["Een KeyError: de sleutel schema bestaat niet", "Je krijgt None terug, want de sleutel ontbreekt", "Je krijgt een lege tekst terug", "Python maakt de sleutel schema aan"],
  a: [0],
  w: ["Juist. Gebruik <code>config.get(\"schema\")</code> als hij kan ontbreken.", "Dat doet .get(), niet [ ].", "Nee.", "Lezen maakt geen sleutel aan; alleen toewijzen doet dat."],
  ex: "d[k] faalt met KeyError als k ontbreekt; d.get(k) geeft dan None." },

{ id: "p2-12", s: "d2.3", t: "s", k: "", lv: 1,
  q: "<code>print(\"Rijen: \" + rijen)</code> geeft <code>TypeError: can only concatenate str (not \"int\") to str</code>. Wat is een goede oplossing?",
  o: ["<code>print(f\"Rijen: {rijen}\")</code>", "<code>print(\"Rijen: \" + int(rijen))</code>", "De aanhalingstekens rond Rijen weghalen", "<code>print(\"Rijen: \" - rijen)</code>"],
  a: [0],
  w: ["Juist (of <code>str(rijen)</code>). Tekst + getal kan niet; zet het getal in de tekst.", "rijen is al een int; tekst + int blijft fout.", "Dan wordt Rijen een (onbekende) naam.", "Tekst min getal kan ook niet."],
  ex: "Tekst en getal plak je niet met +; gebruik een f-string of str()." },

{ id: "p2-13", s: "d2.3", t: "c", k: "bug", lv: 2,
  q: "Deze code moet de drie lagen printen, maar geeft een IndexError. Herstel de fout.",
  start: `lagen = ["bronze", "silver", "gold"]
for i in range(len(lagen) + 1):
    print(lagen[i])`,
  tests: [`assert OUT.split() == ["bronze", "silver", "gold"], "Verwacht bronze, silver en gold, elk één keer"`],
  h: ["Welke posities heeft een list van 3? Tellen begint bij 0.",
      "<code>range(len(lagen) + 1)</code> geeft 0, 1, 2 én 3. Positie 3 bestaat niet.",
      "Haal de <code>+ 1</code> weg, of loop direct: <code>for laag in lagen: print(laag)</code>."],
  sol: `lagen = ["bronze", "silver", "gold"]
for laag in lagen:
    print(laag)`,
  ex: "Posities lopen van 0 tot len-1; direct over de elementen lopen voorkomt deze fout.",
  x: "Deze 'off-by-one' is een klassieker. Met <code>for laag in lagen</code> heb je geen posities nodig en kan hij niet optreden." },

{ id: "p2-14", s: "d2.3", t: "c", k: "write", lv: 2,
  q: "Een CSV levert getallen als tekst, soms met rommel. Schrijf <code>naar_int(waarde)</code> die het getal teruggeeft, of <code>None</code> als het geen getal is.",
  start: `def naar_int(waarde):
    # jouw code
    pass
`,
  tests: [`assert naar_int("12") == 12, "'12' moet 12 worden"`,
          `assert naar_int(" 7 ") == 7, "Spaties eromheen mogen: ' 7 ' wordt 7"`,
          `assert naar_int("abc") is None, "'abc' is geen getal: geef None"`,
          `assert naar_int("") is None, "Een lege tekst geeft None"`],
  must: [["try:", "Gebruik try/except."], ["except\\s+ValueError", "Vang precies de fout die int() geeft bij geen getal: ValueError."]],
  h: ["<code>int(\"abc\")</code> geeft een ValueError. Die kun je opvangen.",
      "<code>try:</code> met daarin <code>return int(waarde)</code>, dan <code>except ValueError:</code>",
      "In de except: <code>return None</code>"],
  sol: `def naar_int(waarde):
    try:
        return int(waarde)
    except ValueError:
        return None`,
  ex: "try/except vangt een verwachte fout op; vang alleen het type dat je verwacht (hier ValueError).",
  x: "int() negeert spaties aan de randen al. Een kale <code>except:</code> zou ook bugs verbergen, zoals een typfout in een naam." },

{ id: "p2-15", s: "d2.3", t: "s", k: "improve", lv: 2,
  q: "Wat is het probleem met deze code?",
  code: `try:
    rijen = int(rij["aantal"])
except:
    rijen = 0`,
  o: ["De kale except vangt ook fouten die je niet verwacht", "try/except is in Python verboden in data-pipelines", "int() kan nooit een fout geven, dus de try is overbodig", "except moet altijd vóór try staan, anders vangt hij niets op"],
  a: [0],
  w: ["Juist. Vang <code>(ValueError, KeyError)</code> als je die echt verwacht, en zet stilzwijgend 0 alleen als dat inhoudelijk klopt.", "Het mag gewoon.", "int('abc') geeft een ValueError.", "try komt eerst."],
  ex: "Vang alleen de fouten die je verwacht; een kale except verbergt bugs." },

{ id: "p2-16", s: "d2.3", t: "c", k: "bug", lv: 3,
  q: "<code>aantal_fouten</code> geeft altijd <code>None</code>. Zoek en herstel de fout.",
  start: `def aantal_fouten(statussen):
    n = 0
    for s in statussen:
        if s == "error":
            n += 1

print(aantal_fouten(["success", "error", "error"]))`,
  tests: [`assert aantal_fouten(["success", "error", "error"]) == 2, "Twee keer error moet 2 geven"`,
          `assert aantal_fouten([]) == 0, "Lege lijst geeft 0"`],
  h: ["Wat geeft een functie terug als er geen return in staat?",
      "De functie rekent n wel uit, maar geeft het niet terug.",
      "Zet <code>return n</code> onderaan de functie, ná de lus (4 spaties ingesprongen)."],
  sol: `def aantal_fouten(statussen):
    n = 0
    for s in statussen:
        if s == "error":
            n += 1
    return n

print(aantal_fouten(["success", "error", "error"]))`,
  ex: "Zonder return geeft een functie None; let ook op waar return staat (na de lus, niet erin).",
  x: "Zet je <code>return n</code> ín de lus, dan stopt de functie al na het eerste element. De inspringing bepaalt waar hij hoort." },

/* ---------- d2.4 Code verbeteren ---------- */
{ id: "p2-17", s: "d2.4", t: "s", k: "improve", lv: 2,
  q: "Hoe schrijf je deze lus duidelijker?",
  code: `for i in range(len(modellen)):
    print(modellen[i])`,
  o: ["<code>for model in modellen: print(model)</code>", "<code>for i in modellen: print(modellen[i])</code>", "<code>while i &lt; len(modellen): print(modellen[i])</code>", "Zo laten; posities zijn altijd duidelijker"],
  a: [0],
  w: ["Juist. Direct over de elementen lopen is korter en kan geen IndexError geven.", "i is dan zelf al een naam; modellen[naam] geeft een TypeError.", "Langer, en je moet i zelf bijhouden.", "In Python is direct over de elementen lopen de gewone stijl."],
  ex: "Loop direct over elementen; gebruik enumerate() als je ook de positie nodig hebt." },

{ id: "p2-18", s: "d2.4", t: "s", k: "improve", lv: 2,
  q: "Wat is een betere versie van deze code?",
  code: `if laag == "bronze":
    schema = "brz"
elif laag == "silver":
    schema = "slv"
elif laag == "gold":
    schema = "gld"`,
  o: ["Een dict die laag op schema afbeeldt, en <code>schema = SCHEMA[laag]</code>", "Meer elif-takken toevoegen voor de zekerheid", "Alle drie de if-regels los zetten zonder elif", "Een while-lus die de lagen een voor een afloopt tot er een match is"],
  a: [0],
  w: ["Juist. Een vertaling is data; een dict maakt hem korter en makkelijk uit te breiden.", "Dat maakt het alleen langer.", "Dan worden alle drie gecontroleerd, maar het blijft herhaling.", "Onnodig ingewikkeld."],
  ex: "Een if/elif-reeks die alleen vertaalt, wordt een dict." },

{ id: "p2-19", s: "d2.4", t: "c", k: "improve", lv: 2,
  q: "Deze code werkt, maar is omslachtig. Herschrijf hem met een list-comprehension. <code>namen</code> moet hetzelfde blijven.",
  start: `resultaten = [{"model": "stg_opnames", "rijen": 10}, {"model": "stg_leeg", "rijen": 0}, {"model": "dim_afdeling", "rijen": 4}]
namen = []
for r in resultaten:
    if r["rijen"] > 0:
        namen.append(r["model"])
print(namen)`,
  tests: [`assert namen == ["stg_opnames", "dim_afdeling"], "namen moet ['stg_opnames', 'dim_afdeling'] blijven"`],
  must: [["namen\\s*=\\s*\\[.+\\bfor\\b.+\\bin\\b.+\\]", "Maak namen met één list-comprehension: namen = [... for ... in ... if ...]"]],
  not: [["\\.append\\(", "Met een comprehension heb je append niet meer nodig."]],
  h: ["Een comprehension: <code>[wat for x in lijst if voorwaarde]</code>.",
      "Wat: <code>r[\"model\"]</code>. Voorwaarde: <code>r[\"rijen\"] &gt; 0</code>.",
      "<code>namen = [r[\"model\"] for r in resultaten if r[\"rijen\"] &gt; 0]</code>"],
  sol: `resultaten = [{"model": "stg_opnames", "rijen": 10}, {"model": "stg_leeg", "rijen": 0}, {"model": "dim_afdeling", "rijen": 4}]
namen = [r["model"] for r in resultaten if r["rijen"] > 0]
print(namen)`,
  ex: "Lege list + for + if + append = één comprehension.",
  x: "Gebruik een comprehension voor eenvoudige filters en omzettingen. Wordt hij te lang of te ingewikkeld, dan is een gewone lus juist duidelijker." },

{ id: "p2-20", s: "d2.4", t: "s", k: "improve", lv: 3,
  q: "Je maakt een regel met alle gefaalde modellen, gescheiden door komma's. Wat is de beste aanpak?",
  code: `tekst = ""
for m in gefaald:
    tekst = tekst + m + ", "`,
  o: ["<code>tekst = \", \".join(gefaald)</code>", "<code>tekst = str(gefaald)</code>", "De lus houden en daarna <code>tekst[:-1]</code>", "<code>tekst = gefaald.join(\", \")</code>"],
  a: [0],
  w: ["Juist. join zet het scheidingsteken alleen tússen de elementen.", "Dan krijg je haken en aanhalingstekens erbij.", "Dan blijft er nog een komma staan (de spatie gaat weg).", "join is een methode van het scheidingsteken, niet van de list."],
  ex: "Teksten samenvoegen: scheidingsteken.join(lijst)." }

]);

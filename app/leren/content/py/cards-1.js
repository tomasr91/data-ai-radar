/* Python voor Analytics Engineers: uitlegkaartjes onderwerp 1 en 2, plus de begrippenlijst.
   Elk kaartje: één begrip, een brug naar SQL/dbt, een voorbeeld mét uitvoer (▶ Probeer) en een veelgemaakte fout.
   scripts/check_python_course.py controleert dat elk voorbeeld precies 'out' print en elke fout de genoemde fout geeft. */
Academy.addCards("py", [

/* ---------- d1.1 Variabelen, tekst en getallen ---------- */
{ id: "c-var", s: "d1.1", title: "Variabele: een naam voor een waarde",
  what: "Met <code>=</code> geef je een waarde een naam. Daarna gebruik je de naam in plaats van de waarde. Python onthoudt de laatste waarde die je gaf.",
  sql: "Lijkt op een alias of een dbt-<code>var()</code>: één naam die je overal kunt gebruiken.",
  code: `model = "stg_opnames"
rijen = 1250
rijen = rijen + 10
print(model, rijen)`,
  out: "stg_opnames 1260\n",
  fout: { text: "Een naam gebruiken vóórdat je hem een waarde gaf, of een typfout in de naam.", code: `print(Rijen)`, err: "NameError: name 'Rijen' is not defined" },
  terms: ["variabele", "waarde"] },

{ id: "c-types", s: "d1.1", title: "Types: tekst, getal, ja/nee",
  what: "Elke waarde heeft een type. <code>\"1250\"</code> (met aanhalingstekens) is tekst (<code>str</code>), <code>1250</code> is een geheel getal (<code>int</code>), <code>12.5</code> een kommagetal (<code>float</code>), <code>True</code>/<code>False</code> een <code>bool</code>. Het type bepaalt wat je ermee kunt.",
  sql: "Net als kolomtypes STRING, INT, DOUBLE en BOOLEAN. <code>int(\"12\")</code> is een CAST.",
  code: `print(type("1250").__name__, type(1250).__name__)
print("12" + "3")
print(12 + 3)
print(int("12") + 3)`,
  out: "str int\n123\n15\n15\n",
  fout: { text: "Tekst en getal met + samenvoegen. Python raadt niet wat je bedoelt.", code: `print("Rijen: " + 1250)`, err: "TypeError: can only concatenate str (not \"int\") to str" },
  terms: ["type", "str", "int", "float", "bool"] },

{ id: "c-methods", s: "d1.1", title: "Tekstmethoden: tekst bewerken",
  what: "Een methode is een functie die bij een type hoort; je roept hem aan met een punt: <code>tekst.lower()</code>. Een tekstmethode geeft een <b>nieuwe</b> tekst terug; de oude blijft gelijk.",
  sql: "Zoals <code>LOWER()</code>, <code>TRIM()</code>, <code>REPLACE()</code> en <code>SPLIT()</code> in SQL.",
  code: `naam = "  Silver.Opnames  "
schoon = naam.strip().lower()
print(schoon)
print(schoon.split("."))
print(schoon.startswith("silver"))`,
  out: "silver.opnames\n['silver', 'opnames']\nTrue\n",
  fout: { text: "Denken dat de methode de variabele zelf aanpast. Je moet het resultaat opslaan.", code: `naam = "STG"
naam.lower()
print(naam)`, err: "print geeft nog steeds STG" },
  terms: ["methode"] },

{ id: "c-fstring", s: "d1.1", title: "f-string: waarden in tekst",
  what: "Zet een <code>f</code> vóór de aanhalingstekens; alles tussen <code>{ }</code> wordt uitgerekend en ingevuld. Met <code>:.1f</code> kies je het aantal decimalen.",
  sql: "Zoals <code>CONCAT(model, ': ', rijen, ' rijen')</code>, maar leesbaarder. In dbt-Jinja: <code>{{ }}</code>.",
  code: `model, rijen, duur = "fct_opnames", 1250, 12.345
print(f"{model}: {rijen} rijen in {duur:.1f}s")`,
  out: "fct_opnames: 1250 rijen in 12.3s\n",
  fout: { text: "De f vergeten: dan worden de accolades letterlijk geprint.", code: `model = "x"
print("{model} faalde")`, err: "print geeft {model} faalde" },
  terms: ["f-string"] },

/* ---------- d1.2 Lists, dictionaries, tuples en sets ---------- */
{ id: "c-list", s: "d1.2", title: "List: rijtje op volgorde",
  what: "Een list houdt waarden op volgorde. Je pakt een element op positie, en tellen begint bij <b>0</b>. <code>-1</code> is de laatste. Met <code>append</code> voeg je toe, met <code>len</code> tel je.",
  sql: "Een list is één kolom met rijen, of een <code>ARRAY</code>. <code>len()</code> is <code>count(*)</code>.",
  code: `lagen = ["bronze", "silver"]
lagen.append("gold")
print(lagen[0], lagen[-1], len(lagen))`,
  out: "bronze gold 3\n",
  trace: { cols: ["positie", "0", "1", "2"], rows: [["waarde", "bronze", "silver", "gold"], ["of van achter", "-3", "-2", "-1"]] },
  fout: { text: "Positie 3 vragen in een list van 3. De laatste positie is len − 1.", code: `lagen = ["bronze", "silver", "gold"]
print(lagen[3])`, err: "IndexError: list index out of range" },
  terms: ["list", "element"] },

{ id: "c-dict", s: "d1.2", title: "Dictionary: opzoeken op sleutel",
  what: "Een dict koppelt een <b>sleutel</b> aan een <b>waarde</b>. Opzoeken gaat met <code>d[sleutel]</code>. Bestaat de sleutel misschien niet, gebruik dan <code>d.get(sleutel, standaard)</code>. Een sleutel komt maar één keer voor.",
  sql: "Een opzoektabel: zoals een JOIN op een sleutel, of een rij met kolomnaam → waarde. JSON-objecten worden in Python dicts.",
  code: `mat = {"stg_opnames": "view", "fct_opnames": "incremental"}
print(mat["fct_opnames"])
print(mat.get("dim_x", "onbekend"))
mat["dim_x"] = "table"
print(len(mat))`,
  out: "incremental\nonbekend\n3\n",
  fout: { text: "Een sleutel opvragen die er niet is, met [ ].", code: `mat = {"stg_opnames": "view"}
print(mat["dim_x"])`, err: "KeyError: 'dim_x'" },
  terms: ["dict", "sleutel"] },

{ id: "c-tupleset", s: "d1.2", title: "Tuple en set",
  what: "Een <b>tuple</b> <code>(\"silver\", \"opnames\")</code> is een vast rijtje: lezen mag, aanpassen niet. Een <b>set</b> <code>{\"a\", \"b\"}</code> bevat elke waarde maar één keer, zonder volgorde, en is gemaakt voor vergelijken.",
  sql: "Een set lijkt op <code>SELECT DISTINCT</code>. Het verschil <code>a - b</code> is <code>EXCEPT</code>, de overlap <code>a &amp; b</code> is <code>INTERSECT</code>.",
  code: `gisteren = {"stg_a", "stg_b"}
vandaag = {"stg_a", "stg_b", "dim_c"}
print(vandaag - gisteren)
print(len(set(["x", "x", "y"])))`,
  out: "{'dim_c'}\n2\n",
  fout: { text: "Een tuple aanpassen.", code: `punt = ("silver", "opnames")
punt[0] = "gold"`, err: "TypeError: 'tuple' object does not support item assignment" },
  terms: ["tuple", "set"] },

/* ---------- d1.3 If/else en loops ---------- */
{ id: "c-if", s: "d1.3", title: "if / elif / else: kiezen",
  what: "Python test de voorwaarden van boven naar beneden en voert alleen het <b>eerste</b> blok uit dat waar is. <code>==</code> vergelijkt; <code>=</code> geeft een waarde. Combineren met <code>and</code>, <code>or</code>, <code>not</code>.",
  sql: "Zoals <code>CASE WHEN ... THEN ... WHEN ... ELSE ... END</code>.",
  code: `rijen = 0
if rijen == 0:
    print("LEEG")
elif rijen < 10:
    print("KLEIN")
else:
    print("OK")`,
  out: "LEEG\n",
  fout: { text: "Eén = in een if. Python weigert dat al bij het lezen.", code: `status = "error"
if status = "error":
    print("faalde")`, err: "SyntaxError: invalid syntax" },
  terms: ["voorwaarde"] },

{ id: "c-indent", s: "d1.3", title: "Inspringen: wat hoort bij wat",
  what: "Na een regel die eindigt op <code>:</code> komt een <b>blok</b> dat 4 spaties inspringt. Alles wat even ver inspringt, hoort bij dat blok. Inspringing is in Python dus geen opmaak, maar betekenis.",
  sql: "Zoals <code>BEGIN ... END</code> of de haakjes rond een subquery: het bepaalt wat bij elkaar hoort.",
  code: `for laag in ["bronze", "silver"]:
    print("in de lus:", laag)
print("na de lus")`,
  out: "in de lus: bronze\nin de lus: silver\nna de lus\n",
  fout: { text: "Een blok vergeten in te springen.", code: `for laag in ["bronze"]:
print(laag)`, err: "IndentationError: expected an indented block" },
  terms: ["blok", "inspringing"] },

{ id: "c-for", s: "d1.3", title: "for: iets doen per element",
  what: "<code>for x in lijst:</code> herhaalt het blok één keer per element; <code>x</code> is steeds het huidige element. Over een dict loop je met <code>.items()</code>: dan krijg je sleutel én waarde.",
  sql: "SQL werkt op alle rijen tegelijk; in Python schrijf je zelf wat er per rij gebeurt.",
  code: `telling = {"stg_a": 1250, "stg_b": 0}
for model, rijen in telling.items():
    print(model, "leeg" if rijen == 0 else "ok")`,
  out: "stg_a ok\nstg_b leeg\n",
  trace: { cols: ["ronde", "model", "rijen", "print"], rows: [["1", "stg_a", "1250", "stg_a ok"], ["2", "stg_b", "0", "stg_b leeg"]] },
  fout: { text: "Over een dict lopen en twee namen verwachten zonder .items(). Zonder .items() krijg je alleen de sleutels.", code: `telling = {"stg_a": 1250}
for model, rijen in telling:
    print(model)`, err: "ValueError: too many values to unpack" },
  terms: ["lus", "iterabel"] },

{ id: "c-while", s: "d1.3", title: "while: herhalen zolang iets waar is",
  what: "<code>while voorwaarde:</code> herhaalt zolang de voorwaarde waar is. Gebruik het als je niet vooraf weet hoe vaak, bijvoorbeeld pagina's ophalen of opnieuw proberen. <code>break</code> stopt direct.",
  code: `poging = 0
while poging < 3:
    poging += 1
    print("poging", poging)`,
  out: "poging 1\npoging 2\npoging 3\n",
  fout: { text: "De voorwaarde wordt nooit onwaar: de lus stopt nooit. Hier wordt poging nooit verhoogd.", code: `poging = 0
while poging < 3:
    print("nog een keer")`, err: "loopt eindeloos (de app stopt na 8 seconden)" },
  terms: ["lus"] },

/* ---------- d1.4 Functies en imports ---------- */
{ id: "c-func", s: "d1.4", title: "Functie: een stuk code met een naam",
  what: "Met <code>def</code> maak je een functie. Invoer komt via <b>parameters</b>, de uitkomst gaat terug met <code>return</code>. Daarna roep je hem zo vaak aan als je wilt, met steeds andere invoer.",
  sql: "Lijkt op een dbt-macro: één keer schrijven, overal aanroepen met andere argumenten.",
  code: `def volledige_naam(schema, model):
    return f"{schema}.{model}"

print(volledige_naam("silver", "opnames"))
print(volledige_naam("gold", "dim_afdeling"))`,
  out: "silver.opnames\ngold.dim_afdeling\n",
  fout: { text: "Met te weinig argumenten aanroepen.", code: `def volledige_naam(schema, model):
    return f"{schema}.{model}"
volledige_naam("silver")`, err: "TypeError: volledige_naam() missing 1 required positional argument: 'model'" },
  terms: ["functie", "parameter", "argument"] },

{ id: "c-return", s: "d1.4", title: "return of print?",
  what: "<code>print</code> zet iets op het scherm, maar je kunt er niet mee verder. <code>return</code> geeft een waarde terug die je kunt opslaan en gebruiken. Een functie zonder return geeft <code>None</code>: \"niets\".",
  code: `def met_print(x):
    print(x * 2)

def met_return(x):
    return x * 2

a = met_print(5)
b = met_return(5)
print(a, b)`,
  out: "10\nNone 10\n",
  fout: { text: "Een return midden in een lus: de functie stopt dan al bij het eerste element.", code: `def tel(lijst):
    n = 0
    for x in lijst:
        n += 1
        return n
print(tel([1, 2, 3]))`, err: "geeft 1 in plaats van 3" },
  terms: ["return", "None"] },

{ id: "c-params", s: "d1.4", title: "Standaardwaarden en namen",
  what: "Een parameter met een standaardwaarde (<code>schema=\"silver\"</code>) mag de aanroeper weglaten. Je kunt argumenten ook met naam meegeven (<code>schema=\"gold\"</code>); dan maakt de volgorde niet uit.",
  sql: "Zoals een dbt-macro met <code>schema=none</code> als standaard.",
  code: `def tabelnaam(model, schema="silver"):
    return f"{schema}.{model}"

print(tabelnaam("opnames"))
print(tabelnaam("opnames", schema="gold"))`,
  out: "silver.opnames\ngold.opnames\n",
  fout: { text: "Een parameter met standaardwaarde vóór een gewone parameter zetten.", code: `def tabelnaam(schema="silver", model):
    pass`, err: "SyntaxError: parameter without a default follows parameter with a default" },
  terms: ["parameter"] },

{ id: "c-import", s: "d1.4", title: "import: code van anderen gebruiken",
  what: "Python heeft een grote standaardbibliotheek. Met <code>import json</code> laad je een module; daarna gebruik je <code>json.loads(...)</code>. Met <code>from pathlib import Path</code> haal je één naam binnen. Extra packages (zoals pandas) installeer je eerst met pip.",
  code: `import json
from pathlib import Path
cfg = json.loads('{"materialized": "view"}')
print(cfg["materialized"], Path("target") / "manifest.json")`,
  out: "view target/manifest.json\n",
  fout: { text: "Een module gebruiken zonder hem te importeren.", code: `cfg = json.loads("{}")`, err: "NameError: name 'json' is not defined" },
  terms: ["module", "import"] },

/* ---------- d2.1 Code lezen, stap voor stap ---------- */
{ id: "c-trace", s: "d2.1", title: "Code lezen: houd een tabelletje bij",
  what: "Lees regel voor regel en schrijf op welke waarde elke variabele heeft. Bij een lus maak je een rij per ronde. Zo voorspel je de uitvoer zonder te gokken.",
  code: `totaal = 0
for n in [3, 5, 2]:
    totaal += n
print(totaal)`,
  out: "10\n",
  trace: { cols: ["moment", "n", "totaal"], rows: [["start", "-", "0"], ["ronde 1", "3", "3"], ["ronde 2", "5", "8"], ["ronde 3", "2", "10"], ["print", "-", "10"]] },
  fout: { text: "print ín de lus zetten als je alleen het eindtotaal wilt. Let op de inspringing.", code: `totaal = 0
for n in [3, 5, 2]:
    totaal += n
    print(totaal)`, err: "print 3, 8 en 10 in plaats van alleen 10" },
  terms: ["trace"] },

{ id: "c-scope", s: "d2.1", title: "Scope: binnen en buiten een functie",
  what: "Een variabele die je ín een functie een waarde geeft, is <b>lokaal</b>: hij bestaat alleen tijdens die aanroep en verandert niets daarbuiten. Wil je iets naar buiten brengen, gebruik dan <code>return</code>.",
  sql: "Zoals een CTE: die bestaat alleen binnen de query waarin je hem maakt.",
  code: `teller = 0

def verhoog(t):
    t = t + 1
    return t

verhoog(teller)
print(teller)
teller = verhoog(teller)
print(teller)`,
  out: "0\n1\n",
  fout: { text: "Een variabele van buiten ophogen in een functie.", code: `teller = 0
def verhoog():
    teller += 1
verhoog()`, err: "UnboundLocalError: cannot access local variable 'teller'" },
  terms: ["scope"] },

{ id: "c-alias", s: "d2.1", title: "Twee namen, één list",
  what: "<code>b = a</code> maakt geen kopie: <code>a</code> en <code>b</code> wijzen naar dezelfde list. Pas je de list via <code>b</code> aan, dan zie je dat ook via <code>a</code>. Een echte kopie maak je met <code>a.copy()</code>.",
  code: `a = ["bronze"]
b = a
c = a.copy()
b.append("silver")
print(a, c)`,
  out: "['bronze', 'silver'] ['bronze']\n",
  fout: { text: "Een list doorgeven aan een functie die hem aanpast, en verwachten dat het origineel gelijk blijft.", code: `def voeg_toe(lijst):
    lijst.append("x")
orig = []
voeg_toe(orig)
print(orig)`, err: "print ['x']: het origineel is ook aangepast" },
  terms: ["list"] },

/* ---------- d2.2 Comprehensions en functies ---------- */
{ id: "c-listcomp", s: "d2.2", title: "List-comprehension: filteren en omzetten in één regel",
  what: "<code>[wat for x in lijst if voorwaarde]</code> maakt een nieuwe list. Lees hem als: <i>geef <b>wat</b>, voor elke <b>x</b> in de lijst, als de <b>voorwaarde</b> klopt</i>. Het doet hetzelfde als lege list + for + if + append.",
  sql: "<code>[r[\"model\"] for r in res if r[\"status\"] == \"error\"]</code> is <code>SELECT model FROM res WHERE status = 'error'</code>.",
  code: `res = [{"model": "a", "status": "success"}, {"model": "b", "status": "error"}]
fouten = [r["model"] for r in res if r["status"] == "error"]
print(fouten)`,
  out: "['b']\n",
  fout: { text: "De volgorde omdraaien: de for hoort na wat je wilt hebben.", code: `fouten = [for r in res: r["model"]]`, err: "SyntaxError: invalid syntax" },
  terms: ["comprehension"] },

{ id: "c-dictcomp", s: "d2.2", title: "Dict-comprehension: een opzoektabel bouwen",
  what: "<code>{sleutel: waarde for x in lijst}</code> maakt een dict. Handig om een lijst met resultaten om te zetten naar een opzoektabel, bijvoorbeeld model → status.",
  sql: "Zoals een kleine lookup-tabel (twee kolommen) die je daarna joint.",
  code: `res = [{"model": "a", "status": "success"}, {"model": "b", "status": "error"}]
status = {r["model"]: r["status"] for r in res}
print(status["b"])`,
  out: "error\n",
  fout: { text: "Dezelfde sleutel komt twee keer voor: de laatste wint en de eerste verdwijnt stil.", code: `d = {r: 1 for r in ["a", "a"]}
print(d)`, err: "print {'a': 1}: één sleutel" },
  terms: ["comprehension", "dict"] },

{ id: "c-combine", s: "d2.2", title: "Kleine functies combineren",
  what: "Maak functies die één ding doen, en bouw grotere stappen door ze te combineren. Elke kleine functie kun je los snappen en testen.",
  sql: "Zoals dbt-modellen: staging → intermediate → mart. Elke stap is klein en controleerbaar.",
  code: `def naam(uid):
    return uid.split(".")[-1]

def is_model(uid):
    return uid.startswith("model.")

uids = ["model.z.fct_a", "test.z.not_null_x", "model.z.dim_b"]
print([naam(u) for u in uids if is_model(u)])`,
  out: "['fct_a', 'dim_b']\n",
  terms: ["functie"] },

/* ---------- d2.3 Fouten, debuggen en try/except ---------- */
{ id: "c-errread", s: "d2.3", title: "Een foutmelding lezen",
  what: "Lees <b>van onder naar boven</b>. De laatste regel zegt welke fout het is en waarom, zoals <code>KeyError: 'schema'</code>. Daarboven staat op welke regel het gebeurde. Begin dus onderaan, niet bovenaan.",
  sql: "Net als bij een SQL-fout: eerst het type fout en de kolom of regel, dan pas de rest.",
  code: `cfg = {"materialized": "table"}
try:
    print(cfg["schema"])
except KeyError as fout:
    print("KeyError, ontbrekende sleutel:", fout)`,
  out: "KeyError, ontbrekende sleutel: 'schema'\n",
  terms: ["exception", "traceback"] },

{ id: "c-try", s: "d2.3", title: "try / except: een verwachte fout opvangen",
  what: "Zet de riskante regel in <code>try:</code>. Gaat het mis met de fout die je verwacht, dan gaat Python naar <code>except DieFout:</code> in plaats van te stoppen. Vang alleen fouten die je echt verwacht.",
  sql: "Zoals <code>TRY_CAST(waarde AS INT)</code>: geeft NULL in plaats van een fout.",
  code: `def naar_int(w):
    try:
        return int(w)
    except ValueError:
        return None

print(naar_int("12"), naar_int("abc"))`,
  out: "12 None\n",
  fout: { text: "Een kale <code>except:</code>. Die vangt ook je eigen typfouten, en dan zie je de echte bug nooit.", code: `try:
    rijen = int(rij["aantal"])
except:
    rijen = 0`, err: "elke fout wordt stil 0" },
  terms: ["exception"] },

{ id: "c-debug", s: "d2.3", title: "Debuggen: kijk wat er écht in zit",
  what: "Klopt de uitkomst niet, print dan tussenwaarden met <code>repr()</code> of <code>type()</code>. Vaak zit er iets anders in dan je denkt, zoals spaties, tekst in plaats van een getal, of een lege list. Maak het voorbeeld zo klein mogelijk.",
  code: `waarde = " 12 "
print(repr(waarde), type(waarde).__name__)
print(repr(waarde.strip()))`,
  out: "' 12 ' str\n'12'\n",
  terms: ["debuggen"] },

/* ---------- d2.4 Code verbeteren ---------- */
{ id: "c-direct", s: "d2.4", title: "Loop direct over de elementen",
  what: "<code>for model in modellen</code> is korter en veiliger dan <code>for i in range(len(modellen))</code>. Heb je de positie ook nodig, gebruik dan <code>enumerate</code>.",
  code: `modellen = ["stg_a", "stg_b"]
for i, model in enumerate(modellen, start=1):
    print(i, model)`,
  out: "1 stg_a\n2 stg_b\n",
  fout: { text: "Met posities werken en één te ver gaan.", code: `m = ["a", "b"]
for i in range(len(m) + 1):
    print(m[i])`, err: "IndexError: list index out of range" },
  terms: ["iterabel"] },

{ id: "c-truthy", s: "d2.4", title: "Kort testen: leeg is onwaar",
  what: "Lege dingen tellen in een if als onwaar: <code>\"\"</code>, <code>[]</code>, <code>{}</code>, <code>0</code> en <code>None</code>. Schrijf dus <code>if fouten:</code> in plaats van <code>if len(fouten) &gt; 0:</code>, en <code>if klaar:</code> in plaats van <code>if klaar == True:</code>.",
  code: `fouten = []
print("er zijn fouten" if fouten else "geen fouten")
beschrijving = "  "
print(not beschrijving.strip())`,
  out: "geen fouten\nTrue\n",
  terms: ["falsy"] },

{ id: "c-join", s: "d2.4", title: "join en dict in plaats van omwegen",
  what: "Teksten samenvoegen: <code>\", \".join(lijst)</code>. Dat zet het scheidingsteken alleen tússen de elementen. Een lange if/elif die alleen vertaalt, wordt een dict.",
  code: `gefaald = ["fct_a", "dim_b"]
print(", ".join(gefaald))
SCHEMA = {"bronze": "brz", "silver": "slv"}
print(SCHEMA["silver"])`,
  out: "fct_a, dim_b\nslv\n",
  fout: { text: "join aanroepen op de list in plaats van op het scheidingsteken.", code: `print(["a", "b"].join(", "))`, err: "AttributeError: 'list' object has no attribute 'join'" },
  terms: ["methode"] }

]);

Academy.addTerms("py", {
  "variabele": "Een naam die naar een waarde wijst, gemaakt met <code>naam = waarde</code>.",
  "waarde": "Het ding zelf: een tekst, getal, list, dict, enz.",
  "type": "Soort waarde (str, int, float, bool, list, dict …). Bepaalt wat je ermee kunt. <code>type(x)</code> laat het zien.",
  "str": "Tekst, tussen aanhalingstekens.",
  "int": "Geheel getal.",
  "float": "Kommagetal (met een punt: 12.5).",
  "bool": "True of False.",
  "list": "Rijtje waarden op volgorde, met rechte haken: <code>[1, 2]</code>. Aanpasbaar.",
  "element": "Eén waarde in een list (of set, tuple).",
  "dict": "Koppeling sleutel → waarde, met accolades: <code>{\"a\": 1}</code>.",
  "sleutel": "Het label waarmee je in een dict opzoekt (meestal tekst). Komt maar één keer voor.",
  "tuple": "Vast rijtje met ronde haakjes: <code>(\"silver\", \"opnames\")</code>. Niet aanpasbaar.",
  "set": "Verzameling unieke waarden zonder volgorde: <code>{\"a\", \"b\"}</code>.",
  "methode": "Functie die bij een type hoort, aangeroepen met een punt: <code>tekst.lower()</code>.",
  "f-string": "Tekst met een f ervoor; <code>{...}</code> wordt ingevuld: <code>f\"{model}\"</code>.",
  "voorwaarde": "Iets dat True of False oplevert, zoals <code>rijen == 0</code>.",
  "blok": "De ingesprongen regels onder een regel die op : eindigt.",
  "inspringing": "Spaties aan het begin van een regel (4 per niveau); bepaalt wat bij welk blok hoort.",
  "lus": "Herhaling: <code>for</code> (per element) of <code>while</code> (zolang iets waar is).",
  "iterabel": "Alles waar je met for overheen kunt lopen: list, tekst, dict, set, bestand …",
  "functie": "Stuk code met een naam, gemaakt met <code>def</code>, dat je kunt aanroepen.",
  "parameter": "De naam in de functiedefinitie die de invoer opvangt: <code>def f(model):</code>.",
  "argument": "De waarde die je meegeeft bij het aanroepen: <code>f(\"opnames\")</code>.",
  "return": "Geeft een waarde terug uit een functie en stopt de functie.",
  "None": "Python's \"niets\". Wat een functie zonder return teruggeeft.",
  "module": "Een Python-bestand (of standaardonderdeel zoals json) met functies die je kunt importeren.",
  "import": "Een module laden zodat je de functies ervan kunt gebruiken.",
  "trace": "Per stap opschrijven welke waarde elke variabele heeft.",
  "scope": "Waar een naam bestaat. Variabelen in een functie zijn lokaal.",
  "comprehension": "Korte schrijfwijze voor een lus die een list/dict/set maakt: <code>[x for x in ...]</code>.",
  "exception": "Een fout tijdens het draaien (KeyError, TypeError …). Kun je opvangen met try/except.",
  "traceback": "De foutmelding met het pad naar de regel waar het misging; lees hem van onder naar boven.",
  "debuggen": "Uitzoeken waarom code niet doet wat je verwacht.",
  "falsy": "Waarden die in een if als onwaar tellen: 0, \"\", [], {}, None, False.",
  "DataFrame": "Een tabel (rijen en kolommen) in pandas of Spark.",
  "Series": "Eén kolom van een pandas-DataFrame.",
  "JSON": "Tekstformaat voor data met objecten { } en lijsten [ ]; wordt in Python dict en list.",
  "YAML": "Tekstformaat voor configuratie (zoals dbt-YAML); inspringing en streepjes in plaats van haakjes.",
  "artefact": "Bestand dat dbt in target/ schrijft, zoals manifest.json en run_results.json.",
  "unique_id": "Volledige naam van een dbt-node: <code>soort.project.naam</code>, bijv. model.zorg.fct_opnames.",
  "transformatie": "Spark-stap die een nieuw plan maakt (select, filter, join); voert nog niets uit.",
  "actie": "Spark-stap die het werk start (count, display, write, collect).",
  "lazy": "Pas uitrekenen als het nodig is. Spark bouwt eerst een plan en rekent bij een actie.",
  "API": "Manier om via het netwerk met een systeem te praten; antwoorden zijn meestal JSON.",
  "token": "Geheime sleutel om bij een API in te loggen. Hoort nooit in code of Git.",
  "venv": "Virtuele omgeving: eigen set packages per project.",
  "package": "Map met modules (en __init__.py) die je kunt importeren; of een installeerbaar pakket via pip.",
  "assert": "Controle in code: <code>assert x == 3, \"uitleg\"</code> stopt met een fout als het niet klopt.",
  "fixture": "pytest: herbruikbare opzet of testdata, die een test via een parameter krijgt."
});

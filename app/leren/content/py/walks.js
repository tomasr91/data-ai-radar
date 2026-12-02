/* Python voor Analytics Engineers: "Zo werkt de oplossing" (code-opdrachten) en "Zo loopt de code" (wat doet deze code?).
   Per vraag: steps = [[codefragment, uitleg], ...], optioneel trace {cols, rows} en note. Getoond na het controleren. */
Academy.addWalks("py", {

/* ---------- onderwerp 1 ---------- */
"p1-01": { steps: [
  [`model = "stg_opnames"`, "Tekst tussen aanhalingstekens: een str."],
  [`rijen = 1250`, "Zonder aanhalingstekens: een int, waar je mee kunt rekenen."],
  [`print(f"{model}: {rijen} rijen")`, "De f-string vult {model} en {rijen} in. Spaties en de dubbele punt staan letterlijk in de tekst."]] },
"p1-02": { steps: [
  [`rijen = "1250"`, "Aanhalingstekens: rijen is tekst."],
  [`rijen * 2`, "Tekst keer 2 betekent: de tekst twee keer achter elkaar. Dat geeft \"12501250\". Met een int zou het 2500 zijn."]] },
"p1-03": { steps: [
  [`{duur:.1f}`, "Na de dubbele punt staat het formaat: .1f = kommagetal met 1 decimaal. 12.345 wordt afgerond tot 12.3."],
  [`"...s"`, "De s staat gewoon in de tekst, achter het getal."]] },
"p1-04": { steps: [
  [`naam.strip()`, "Haalt de spaties aan begin en eind weg: \"Silver.Opnames\"."],
  [`.lower()`, "Werkt op het resultaat van strip: \"silver.opnames\"."]],
  note: "Methoden achter elkaar lees je van links naar rechts; elke stap krijgt het resultaat van de vorige." },
"p1-05": { trace: { cols: ["stap", "waarde"], rows: [["uid", "\"model.zorg.fct_opnames\""], ["uid.split(\".\")", "['model', 'zorg', 'fct_opnames']"], ["[-1]", "'fct_opnames'"]] } },
"p1-07": { steps: [
  [`lagen.append("gold")`, "Voegt één element toe aan het eind; de list zelf verandert."],
  [`print(len(lagen))`, "len telt de elementen: 3."]] },
"p1-08": { steps: [
  [`model.get("schema", "gold")`, "get zoekt de sleutel schema. Die bestaat niet, dus get geeft het tweede argument terug: \"gold\"."]],
  note: "Met model[\"schema\"] was het een KeyError geweest." },
"p1-09": { steps: [
  [`set(vandaag)`, "Maakt een set: elke naam één keer, geschikt om te vergelijken."],
  [`set(vandaag) - set(gisteren)`, "Verschil: alles wat in vandaag zit en niet in gisteren. Dat is alleen dim_afdeling."]] },
"p1-11": { trace: { cols: ["ronde", "model", "print"], rows: [["1", "bronze", "BRONZE"], ["2", "silver", "SILVER"], ["3", "gold", "GOLD"]] },
  note: "print staat ingesprongen onder for, dus het gebeurt elke ronde." },
"p1-12": { steps: [
  [`for model in models:`, "In elke ronde is model één laag."],
  [`print(f"stg_{model}")`, "Zet stg_ vóór de naam en print het, één regel per ronde."]] },
"p1-13": { steps: [
  [`for model, rijen in telling.items():`, ".items() geeft per ronde de sleutel (model) en de waarde (rijen)."],
  [`if rijen == 0:`, "Alleen bij 0 rijen gaat Python het blok in."],
  [`print(f"LEEG: {model}")`, "Print de regel met de naam van het lege model."]],
  trace: { cols: ["ronde", "model", "rijen", "print?"], rows: [["1", "stg_opnames", "1250", "nee"], ["2", "stg_afas_uren", "0", "LEEG: stg_afas_uren"], ["3", "dim_afdeling", "42", "nee"], ["4", "stg_hix_bedden", "0", "LEEG: stg_hix_bedden"]] } },
"p1-14": { trace: { cols: ["controle", "pogingen", "pogingen < 3?"], rows: [["1", "0", "ja → +1"], ["2", "1", "ja → +1"], ["3", "2", "ja → +1"], ["4", "3", "nee → stop"]] },
  note: "print staat niet ingesprongen en komt dus ná de lus: één keer, met 3." },
"p1-15": { steps: [
  [`if status == "error":`, "== vergelijkt en geeft True of False. Eén = zou een waarde geven, en dat mag niet in een if."]] },
"p1-16": { steps: [
  [`def volledige_naam(schema, model):`, "Twee parameters: de functie krijgt bij elke aanroep twee waarden binnen."],
  [`return f"{schema}.{model}"`, "Maakt de tekst en geeft hem terug aan wie de functie aanriep."]] },
"p1-17": { steps: [
  [`tel(["a", "b"])`, "De functie print 2 (eerste regel uitvoer), maar heeft geen return."],
  [`uitkomst = ...`, "Zonder return krijgt uitkomst de waarde None."],
  [`print(uitkomst)`, "Print dus None."]] },
"p1-18": { steps: [
  [`uit = []`, "Begin met een lege list voor de resultaten."],
  [`for m in modellen:`, "Bekijk elk model één keer."],
  [`if m.startswith("dim_"):`, "Alleen als de naam met dim_ begint, en niet als dim_ ergens middenin staat."],
  [`uit.append(m)`, "Bewaar het model; de volgorde blijft gelijk."],
  [`return uit`, "Na de lus (niet erin!) de hele lijst teruggeven."]] },
"p1-20": { steps: [
  [`def tabelnaam(model, schema="silver"):`, "schema heeft een standaardwaarde. Laat de aanroeper hem weg, dan is het \"silver\"."],
  [`return f"{schema}.{model}"`, "Zelfde opbouw als volledige_naam, maar met een handige standaard."]] },

/* ---------- onderwerp 2 ---------- */
"p2-01": { trace: { cols: ["moment", "n", "totaal"], rows: [["start", "-", "0"], ["ronde 1", "3", "3"], ["ronde 2", "5", "8"], ["ronde 3", "2", "10"]] } },
"p2-02": { trace: { cols: ["ronde", "status", "wat gebeurt er"], rows: [["1", "success", "if niet waar → print success"], ["2", "error", "print stop, break → lus stopt"], ["3", "-", "komt niet meer"]] } },
"p2-03": { steps: [
  [`teller = 1`, "Binnen de functie maakt dit een nieuwe, lokale teller. De teller buiten blijft 0."],
  [`print(teller)`, "Buiten de functie: de oorspronkelijke teller, dus 0."]] },
"p2-04": { steps: [
  [`b = a`, "Geen kopie: b en a wijzen naar dezelfde list."],
  [`b.append("silver")`, "Past die ene list aan, dus ook a heeft nu 2 elementen."]] },
"p2-05": { steps: [
  [`totaal = 0`, "Begin bij 0, dan klopt het ook bij een lege lijst."],
  [`for r in resultaten: totaal += r["rijen"]`, "Elke r is een dict; tel zijn rijen erbij."],
  [`return totaal`, "Na de lus het totaal teruggeven."]] },
"p2-06": { steps: [
  [`[l.upper() for l in lagen]`, "Voor elke l in lagen: l.upper(). Het resultaat is een nieuwe list."]] },
"p2-07": { steps: [
  [`[r["model"] for r in resultaten if r["status"] == "error"]`, "Wat: r[\"model\"]. Over: elke r. Alleen als: de status error is. Net als SELECT model WHERE status = 'error'."]] },
"p2-08": { steps: [
  [`{r["model"]: r["status"] for r in resultaten}`, "Accolades en sleutel: waarde, dus een dict. Per resultaat één item: model → status."]] },
"p2-10": { steps: [
  [`tel = {}`, "Lege dict voor de tellingen."],
  [`tel[s] = tel.get(s, 0) + 1`, "Bestaat s nog niet, dan geeft get 0; daarna +1. Bestaat hij wel, dan de oude telling +1."],
  [`return tel`, "Klaar: per status het aantal."]] },
"p2-13": { steps: [
  [`for laag in lagen:`, "Loop direct over de elementen; posities zijn niet nodig, dus een IndexError kan niet meer."]],
  note: "range(len(lagen) + 1) gaf 0, 1, 2, 3, en positie 3 bestaat niet." },
"p2-14": { steps: [
  [`try: return int(waarde)`, "Probeer om te zetten. Lukt het, dan geeft de functie meteen het getal terug."],
  [`except ValueError: return None`, "int(\"abc\") en int(\"\") geven een ValueError. Die vangen we op en geven None."]] },
"p2-16": { steps: [
  [`return n`, "De functie rekende n wel uit, maar gaf het niet terug. Zet return na de lus, op de inspringing van for."]] },
"p2-19": { steps: [
  [`namen = [r["model"] for r in resultaten if r["rijen"] > 0]`, "Lege list + for + if + append in één regel: wat, over wat, en welke voorwaarde."]] },

/* ---------- onderwerp 3 ---------- */
"p3-02": { steps: [
  [`cfg = json.loads(tekst)`, "Van JSON-tekst naar een dict."],
  [`cfg["config"]["materialized"]`, "Eerst de dict onder config, daarin de waarde van materialized."]] },
"p3-03": { steps: [
  [`csv.DictReader(io.StringIO(csv_tekst))`, "StringIO laat de tekst eruitzien als een bestand; DictReader geeft per rij een dict met de kolomnamen uit de kopregel."],
  [`if rij["afdeling"] == afdeling: n += 1`, "Tel alleen de rijen van de gevraagde afdeling. Kolomvolgorde maakt niet uit, want we zoeken op naam."]] },
"p3-04": { steps: [
  [`data = yaml.safe_load(yml_tekst)`, "YAML wordt een dict met de sleutels version en models."],
  [`[m["name"] for m in data["models"]]`, "models is een list met een dict per model; pak van elk model de name. Kolomnamen zitten dieper en komen dus niet mee."]] },
"p3-07": { steps: [
  [`with open("samenvatting.json", "w") as f:`, "Bestand openen om te schrijven; with sluit het daarna vanzelf."],
  [`json.dump(samenvatting, f, indent=2)`, "dump (zonder s) schrijft naar het bestand; indent=2 maakt het leesbaar."],
  [`terug = json.load(f)`, "Bij het tweede open (lezen) haalt load de dict weer uit het bestand."]] },
"p3-09": { steps: [
  [`df["ligduur"] > 5`, "Geeft per rij True of False: [False, True, True, False]."],
  [`df[...]`, "Houdt alleen de rijen met True: opname 2 en 3."]] },
"p3-10": { steps: [
  [`df.groupby("afdeling")`, "Maakt groepen per afdeling."],
  [`.size()`, "Telt de rijen per groep."],
  [`.to_dict()`, "Zet het om naar een gewone dict: {'CARD': 2, 'NEUR': 1}."]] },
"p3-11": { steps: [
  [`df["afdeling"]`, "Eén naam: je krijgt één kolom, een Series."],
  [`df[["afdeling"]]`, "Een list met namen (dubbele haken): je krijgt een tabel, een DataFrame, ook met maar één kolom."]] },
"p3-12": { steps: [
  [`.groupby("afdeling")["ligduur"].mean()`, "Per afdeling het gemiddelde van ligduur: CARD (3 + 6) / 2 = 4.5, NEUR 8."]] },
"p3-15": { steps: [
  [`opnames.merge(afdelingen, on="afd_code", how="left")`, "LEFT JOIN op afd_code: alle opnames blijven. XXX vindt geen afdeling en krijgt een lege afd_naam (NaN)."]] },
"p3-17": { steps: [
  [`df = df.copy()`, "Werk op een kopie, zodat de DataFrame van de aanroeper niet stil verandert."],
  [`df["afdeling"] = df["afdeling"].fillna("onbekend")`, "fillna geeft een nieuwe kolom; die zet je terug op dezelfde plek."]] },
"p3-19": { steps: [
  [`pd.to_datetime(df["datum"])`, "Tekst wordt een echte datum."],
  [`.dt.month`, "Haal het maandnummer eruit: 11, 11, 12."],
  [`.value_counts().sort_index()`, "Tel per maand en sorteer op maandnummer; daarna omzetten naar een dict met gewone getallen."]] },
"p3-20": { steps: [
  [`pd.Series(["3", "10", "2"])`, "Aanhalingstekens: het is tekst."],
  [`.max()`, "Tekst vergelijkt teken voor teken: \"3\" begint met 3, en dat is meer dan de 1 van \"10\". Dus \"3\"."]] },

/* ---------- onderwerp 4 ---------- */
"p4-02": { steps: [
  [`node["config"]`, "Eerst de dict met de config."],
  [`["materialized"]`, "Daarin de waarde van materialized: incremental."]] },
"p4-03": { steps: [
  [`manifest["nodes"].values()`, "Alleen de details van elke node; de unique_id's (sleutels) hebben we hier niet nodig."],
  [`if n["resource_type"] == "model"`, "Tests, seeds en snapshots vallen af."],
  [`sorted(...)`, "Zet de namen op alfabet."]] },
"p4-04": { steps: [
  [`{n["name"]: n["config"]["materialized"] for n in ... if ...}`, "Een dict-comprehension met filter: per model naam → materialization."]] },
"p4-05": { steps: [
  [`soort, project, naam = uid.split(".")`, "split geeft drie delen; die gaan in volgorde naar de drie namen."]] },
"p4-06": { steps: [
  [`if n["resource_type"] != "model": continue`, "Geen model? Dan direct naar de volgende node."],
  [`n.get("description", "")`, "Ontbreekt description, dan een lege tekst in plaats van een KeyError."],
  [`if not ... .strip():`, "Na strip is \"   \" ook leeg; een lege tekst telt als onwaar, dus not maakt het waar."]] },
"p4-08": { steps: [
  [`for r in run_results["results"]:`, "Elk resultaat is een dict met een status."],
  [`if r["status"] == "error": n += 1`, "Tel alleen error; skipped en success tellen niet."]] },
"p4-09": { steps: [
  [`uid.startswith("model.")`, "Alleen modellen: tests hebben een unique_id die met test. begint."],
  [`uid.split(".")[-1]`, "De naam is het laatste deel van de unique_id."],
  [`return sorted(namen)`, "Op alfabet, zodat de uitkomst altijd gelijk is."]] },
"p4-11": { steps: [
  [`sum(r["execution_time"] for r in ...)`, "Telt alle looptijden op."],
  [`round(..., 1)`, "Rondt af op 1 decimaal."]] },
"p4-12": { steps: [
  [`sorted(..., key=lambda r: r["execution_time"], reverse=True)`, "Sorteer op looptijd, hoogste eerst. key zegt waarop."],
  [`rs[:n]`, "Neem de eerste n."],
  [`(naam, tijd)`, "Maak per resultaat een tuple met de korte naam en de tijd."]] },
"p4-13": { steps: [
  [`with open("run_results.json") as f: data = json.load(f)`, "Lees het bestand als dict."],
  [`len(data["results"])`, "Het aantal resultaten staat niet in een veld; je telt de list."]] },
"p4-14": { steps: [
  [`sorted(..., reverse=True)`, "b (7.5) komt vóór a (2.0)."],
  [`traag[0]["unique_id"]`, "Het eerste element, en daarvan de unique_id: model.z.b."]] },
"p4-15": { steps: [
  [`for k, n in manifest["nodes"].items()`, "k is de unique_id, n de details."],
  [`if uid in n["depends_on"]["nodes"]`, "Noemt deze node uid als ouder? Dan is het een kind."]] },
"p4-16": { steps: [
  [`gezien, te_doen = set(), [uid]`, "Wat we gevonden hebben, en wat we nog moeten bekijken."],
  [`huidig = te_doen.pop()`, "Pak een node om te bekijken."],
  [`for k in kinderen(manifest, huidig): ...`, "Elk kind dat nog niet gezien is: onthouden én later zelf bekijken (zo vind je ook kleinkinderen)."],
  [`return sorted(gezien)`, "Als te_doen leeg is, hebben we alles."]],
  trace: { cols: ["stap", "huidig", "nieuw", "te_doen"], rows: [["1", "s", "i", "[i]"], ["2", "i", "f, d", "[f, d]"], ["3", "d", "-", "[f]"], ["4", "f", "- (d al gezien)", "[]"]] } },
"p4-18": { steps: [
  [`s = [r["status"] for r in run_results["results"]]`, "Eerst alleen de statussen in een list."],
  [`s.count("success")`, "count telt hoe vaak iets in de list staat; zo ook voor error en skipped."],
  [`f"{...} geslaagd, ..."`, "De f-string maakt de regel. Binnen { } enkele aanhalingstekens, omdat de tekst zelf dubbele gebruikt."]] },

/* ---------- onderwerp 5 ---------- */
"p5-14": { steps: [
  [`", ".join(kolommen)`, "Zet komma + spatie tussen de kolomnamen, niet erachter."],
  [`f"SELECT {...} FROM {tabel}"`, "Plak het in de query."]] },
"p5-16": { steps: [
  [`antwoord.get("runs", [])`, "Geen runs in het antwoord? Dan een lege list in plaats van een KeyError."],
  [`r["state"].get("result_state")`, "Een lopende run heeft nog geen result_state; get geeft dan None, en dat is niet gelijk aan FAILED."]] },
"p5-17": { steps: [
  [`alles, token = [], None`, "Eerste pagina vraag je op zonder token."],
  [`alles.extend(pagina["items"])`, "extend voegt alle items los toe; append zou de hele list als één element toevoegen."],
  [`token = pagina.get("next_page_token")`, "Laatste pagina? Dan is er geen token en geeft get None."],
  [`if not token: break`, "Geen vervolg: stop de lus."]],
  trace: { cols: ["ronde", "token", "items", "alles"], rows: [["1", "None", "[1, 2]", "[1, 2]"], ["2", "p2", "[3, 4]", "[1, 2, 3, 4]"], ["3", "p3", "[5]", "[1, 2, 3, 4, 5] → stop"]] } },
"p5-20": { steps: [
  [`range(pogingen)`, "0, 1, 2, … tot pogingen − 1."],
  [`start * 2 ** i`, "2 ** i is 2 tot de macht i: 1, 2, 4, 8. Keer start."]] },

/* ---------- onderwerp 6 ---------- */
"p6-04": { steps: [
  [`if totaal == 0: return 0.0`, "Eerst het randgeval: delen door 0 kan niet."],
  [`return round(deel / totaal * 100, 1)`, "Daarna de gewone berekening, afgerond op 1 decimaal."]] },
"p6-09": { steps: [
  [`assert volledige_naam("silver", "opnames") == "silver.opnames"`, "Eerste controle: gewone invoer."],
  [`assert volledige_naam("gold", "dim_a") == "gold.dim_a"`, "Tweede controle met andere invoer. Daardoor faalt de test ook als de functie altijd hetzelfde antwoord geeft."]] },
"p6-11": { steps: [
  [`for k in ("schema", "materialized"):`, "Loop over de verplichte sleutels."],
  [`if k not in cfg: raise ValueError(f"ontbreekt: {k}")`, "Ontbreekt er een: stop met een fout die zegt welke."],
  [`return True`, "Alles aanwezig."]] },
"p6-18": { steps: [
  [`bekend_set = set(bekend)`, "Eén keer omzetten, vóór de lus."],
  [`[m for m in modellen if m not in bekend_set]`, "Opzoeken in een set is bijna direct; de volgorde van modellen blijft behouden."]] },
"p6-20": { steps: [
  [`range(0, len(ids), n)`, "Beginposities 0, n, 2n, …"],
  [`ids[i:i + n]`, "Een stuk van n elementen. Aan het eind geeft slicing gewoon minder, zonder fout."]] }

});

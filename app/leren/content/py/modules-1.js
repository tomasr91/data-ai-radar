/* Python voor Analytics Engineers: korte uitleg per onderwerp. Feiten uit docs.python.org, pandas.pydata.org,
   docs.getdbt.com (artefacten) en spark.apache.org (2 december 2026). Voorbeelden zijn fictief; nooit echte (patiënt)data. */
Academy.addModules("py", {

d1: { sections: [
  { sub: "d1.1", title: "Variabelen, tekst en getallen", body: `
<pre>model = "stg_opnames"     # str (tekst)
rijen = 1250              # int (geheel getal)
duur = 12.5               # float (kommagetal)
klaar = True              # bool
print(f"{model}: {rijen} rijen in {duur:.1f}s")</pre>
<ul>
<li>Een variabele is een naam voor een waarde. Het type volgt uit de waarde; <code>type(x)</code> laat het zien.</li>
<li>Tekst bewerken: <code>.strip()</code> (spaties weg), <code>.lower()</code>/<code>.upper()</code>, <code>.replace()</code>, <code>.startswith()</code>, <code>.split(",")</code>.</li>
<li>Omzetten: <code>int("12")</code>, <code>str(12)</code>, <code>float("1.5")</code>. <code>"12" + 1</code> geeft een TypeError.</li>
<li>f-string: <code>f"{waarde}"</code> zet waarden in tekst; <code>{x:.1f}</code> = één decimaal.</li>
</ul>` },
  { sub: "d1.2", title: "Lists, dictionaries, tuples en sets", body: `
<pre>lagen = ["bronze", "silver"]          # list: volgorde, aanpasbaar
lagen.append("gold")
model = {"naam": "dim_afdeling", "materialized": "table"}   # dict: sleutel → waarde
model["naam"]; model.get("schema", "gold")
punt = ("silver", "opnames")          # tuple: vast, niet aanpasbaar
uniek = {"stg_a", "stg_b"}            # set: uniek, geen volgorde</pre>
<ul>
<li>List-posities beginnen bij 0: <code>lagen[0]</code>, laatste: <code>lagen[-1]</code>, aantal: <code>len(lagen)</code>.</li>
<li><code>d["x"]</code> geeft een KeyError als x ontbreekt; <code>d.get("x", standaard)</code> niet.</li>
<li>Sets: <code>a - b</code> (verschil), <code>a &amp; b</code> (overlap), <code>a | b</code> (samen). <code>x in set</code> is snel.</li>
</ul>` },
  { sub: "d1.3", title: "If/else en loops", body: `
<pre>for model, rijen in telling.items():
    if rijen == 0:
        print("LEEG:", model)
    elif rijen &lt; 10:
        print("KLEIN:", model)
    else:
        continue</pre>
<ul>
<li>Na een regel met <code>:</code> springt het blok 4 spaties in.</li>
<li><code>==</code> vergelijkt, <code>=</code> geeft een waarde. Combineren: <code>and</code>, <code>or</code>, <code>not</code>.</li>
<li><code>for</code> loopt over een list, tekst of dict (<code>.items()</code> geeft sleutel én waarde). <code>range(3)</code> = 0, 1, 2.</li>
<li><code>while</code> herhaalt zolang een voorwaarde waar is; zorg dat die ooit onwaar wordt. <code>break</code> stopt de lus.</li>
</ul>` },
  { sub: "d1.4", title: "Functies en imports", body: `
<pre>import json
from pathlib import Path

def tabelnaam(model, schema="silver"):
    """Geeft schema.model terug."""
    return f"{schema}.{model}"

tabelnaam("opnames")              # 'silver.opnames'
tabelnaam("opnames", "gold")      # 'gold.opnames'</pre>
<ul>
<li><code>return</code> geeft een waarde terug; een functie zonder return geeft <code>None</code>. <code>print</code> toont alleen.</li>
<li>Parameters met een standaardwaarde (<code>schema="silver"</code>) mag je weglaten.</li>
<li><code>import json</code> laadt een module uit de standaardbibliotheek; daarna <code>json.loads(...)</code>.</li>
</ul>` }
] },

d2: { sections: [
  { sub: "d2.1", title: "Code lezen, stap voor stap", body: `
<ul>
<li>Lees van boven naar beneden en houd per regel bij welke waarde elke variabele heeft (een "trace").</li>
<li>In een lus: schrijf per ronde de waarden op. Bij <code>break</code> stopt de lus direct.</li>
<li><b>Scope</b>: een variabele die je ín een functie een waarde geeft, is lokaal. Hij verandert de variabele buiten de functie niet.</li>
<li>Twee namen kunnen naar dezelfde list wijzen: <code>b = a</code> kopieert niet. <code>b = a.copy()</code> wel.</li>
</ul>` },
  { sub: "d2.2", title: "Comprehensions en functies", body: `
<pre>namen = [r["model"] for r in resultaten]                       # alles
fouten = [r["model"] for r in resultaten if r["status"] == "error"]   # met filter
status = {r["model"]: r["status"] for r in resultaten}          # dict</pre>
<ul>
<li>Een comprehension is een korte for-lus die een nieuwe list (of dict/set) maakt.</li>
<li>Houd functies klein: één taak, invoer via parameters, uitkomst via <code>return</code>. Dan kun je ze combineren en testen.</li>
</ul>` },
  { sub: "d2.3", title: "Fouten, debuggen en try/except", body: `
<ul>
<li>Lees een foutmelding van onder naar boven: de laatste regel zegt welk type fout en waarom; daarboven staat het regelnummer.</li>
<li>Veel voorkomend: <code>NameError</code> (naam bestaat niet), <code>TypeError</code> (types passen niet), <code>KeyError</code> (sleutel ontbreekt), <code>IndexError</code> (positie bestaat niet), <code>IndentationError</code>.</li>
<li>Debuggen: <code>print()</code> tussenwaarden, of maak het voorbeeld kleiner tot de fout duidelijk is.</li>
</ul>
<pre>try:
    rijen = int(waarde)
except ValueError:
    rijen = None</pre>
<p>Vang alleen fouten die je verwacht. Een kale <code>except:</code> verbergt ook echte bugs.</p>` },
  { sub: "d2.4", title: "Code verbeteren", body: `
<ul>
<li>Loop direct over items: <code>for model in modellen</code> in plaats van <code>for i in range(len(modellen))</code>.</li>
<li><code>if klaar:</code> in plaats van <code>if klaar == True:</code>.</li>
<li>Een lange if/elif-reeks die alleen vertaalt, kan vaak een dict worden.</li>
<li>Tekst samenvoegen: <code>", ".join(lijst)</code>. Herhaalde code: maak er een functie van.</li>
</ul>` }
] },

d3: { sections: [
  { sub: "d3.1", title: "Bestanden: CSV, JSON en YAML", body: `
<pre>import json, csv, io
cfg = json.loads('{"materialized": "table"}')        # tekst → dict
with open("samenvatting.json", "w") as f:
    json.dump(cfg, f, indent=2)                      # dict → bestand
rijen = list(csv.DictReader(io.StringIO(tekst)))     # CSV → list met dicts

import yaml                                          # PyYAML
schema = yaml.safe_load(yml_tekst)</pre>
<ul>
<li><code>loads</code>/<code>dumps</code> werken met tekst, <code>load</code>/<code>dump</code> met een bestand.</li>
<li><code>with open(...)</code> sluit het bestand vanzelf, ook bij een fout.</li>
<li>Gebruik <code>yaml.safe_load</code>, niet <code>yaml.load</code> zonder Loader: safe_load maakt alleen gewone types.</li>
</ul>` },
  { sub: "d3.2", title: "pandas: filteren en groeperen", body: `
<pre>import pandas as pd
df = pd.DataFrame({"afdeling": ["CARD", "NEUR", "CARD"], "ligduur": [3, 8, 6]})
lang = df[df["ligduur"] &gt; 5]
per_afd = df.groupby("afdeling")["ligduur"].mean()
df[(df["afdeling"] == "CARD") &amp; (df["ligduur"] &gt; 5)]</pre>
<ul>
<li>Een DataFrame is een tabel in het geheugen; één kolom is een Series.</li>
<li>Filters combineer je met <code>&amp;</code> en <code>|</code>, met haakjes om elke voorwaarde (niet <code>and</code>/<code>or</code>).</li>
<li><code>groupby(...).size()</code> telt rijen, <code>.agg(...)</code> doet meerdere berekeningen.</li>
<li>pandas draait op één machine; voor grote data gebruik je Spark in Databricks.</li>
</ul>` },
  { sub: "d3.3", title: "Joins, lege waarden, types en datums", body: `
<pre>samen = opnames.merge(afdelingen, on="afd_code", how="left")
df.isna().sum()                       # lege waarden per kolom
df["afdeling"] = df["afdeling"].fillna("onbekend")
df["rijen"] = df["rijen"].astype(int)
df["datum"] = pd.to_datetime(df["datum"])
df["maand"] = df["datum"].dt.month</pre>
<ul>
<li><code>how="left"</code> houdt alle rijen links; zonder match krijg je NaN (leeg).</li>
<li>Getallen als tekst sorteren alfabetisch: <code>"3" &gt; "10"</code>. Zet ze eerst om.</li>
</ul>` }
] },

d4: { sections: [
  { sub: "d4.1", title: "manifest.json en modelmetadata", body: `
<p>Na <code>dbt parse</code>, <code>compile</code>, <code>run</code> of <code>build</code> staan in <code>target/</code> JSON-bestanden (artefacten). <code>manifest.json</code> beschrijft het hele project. Vereenvoudigd:</p>
<pre>{"nodes": {
   "model.zorg.stg_opnames": {
      "resource_type": "model", "name": "stg_opnames",
      "config": {"materialized": "view"},
      "description": "",
      "depends_on": {"nodes": ["source.zorg.hix.opnames"]}}}}</pre>
<ul>
<li><code>nodes</code> is een dict: sleutel = unique_id, waarde = details. Loop met <code>.items()</code> of <code>.values()</code>.</li>
<li>Filter op <code>resource_type</code> (model, test, seed, snapshot).</li>
<li>Geneste waarden: <code>node["config"]["materialized"]</code>; met <code>.get()</code> als iets kan ontbreken.</li>
</ul>` },
  { sub: "d4.2", title: "run_results.json en testresultaten", body: `
<pre>{"results": [
   {"unique_id": "model.zorg.fct_opnames", "status": "error", "execution_time": 4.2},
   {"unique_id": "test.zorg.not_null_...", "status": "fail", "execution_time": 0.8}],
 "elapsed_time": 31.5}</pre>
<ul>
<li>Modellen: status <code>success</code>, <code>error</code> of <code>skipped</code>. Tests: <code>pass</code>, <code>fail</code>, <code>warn</code> of <code>error</code>.</li>
<li>Het type staat vooraan in de unique_id: <code>uid.split(".")[0]</code>; de naam achteraan: <code>uid.split(".")[-1]</code>.</li>
<li>Sorteren op tijd: <code>sorted(results, key=lambda r: r["execution_time"], reverse=True)</code>.</li>
</ul>` },
  { sub: "d4.3", title: "Afhankelijkheden, logging en rapporten", body: `
<ul>
<li><code>depends_on.nodes</code> zegt waar een model van afhangt (upstream). Downstream vind je door alle nodes te doorzoeken naar wie jóu noemt.</li>
<li>Alles erna (ook indirect): herhaal die stap voor elk gevonden model; houd een set bij van wat je al hebt.</li>
<li>Gebruik <code>logging</code> in plaats van <code>print</code> in scripts: niveaus (DEBUG, INFO, WARNING, ERROR), tijd erbij, en je kunt het aan of uit zetten.</li>
<li>Rapport: tel per status en maak één duidelijke regel of tabel, bijvoorbeeld als stap na <code>dbt build</code> in CI.</li>
</ul>` }
] },

d5: { sections: [
  { sub: "d5.1", title: "PySpark en Spark DataFrames", body: `
<pre>from pyspark.sql import functions as F
df = spark.read.table("zorg.silver.opnames")
lang = df.filter(F.col("ligduur") &gt; 5).select("afdeling", "ligduur")
display(lang)        # in een Databricks-notebook; elders lang.show()</pre>
<ul>
<li>In een Databricks-notebook staat <code>spark</code> al klaar.</li>
<li>Een Spark DataFrame is verdeeld over het cluster en lazy: transformaties (filter, select) bouwen een plan; een actie (count, show, write) voert het uit.</li>
<li>DataFrames veranderen niet: <code>df = df.withColumn(...)</code> geeft een nieuwe terug.</li>
<li>Filters combineren: <code>(F.col("a") &gt; 1) &amp; (F.col("b") == "x")</code>.</li>
</ul>` },
  { sub: "d5.2", title: "Transformaties, joins en SQL vanuit Python", body: `
<pre>df = df.withColumn("lang", F.when(F.col("ligduur") &gt; 5, "ja").otherwise("nee"))
samen = opnames.join(afdelingen, on="afd_code", how="left")
per_afd = df.groupBy("afdeling").agg(F.avg("ligduur").alias("gem"))
df.createOrReplaceTempView("opn")
spark.sql("SELECT afdeling, count(*) FROM opn WHERE jaar = :jaar GROUP BY 1", args={"jaar": 2026})
per_afd.write.mode("overwrite").saveAsTable("zorg.gold.ligduur")</pre>
<ul>
<li>Laat Spark het werk doen (groupBy, join); haal geen grote data naar Python met <code>collect()</code>.</li>
<li>Waarden in SQL: parameters (<code>:naam</code> met <code>args</code>), geen f-string met invoer.</li>
</ul>` },
  { sub: "d5.3", title: "Databricks-API", body: `
<ul>
<li>De REST-API en de Databricks SDK for Python (<code>databricks-sdk</code>, <code>WorkspaceClient</code>) laten je jobs, runs en clusters beheren vanuit code.</li>
<li>Antwoorden zijn JSON: in Python dicts en lists. Lijsten komen vaak in pagina's: vraag de volgende pagina zolang er een vervolgtoken is.</li>
<li>Geheimen nooit in code of Git: gebruik OAuth, omgevingsvariabelen of <code>dbutils.secrets.get(scope, key)</code>.</li>
<li>Tijdelijke fouten: opnieuw proberen met oplopende wachttijd (1, 2, 4 seconden …).</li>
</ul>` }
] },

d6: { sections: [
  { sub: "d6.1", title: "Structuur, packages en omgevingen", body: `
<pre>mijn_project/
  src/rapport/__init__.py
  src/rapport/artefacten.py
  tests/test_artefacten.py
  requirements.txt
  .gitignore

if __name__ == "__main__":
    main()</pre>
<ul>
<li>Een <b>virtual environment</b> (<code>python -m venv .venv</code>) geeft elk project eigen packages.</li>
<li><code>requirements.txt</code> legt versies vast; installeren met <code>pip install -r requirements.txt</code>.</li>
<li><code>if __name__ == "__main__":</code> draait alleen als je het bestand direct start, niet bij een import.</li>
<li>Instellingen en geheimen uit omgevingsvariabelen (<code>os.environ.get(...)</code>), niet in de code.</li>
</ul>` },
  { sub: "d6.2", title: "Logging en testen met pytest", body: `
<pre>import logging
logging.basicConfig(level=logging.INFO)
log = logging.getLogger(__name__)
log.warning("Model %s faalde", naam)

# tests/test_artefacten.py
import pytest
def test_tabelnaam():
    assert tabelnaam("opnames") == "silver.opnames"
def test_fout():
    with pytest.raises(ValueError):
        controleer_config({})</pre>
<ul>
<li>Niveaus van laag naar hoog: DEBUG, INFO, WARNING, ERROR, CRITICAL. Met level INFO zie je DEBUG niet.</li>
<li>pytest vindt bestanden <code>test_*.py</code> en functies <code>test_*</code>; een gewone <code>assert</code> is de controle.</li>
</ul>` },
  { sub: "d6.3", title: "API's, Git, scripts en snelheid", body: `
<ul>
<li><code>requests.get(url, timeout=10)</code> en daarna <code>r.raise_for_status()</code>: nooit eindeloos wachten, fouten niet negeren.</li>
<li>Git: zet <code>.env</code>, tokens en <code>.venv/</code> in <code>.gitignore</code>. Kleine commits met een duidelijke boodschap.</li>
<li>Herbruikbaar script: functies + <code>argparse</code> voor opties, zodat je het met andere invoer kunt draaien.</li>
<li>Snelheid: <code>x in set</code> is veel sneller dan <code>x in list</code> bij grote aantallen; verwerk grote bestanden regel voor regel.</li>
</ul>` }
] }

});

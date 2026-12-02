"""Controleert de Python-cursus in Leren met echte Python (CPython, met pandas en PyYAML).

- Code-opdrachten (t: "c"): de voorbeeldoplossing moet alle controles halen (tests én must/not);
  de startcode mag ze níet allemaal halen (anders toetst de vraag niets). Elke code in 'bad' moet ook falen.
- 'Wat doet deze code?' (veld code + out): de code moet precies 'out' printen.
Gebruik: python3 scripts/check_python_course.py   (0 fouten = goed)
"""
import contextlib, io, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def run(code, tests):
    """Zelfde gedrag als js/pyrun.js: code draaien met opgevangen print, daarna elke controle apart."""
    out, ns = io.StringIO(), {"__name__": "__main__"}
    res = {"err": None, "checks": []}
    cwd = os.getcwd()
    with tempfile.TemporaryDirectory() as tmp:
        os.chdir(tmp)
        try:
            with contextlib.redirect_stdout(out):
                try:
                    exec(compile(code, "jouw_code.py", "exec"), ns)
                except BaseException as e:  # noqa: BLE001
                    res["err"] = f"{type(e).__name__}: {e}"
                ns["OUT"] = out.getvalue()
                if res["err"] is None:
                    for t in tests:
                        try:
                            exec(compile(t, "controle.py", "exec"), ns)
                            res["checks"].append(None)
                        except BaseException as e:  # noqa: BLE001
                            res["checks"].append(f"{type(e).__name__}: {e}")
        finally:
            os.chdir(cwd)
    res["out"] = out.getvalue()
    return res


def static(q, code):
    msgs = []
    if re.search(r"_{4,}", code):
        msgs.append("bevat nog ____")
    for rx, msg in q.get("must", []):
        if not re.search(rx, code, re.M):
            msgs.append("must: " + msg)
    for rx, msg in q.get("not", []):
        if re.search(rx, code, re.M):
            msgs.append("not: " + msg)
    return msgs


def passes(q, code):
    r = run(code, q["tests"])
    probs = static(q, code) + ([r["err"]] if r["err"] else []) + [c for c in r["checks"] if c]
    return not probs and r["checks"], probs


def main():
    cert = sys.argv[1] if len(sys.argv) > 1 else "py"
    data = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "scripts", "dump_leren.js"), cert, "all"]))
    qs = data["questions"]
    errors, n_code, n_out = [], 0, 0
    for q in qs:
        if q.get("t") == "c":
            n_code += 1
            for f in ["tests", "sol", "h", "ex"]:
                if not q.get(f):
                    errors.append(f"{q['id']}: veld {f} ontbreekt")
            ok, probs = passes(q, q.get("sol", ""))
            if not ok:
                errors.append(f"{q['id']}: voorbeeldoplossing faalt: {probs}")
            ok, _ = passes(q, q.get("start", ""))
            if ok:
                errors.append(f"{q['id']}: startcode haalt alle controles al")
            for i, bad in enumerate(q.get("bad", [])):
                ok, _ = passes(q, bad)
                if ok:
                    errors.append(f"{q['id']}: foute variant {i + 1} wordt goedgekeurd")
        elif "code" in q and "out" in q:
            n_out += 1
            r = run(q["code"], [])
            if r["err"] or r["out"] != q["out"]:
                errors.append(f"{q['id']}: code print {r['out']!r} {r['err'] or ''}, verwacht {q['out']!r}")
    # Uitlegkaartjes: voorbeeld moet precies 'out' printen; een 'fout' met een fouttype moet die fout echt geven.
    ids, n_card = {q["id"] for q in qs}, 0
    for k in data["cards"]:
        n_card += 1
        if k.get("code"):
            r = run(k["code"], [])
            if r["err"] or (k.get("out") is not None and r["out"] != k["out"]):
                errors.append(f"kaartje {k['id']}: print {r['out']!r} {r['err'] or ''}, verwacht {k.get('out')!r}")
        f = k.get("fout") or {}
        m = re.match(r"(\w+(Error|Exception))\b", f.get("err") or "")
        if f.get("code") and m:
            r = run(f["code"], [])
            if not (r["err"] and r["err"].split(":")[0] == m.group(1)):
                errors.append(f"kaartje {k['id']}: fout-voorbeeld geeft {r['err']!r}, verwacht {m.group(1)}")
        for t in k.get("terms", []):
            if t not in data["terms"]:
                errors.append(f"kaartje {k['id']}: begrip {t!r} staat niet in de begrippenlijst")
    subs = {q["s"] for q in qs}
    for s_ in subs:
        if not any(k["s"] == s_ for k in data["cards"]):
            errors.append(f"onderwerp {s_}: geen uitlegkaartje")
    for qid in data["walks"]:
        if qid not in ids:
            errors.append(f"uitleg voor onbekende vraag {qid}")
    print(f"{n_card} uitlegkaartjes, {len(data['walks'])} vraaguitleggen, {len(data['terms'])} begrippen gecontroleerd")
    for e in errors:
        print("FOUT", e)
    print(f"{cert}: {n_code} code-opdrachten en {n_out} 'wat doet deze code'-vragen gecontroleerd, {len(errors)} fouten")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()

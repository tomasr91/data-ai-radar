/* Python uitvoeren in de browser (Pyodide, gratis en open source) voor de code-opdrachten in Leren.
   - Laadt pas bij de eerste code-opdracht (ongeveer 10 MB; daarna uit de browsercache).
   - Draait in een Web Worker, zodat een oneindige lus de app niet laat hangen: na de tijdslimiet wordt de worker gestopt.
   - Geen sleutels, geen eigen server. Zonder internet (eerste keer) lukt laden niet; de app zegt dat dan eerlijk.
   Bron-URL's: officiële Pyodide-CDN (jsDelivr). Voor tests kan localStorage 'leren:pyodide' een andere map aanwijzen. */
(function () {
  const A = window.Academy;
  const CDN = ["https://cdn.jsdelivr.net/pyodide/v0.29.5/full/", "https://cdn.jsdelivr.net/pyodide/v0.29.0/full/", "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"];
  const urls = () => { try { const o = localStorage.getItem("leren:pyodide"); if (o) return [o]; } catch (e) {} return CDN; };
  const RUN_MS = 8000, LOAD_MS = 90000;

  // Code van de worker. De Python-kant (RUNNER) voert de code van de gebruiker uit met opgevangen print-uitvoer
  // en draait daarna elke controle apart, zodat we kunnen zeggen welke controles slagen.
  const RUNNER = `
import sys, io, json, traceback
def _leren_run(user, tests, mode):
    out = io.StringIO(); res = {"out": "", "err": None, "checks": []}
    ns = {"__name__": "__main__"}
    old = sys.stdout; sys.stdout = out
    try:
        try:
            exec(compile(user, "jouw_code.py", "exec"), ns)
        except BaseException as e:
            tb = traceback.extract_tb(e.__traceback__)
            line = next((f.lineno for f in reversed(tb) if f.filename == "jouw_code.py"), getattr(e, "lineno", None))
            res["err"] = {"type": type(e).__name__, "msg": str(e), "line": line}
        res["out"] = out.getvalue()
        if mode == "check" and res["err"] is None:
            ns["OUT"] = res["out"]
            for t in tests:
                try:
                    exec(compile(t, "controle.py", "exec"), ns); res["checks"].append({"ok": True})
                except AssertionError as e:
                    res["checks"].append({"ok": False, "msg": str(e) or "Een controle klopt niet."})
                except BaseException as e:
                    res["checks"].append({"ok": False, "msg": type(e).__name__ + ": " + str(e)})
    finally:
        sys.stdout = old
    return json.dumps(res)
`;
  const WORKER = `
let py = null;
self.onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.type === "load") {
      let lastErr = null;
      for (const base of m.urls) {
        try { importScripts(base + "pyodide.js"); py = await loadPyodide({ indexURL: base }); break; } catch (err) { lastErr = err; }
      }
      if (!py) throw lastErr || new Error("laden mislukt");
      py.runPython(m.runner);
      self.postMessage({ id: m.id, ok: true });
    } else if (m.type === "pkgs") {
      await py.loadPackage(m.pkgs);
      self.postMessage({ id: m.id, ok: true });
    } else if (m.type === "run") {
      const f = py.globals.get("_leren_run");
      const r = f(m.code, py.toPy(m.tests), m.mode); f.destroy();
      self.postMessage({ id: m.id, ok: true, res: JSON.parse(r) });
    }
  } catch (err) { self.postMessage({ id: m.id, ok: false, error: String(err && err.message || err) }); }
};`;

  let worker = null, loading = null, seq = 0, pkgsLoaded = new Set();
  const pending = {};
  function call(msg, ms) {
    return new Promise((resolve, reject) => {
      const id = ++seq; msg.id = id;
      const t = setTimeout(() => { delete pending[id]; reject(new Error("timeout")); }, ms);
      pending[id] = m => { clearTimeout(t); delete pending[id]; m.ok ? resolve(m) : reject(new Error(m.error)); };
      worker.postMessage(msg);
    });
  }
  function kill() { if (worker) worker.terminate(); worker = null; loading = null; pkgsLoaded = new Set(); }
  function load() {
    if (loading) return loading;
    worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" })));
    worker.onmessage = e => { const f = pending[e.data.id]; if (f) f(e.data); };
    loading = call({ type: "load", urls: urls(), runner: RUNNER }, LOAD_MS).catch(err => { kill(); throw err; });
    return loading;
  }
  /* run(code, { tests, pkgs, mode }) → { out, err, checks } of { unavailable: true } of { timeout: true } */
  async function run(code, opt) {
    opt = opt || {};
    try { await load(); } catch (e) { return { unavailable: true }; }
    try {
      const need = (opt.pkgs || []).filter(p => !pkgsLoaded.has(p));
      if (need.length) { await call({ type: "pkgs", pkgs: need }, LOAD_MS); need.forEach(p => pkgsLoaded.add(p)); }
    } catch (e) { return { unavailable: true, pkgs: true }; }
    try {
      const m = await call({ type: "run", code, tests: opt.tests || [], mode: opt.mode || "run" }, RUN_MS);
      return m.res;
    } catch (e) {
      if (e.message === "timeout") { kill(); return { timeout: true }; }
      return { err: { type: "Fout", msg: e.message } };
    }
  }
  A.py = { run, load, get ready() { return !!loading; } };
})();

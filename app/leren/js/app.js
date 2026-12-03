/* Academy UI: rustig oefenen. Startscherm met één knop ("Verder oefenen"), rondes van 10 vragen,
   herkansing van wat nog niet lukte, en af en toe een mijlpaal. Geen dagdoelen of reeksen. */
(function () {
  const A = window.Academy, C = A.core;
  const app = document.getElementById("app");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const LETTERS = "ABCDEFGH";
  const ROUND = 10;
  const fmtW = w => (Number.isInteger(w) ? w : w.toFixed(1).replace(".", ",")) + "%";
  const pct = x => Math.round(x * 100) + "%";
  const SHORT = { ccaof: "Associate", ccdvf: "Developer", dbtae: "dbt", dbxdea: "Databricks", dbxgs: "Databricks start", sparkda: "Spark", py: "Python", ccarf: "Architect F", ccarp: "Architect P" };

  const ui = { view: "home", scope: null, cur: null, recent: [], round: [], retry: null, retryDone: null, roundMs: [], curMs: [], allWhy: false, pickOpen: false,
    open: {}, confirm: null, importText: "", importMsg: null, exportOpen: false, reportOpen: false, reportText: "", reportDone: null, explain: false };

  const cert = () => C.cert();
  // Balk met drie kleuren, van sterk (links) naar zwak: zit erin · nog herhalen · nog oefenen; de rest is nieuw.
  const w = (n, t) => (t ? (n / t) * 100 : 0).toFixed(2) + "%";
  const meter = (p, label) => `<div class="meter" role="img" aria-label="${esc(label || legendText(p))}"><span class="m" style="width:${w(p.mastered, p.total)}"></span><span class="r" style="width:${w(p.repeat, p.total)}"></span></div>`;   // fout/gegokt niet in de balk (T, 25-11-2026)
  const legendText = p => `${p.mastered} zit erin, ${p.repeat} nog herhalen, ${p.practise} nog oefenen, ${p.unseen} nieuw`;
  const legend = p => `<p class="legend"><span><i class="m"></i>${p.mastered} zit erin</span><span><i class="r"></i>${p.repeat} nog herhalen</span><span><i class="p"></i>${p.practise} nog oefenen</span><span><i></i>${p.unseen} nieuw</span></p>`;
  const statMeter = s => meter(s);
  const scopeLabel = sc => {
    const c = cert();
    if (!sc || sc.kind === "all") return "Alle onderwerpen";
    if (sc.kind === "weak") return "Verder oefenen";
    if (sc.kind === "hard") return "Lastige vragen";
    if (sc.kind === "domain") { const d = c.domains.find(x => x.id === sc.id); return "D" + d.n + " · " + (d.nl || d.name); }
    const s = C.subMap(c)[sc.id]; return s.nl || s.en;
  };
  const msText = m => m.kind === "sub" ? `${esc(m.sub.nl || m.sub.en)}: alle vragen beheerst`
    : m.kind === "dom" ? `Domein ${m.domain.n} (${esc(m.domain.nl || m.domain.name)}) helemaal beheerst`
    : `${m.pct}% van de examenstof beheerst`;
  const learningCount = () => cert().questions.filter(q => C.inLearning(C.cs().q[q.id])).length;

  /* ---------------- kop ---------------- */
  const courseIds = () => A.order.filter(id => A.certs[id].questions.length);
  function head() {
    // Op het startscherm van een cursus: terug naar het overzicht. Tijdens oefenen geen kop (daar staat 'Stoppen').
    if (ui.view !== "home" || courseIds().length < 2) return "";
    return `<nav class="crumbs"><button class="btn ghost" data-act="overview">← Alle cursussen</button><span class="crumb-name">${esc(cert().name)}</span></nav>`;
  }

  /* ---------------- overzicht van alle cursussen (T, 25-11-2026) ----------------
     Eén kaart per cursus met voortgang; begonnen cursussen eerst. */
  function vOverview() {
    const ids = courseIds(), seen = id => C.stats(id, { kind: "all" }).seen;
    // Op percentage, hoogste eerst (afgerond); bij gelijk: begonnen vóór niet begonnen (T, 26-11-2026).
    const rp = id => Math.round(C.progress(id).pct * 100);
    const byPct = [...ids].sort((a, b) => rp(b) - rp(a) || (seen(b) > 0) - (seen(a) > 0));
    // Eigen volgorde (T, 3-12-2026): via het kleine sorteersymbool; nieuwe cursussen komen achteraan.
    const own = courseOrder(), sorted = own ? [...own.filter(id => ids.includes(id)), ...byPct.filter(id => !own.includes(id))] : byPct;
    const sm = ui.sortMode;
    return `<div class="ov-bar">${sm && own ? `<button class="linkbtn small" data-act="sortreset">Op percentage</button>` : ""}<button class="sortbtn${sm ? " on" : ""}" data-act="sortmode" aria-label="${sm ? "Klaar met sorteren" : "Volgorde aanpassen"}" title="${sm ? "Klaar" : "Volgorde aanpassen"}">${sm ? "✓" : "⇅"}</button></div>
    <div class="courses">${sorted.map((id, i) => {
      const c = A.certs[id], pr = C.progress(id), started = seen(id) > 0;
      if (sm) return `<div class="course sorting"><span class="c-name"><b>${esc(c.name)}</b></span><span class="mv"><button data-act="sortmove" data-id="${id}" data-dir="-1" aria-label="Omhoog" ${i === 0 ? "disabled" : ""}>▲</button><button data-act="sortmove" data-id="${id}" data-dir="1" aria-label="Omlaag" ${i === sorted.length - 1 ? "disabled" : ""}>▼</button></span></div>`;
      return `<div class="course"><button class="c-main" data-act="go" data-id="${id}" aria-label="${esc(c.name)}: oefenen">
        <span class="c-top"><span class="c-name"><b>${esc(c.name)}</b><span class="small muted">${esc([c.code, c.questions.length + " vragen"].filter(Boolean).join(" · "))}</span></span><span class="c-pct">${started ? pct(pr.pct) : "Nieuw"}</span></span>
        ${meter(pr)}</button><button class="c-topics" data-act="cert" data-id="${id}">Kies onderwerp ›</button></div>`; }).join("")}</div>`;
  }

  const ORDER_KEY = "leren:order";
  function courseOrder() { try { const o = JSON.parse(localStorage.getItem(ORDER_KEY) || "null"); return Array.isArray(o) && o.length ? o : null; } catch (e) { return null; } }
  function currentOrder() {   // de volgorde zoals hij nu op het scherm staat
    const ids = courseIds(), seen = id => C.stats(id, { kind: "all" }).seen, rp = id => Math.round(C.progress(id).pct * 100);
    const byPct = [...ids].sort((a, b) => rp(b) - rp(a) || (seen(b) > 0) - (seen(a) > 0)), own = courseOrder();
    return own ? [...own.filter(id => ids.includes(id)), ...byPct.filter(id => !own.includes(id))] : byPct;
  }

  /* ---------------- startscherm ---------------- */
  function vHome() {
    const c = cert(), ex = c.exam || {};
    const facts = [c.code, ex.items && ex.items + " vragen", ex.minutes && ex.minutes + " min", ex.cut && "slaaggrens " + ex.cut + (ex.cutPct ? "%" : " (schaalscore)")].filter(Boolean).join(" · ");
    let body;
    if (!c.questions.length) {
      body = `<div class="notice">De oefenvragen voor deze certificering zijn nog niet gemaakt. Hieronder staan de onderwerpen uit de officiële examengids, zodat je ziet wat er getoetst wordt.</div>
        <div class="card"><div class="topics">${c.domains.map(d => `<div class="topic"><div class="trow"><span class="n">D${d.n}</span><span class="nm"><b>${esc(d.name)}</b><span>${d.subs.length} onderwerpen</span></span><span class="cnt">${fmtW(d.weight)}</span></div></div>`).join("")}</div></div>`;
    } else {
      if (ui.ready) C.newMilestones(); // legt bij de eerste keer al behaalde mijlpalen stil vast
      const all = C.stats(null, { kind: "all" }), pr = C.progress(), r = pr.pct, last = C.lastMilestone(), hard = C.hardCount(), learning = learningCount();
      const topicsOnly = courseIds().length > 1;   // via 'Kies onderwerp': direct de onderwerpen, zonder grote balk (T, 26-11-2026)
      body = `${topicsOnly ? "" : `<div class="card start">
          <div class="ready"><span class="big">${pct(r)}</span></div>
          ${meter(pr)}
          ${last ? `<p class="small ms-line">✓ ${msText(last)}</p>` : ""}
          <button class="btn primary wide" data-act="start" data-kind="weak">${all.seen ? "Verder oefenen" : "Begin met oefenen"}</button>
        </div>`}
        <details class="pick${topicsOnly ? " flat" : ""}" ${ui.pickOpen || topicsOnly ? "open" : ""}><summary>Kies zelf wat je oefent</summary>
          <div class="card"><div class="topics">
            <button class="srow top-row" data-act="start" data-kind="all"><span><b>Alle onderwerpen gemengd</b><br><span class="small muted">volgens de examenweging</span></span><span class="cnt">${all.mastered}/${all.total}</span></button>
            ${hard ? `<button class="srow top-row" data-act="start" data-kind="hard"><span><b>Lastige vragen</b><br><span class="small muted">vaker fout, gegokt of nog in de leerfase</span></span><span class="cnt">${hard}</span></button>` : ""}
            ${c.domains.map(d => { const s = C.stats(null, { kind: "domain", id: d.id }), sp = C.progress(null, { kind: "domain", id: d.id }); const open = ui.open[d.id];
              return `<div class="topic"><div class="trow"><span class="n">D${d.n}</span>
                <button class="nm" data-act="start" data-kind="domain" data-id="${d.id}"><b>${esc(d.name)}</b><span>${esc(d.nl || "")} · weging ${fmtW(d.weight)}</span></button>
                <span class="cnt">${s.mastered}/${s.total}</span>${statMeter(sp)}
                <button class="toggle" data-act="toggle" data-id="${d.id}" aria-expanded="${!!open}">${open ? "▾ Verberg subonderwerpen" : "▸ " + d.subs.length + " subonderwerpen"}</button></div>
                ${open ? `<div class="subs">${d.subs.map(sb => { const x = C.stats(null, { kind: "sub", id: sb.id }); return `<button class="srow" data-act="start" data-kind="sub" data-id="${sb.id}"><span>${esc(sb.nl || sb.en)}</span><span class="cnt">${x.mastered}/${x.total}</span></button>`; }).join("")}</div>` : ""}</div>`; }).join("")}
          </div></div></details>`;
    }
    return `${head()}
      ${body}
      ${foot(c)}`;
  }
  // Back-up staat sinds 1-11-2026 in de Radar zelf (tandwiel > Back-up), samen met de rest van je gegevens.
  function foot() { return ""; }


  /* ---------------- oefenen ---------------- */
  function setCurrent(q) {
    const prev = C.cs().q[q.id];
    ui.cur = { qid: q.id, order: q.o ? C.shuffle(q.o.map((_, i) => i)) : [], sel: [], checked: false, ok: null, guess: false,
      status: !prev ? "new" : C.inLearning(prev) || prev.g ? "again" : "", newSub: C.stats(null, { kind: "sub", id: q.s }).seen === 0 };
    if (q.t === "c") Object.assign(ui.cur, { order: [], code: q.start || "", hints: 0, sol: false, res: null, mode: null, busy: false, rechecked: false });
    ui.reportOpen = false; ui.reportDone = null; ui.reportText = ""; ui.explain = false; ui.explainAbove = false; ui.allWhy = false; ui.curMs = []; ui.cardShow = null;
    // Python-cursus: bij het eerste nieuwe begrip eerst de uitlegkaartjes, dan de vraag (T, 2-12-2026)
    const cc = C.cert(); if (ui.cur.newSub && (cc.cards || []).some(k => k.s === q.s)) { ui.explain = true; ui.explainAbove = true; }
  }
  function newQuestion() {
    if (ui.retry) { setCurrent(C.qmap(cert())[ui.retry.queue[ui.retry.i]]); return; }
    const q = C.next(null, ui.scope, ui.recent);
    if (!q) { ui.cur = null; return; }
    setCurrent(q);
    ui.recent.push(q.id); if (ui.recent.length > ROUND) ui.recent.shift();
  }
  // Vragen uit deze ronde waarvan de laatste poging nog niet lukte (fout of gegokt).
  function retryList() {
    const last = {}; ui.round.forEach(it => last[it.qid] = it);
    return Object.values(last).filter(it => !it.ok || it.guess).map(it => it.qid);
  }
  function dots() {
    if (ui.retry) return `<span class="where">Herkansing ${Math.min(ui.retry.i + 1, ui.retry.queue.length)} van ${ui.retry.queue.length}</span>`;
    const items = ui.round, curIdx = ui.cur && !ui.cur.checked ? items.length : -1;
    return `<span class="dots" role="img" aria-label="Vraag ${Math.min(items.length + (curIdx >= 0 ? 1 : 0), ROUND)} van ${ROUND} in deze ronde">${Array.from({ length: ROUND }, (_, i) => {
      const it = items[i]; return `<i class="${it ? (!it.ok ? "no" : it.guess ? "gs" : "ok") : i === curIdx ? "cur" : ""}"></i>`; }).join("")}</span>`;
  }
  function vPractice() {
    const c = cert(), cur = ui.cur;
    if (!cur) return `${head()}<div class="card"><p>Geen vragen gevonden voor dit onderwerp.</p><button class="btn" data-act="home">Terug</button></div>`;
    const q = C.qmap(c)[cur.qid], sb = C.subMap(c)[q.s], d = sb.domain;
    if (q.t === "c") return vCode(c, q, sb, d);
    const multi = q.t === "m", need = q.a.length;
    const opts = cur.order.map((oi, pos) => {
      const sel = cur.sel.includes(oi), right = q.a.includes(oi);
      if (cur.checked) {
        const cls = right && sel ? "right" : right ? "missed" : sel ? "wrong" : "";
        const mk = right && sel ? "✓" : right ? "○" : sel ? "✗" : "";
        const v = right && sel ? "Juist" : right ? "Juist antwoord" : sel ? "Jouw keuze" : "";
        const showWhy = right || sel || ui.allWhy;
        // Radar: na controleren blijft het scherm gelijk; alleen goed/fout op de opties. De uitleg staat onder de knop.
        return `<div class="opt ${cls}"><span class="mk">${mk}</span><span><span class="key">${LETTERS[pos]}</span>${q.o[oi]}</span></div>`;
      }
      const dis = !sel && multi && cur.sel.length >= need;
      return `<label class="opt ${sel ? "sel" : ""}"><input type="${multi ? "checkbox" : "radio"}" name="opt" data-opt="${oi}" ${sel ? "checked" : ""} ${dis ? "disabled" : ""}><span><span class="key">${LETTERS[pos]}</span>${q.o[oi]}</span></label>`;
    }).join("");
    const mod = c.modules && c.modules[d.id], sec = mod && mod.sections.find(x => x.sub === q.s);
    // Radar: uitleg die vóór het antwoorden is geopend, blijft na controleren boven de vraag staan (scherm verspringt niet).
    const above = ui.explain && sec && (!cur.checked || ui.explainAbove);
    const explainHtml = sec ? `<div class="explain${above ? " pre" : ""}"><div class="spread"><span class="eyebrow">Uitleg · ${esc(sec.title)}</span>${above && !cur.newSub ? `<button class="linkbtn" data-act="explain">Verberg</button>` : ""}</div>${secBody(c, q, sec)}</div>` : "";
    const lastOfRound = !ui.retry && ui.round.length >= ROUND, lastOfRetry = ui.retry && ui.retry.i >= ui.retry.queue.length - 1;
    const retryN = lastOfRound ? retryList().length : 0;
    const nextLabel = ui.histIdx != null ? "Verder →" : lastOfRound ? (retryN ? `Herkansing (${retryN}) →` : "Bekijk ronde →") : lastOfRetry ? "Bekijk ronde →" : "Volgende vraag →";
    const partial = multi && cur.sel.some(i => q.a.includes(i));
    const banner = cur.ok && cur.guess ? ["guess", "Goed gegokt. Hij komt nog even terug, zodat je hem echt leert."]
      : cur.ok ? ["ok", "Goed."]
      : ["no", (partial ? "Bijna: kies precies alle juiste opties. " : "Nog niet. ") + "Deze vraag komt over een paar vragen terug."];
    const hiddenWhy = q.o.some((_, i) => !q.a.includes(i) && !cur.sel.includes(i));
    const whyList = cur.checked ? cur.order.map((oi, pos) => {
      const show = q.a.includes(oi) || cur.sel.includes(oi) || ui.allWhy;
      const w = String(q.w[oi] || "").trim();
      return show && w && !/^Juist\.?$/.test(w) ? `<li><span class="key">${LETTERS[pos]}</span> ${q.w[oi]}</li>` : "";
    }).join("") : "";
    return `${head()}
      <div class="pbar"><button class="btn ghost" data-act="home">← Stoppen</button>${backBtn()}${dots()}</div>
      ${ui.retry && ui.retry.i === 0 && !cur.checked ? `<div class="notice">Herkansing: de vragen uit deze ronde die nog niet lukten, nog één keer.</div>` : ""}
      <div class="q">
        <div class="qmeta"><span>D${d.n} · ${esc(sb.nl || sb.en)}</span>${KIND[q.k] ? `<span class="pill kind">${KIND[q.k]}</span>` : ""}${multi ? '<span class="pill multi">Meerdere antwoorden</span>' : ""}${cur.status === "new" ? '<span class="pill new">Nieuw</span>' : cur.status === "again" ? '<span class="pill again">Herhaling</span>' : ""}${sec && cur.newSub ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Nieuw onderwerp: lees de uitleg"}</button>` : ""}</div>

        ${above ? explainHtml : ""}
        <div class="qtext">${q.q}</div>
        ${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ""}
        <div class="instr">${multi ? `Kies ${need} antwoorden.` : "Kies één antwoord."}${!cur.checked && multi ? ` <span class="muted" style="font-weight:500">(${cur.sel.length}/${need})</span>` : ""}</div>
        <div class="opts" role="${multi ? "group" : "radiogroup"}">${opts}</div>
        <div class="actions">
          ${cur.checked ? `<span class="verdict-line ${banner[0]}">${cur.ok ? (cur.guess ? "✓ Goed gegokt" : "✓ Goed") : partial ? "✗ Bijna" : "✗ Fout"}</span><button class="btn primary" data-act="next">${nextLabel}</button>`
            : `<span class="hint"><kbd>1</kbd>–<kbd>${q.o.length}</kbd> kiezen · <kbd>G</kbd> gok · <kbd>Enter</kbd> controleren</span><div class="right-actions">${sec && !cur.newSub ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Uitleg"}</button>` : ""}<button class="btn guessbtn" data-act="guess" aria-pressed="${cur.guess}" title="Weet je het niet zeker? Dan telt een goed antwoord niet als beheerst.">Ik gok</button><button class="btn primary" data-act="check" ${cur.sel.length === need ? "" : "disabled"}>Controleer</button></div>`}
        </div>
        ${cur.checked ? `<div class="after">
          ${ui.curMs.map(m => `<div class="milestone">✓ Mijlpaal: ${msText(m)}</div>`).join("")}
          ${banner[0] !== "ok" ? `<p class="small muted">${banner[1]}</p>` : ""}
          <div class="lesson"><span class="eyebrow">Kernles</span><span>${esc(q.ex)}</span></div>
          ${whyList ? `<ul class="whylist">${whyList}</ul>` : ""}
          ${walkHtml(c, q)}
          <div class="extras">${!ui.allWhy && hiddenWhy ? `<button class="linkbtn" data-act="allwhy">Uitleg bij alle opties</button>` : ""}${sec ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Uitleg over dit onderwerp"}</button>` : ""}<button class="linkbtn" data-act="report">Klopt deze vraag niet?</button></div>
        </div>` : ""}
        ${ui.explain && sec && cur.checked && !above ? explainHtml : ""}
        ${cur.checked && ui.reportOpen ? `<div class="explain"><label class="small" for="reportBox">Wat klopt er niet? Bijvoorbeeld een verouderd feit, een dubbelzinnige vraag of meer dan één goed antwoord.</label>
          <textarea class="input" id="reportBox" style="font-family:var(--display);font-size:0.9rem">${esc(ui.reportText)}</textarea>
          <div class="row"><button class="btn sm" data-act="sendreport" ${ui.reportText.trim() ? "" : "disabled"}>Verstuur melding</button><button class="btn sm ghost" data-act="report">Annuleer</button></div></div>` : ""}
        ${ui.reportDone ? `<div class="notice good">${ui.reportDone}</div>` : ""}
      </div>`;
  }

  /* ---------------- code-opdrachten (Python-cursus) ----------------
     Velden van een code-vraag (t: "c"): q (opdracht), start (startcode, ____ = invullen), tests (lijst met Python-controles,
     elk een assert met uitleg; OUT = wat de code print), must/not (optioneel: [regex, uitleg] voor de aanpak),
     h (3 oplopende hints), sol (voorbeeldoplossing, 4e hint), ex (kernles), x (uitleg), pkgs (bijv. ["pandas"]), k (soort).
     Telt voor de planning: de eerste keer Controleren. Vanaf hint 2 telt een goed antwoord als gegokt.
     Uitvoeren en opnieuw controleren daarna tellen niet mee. */
  /* ---------- uitlegkaartjes (Python-cursus) ----------
     Kaartje: { id, s, title, what, sql (brug naar SQL/dbt), code, out (uitvoer), pkgs, trace {cols, rows}, fout {code, err, text}, terms }.
     Elk voorbeeld heeft "▶ Probeer": aanpassen en uitvoeren met dezelfde Python als de opdrachten. */
  const trace = t => t ? `<div class="trace"><table><thead><tr>${t.cols.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  function cardHtml(k) {
    const t = (ui.tries || {})[k.id];
    const res = t && t.res;
    const tryOut = !t ? "" : t.busy ? `<div class="runout muted">${A.py && A.py.ready ? "Bezig…" : "Python laden…"}</div>`
      : res && res.unavailable ? `<div class="notice">Python kon niet laden (offline?); er is niets uitgevoerd.</div>`
      : res && res.timeout ? `<div class="pyerr"><b>Gestopt na 8 seconden</b> (lus die niet eindigt?)</div>`
      : res ? `${res.out ? `<pre class="code out">${esc(res.out)}</pre>` : (!res.err ? `<p class="small muted">Geen uitvoer.</p>` : "")}${errBox(res.err, true)}` : "";
    return `<div class="ccard" id="card-${k.id}">
      <div class="ct">${esc(k.title)}</div>
      <p>${k.what}</p>
      ${k.sql ? `<p class="bridge"><span>SQL/dbt</span> ${k.sql}</p>` : ""}
      ${k.code ? (t ? `<textarea class="code-ed try-ed" data-card="${k.id}" rows="${Math.max(3, Math.min(14, String(t.code).split("\n").length + 1))}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">${esc(t.code)}</textarea>
          <div class="row"><button class="btn sm" data-act="tryrun" data-id="${k.id}" ${t.busy ? "disabled" : ""}>▶ Uitvoeren</button><button class="linkbtn" data-act="tryreset" data-id="${k.id}">Terug naar voorbeeld</button></div>${tryOut}`
        : `<pre class="code">${esc(k.code)}</pre>${k.out != null ? `<div class="outrow"><span class="eyebrow">Uitvoer</span><pre class="code out">${esc(k.out)}</pre></div>` : ""}<button class="linkbtn" data-act="try" data-id="${k.id}">▶ Probeer zelf</button>`) : ""}
      ${trace(k.trace)}
      ${k.fout ? `<div class="mistake"><b>Veelgemaakte fout</b><p>${k.fout.text}</p>${k.fout.code ? `<pre class="code">${esc(k.fout.code)}</pre>` : ""}${k.fout.err ? `<span class="small">→ <code>${esc(k.fout.err)}</code></span>` : ""}</div>` : ""}
    </div>`;
  }
  function secBody(c, q, sec) {
    const cards = (c.cards || []).filter(k => k.s === q.s);
    if (!cards.length) return `<div class="prose">${sec.body}</div>`;
    const terms = c.terms || {}, used = [...new Set(cards.flatMap(k => k.terms || []))].filter(t => terms[t]);
    return `<div class="cards">${cards.map(cardHtml).join("")}</div>
      ${used.length ? `<details class="more"><summary>Begrippen (${used.length})</summary><dl class="terms">${used.map(t => `<dt>${esc(t)}</dt><dd>${terms[t]}</dd>`).join("")}</dl></details>` : ""}
      <details class="more"><summary>Spiekbriefje</summary><div class="prose">${sec.body}</div></details>`;
  }
  // Bij een Python-fout: link naar het kaartje dat erover gaat (T, 2-12-2026)
  const ERRCARD = { KeyError: "c-dict", IndexError: "c-list", TypeError: "c-types", NameError: "c-var", IndentationError: "c-indent", SyntaxError: "c-if", UnboundLocalError: "c-scope", ValueError: "c-try", AttributeError: "c-methods" };
  async function tryRun(id) {
    const t = ui.tries[id], k = cert().cards.find(x => x.id === id); if (!t || t.busy) return;
    t.busy = true; t.res = null; render();
    const res = await A.py.run(t.code, { pkgs: k.pkgs, mode: "run" });
    t.busy = false; t.res = res; render();
  }
  function walkHtml(c, q) {
    const w = c.walks && c.walks[q.id]; if (!w) return "";
    const steps = (w.steps || []).map(([code, txt]) => `<li>${code ? `<code class="wl">${esc(code)}</code>` : ""}<span>${txt}</span></li>`).join("");
    return `<div class="walk"><span class="eyebrow">${q.t === "c" ? "Zo werkt de oplossing" : "Zo loopt de code"}</span>${steps ? `<ol>${steps}</ol>` : ""}${trace(w.trace)}${w.note ? `<p class="small">${w.note}</p>` : ""}</div>`;
  }
  const KIND = { out: "Wat doet deze code?", fill: "Vul aan", write: "Schrijf code", bug: "Zoek de fout", improve: "Verbeter de code", case: "Praktijk" };
  const PYERR = {
    SyntaxError: "De code is geen geldige Python. Kijk naar haakjes, dubbele punten (:) en aanhalingstekens.",
    IndentationError: "De inspringing klopt niet. Na een regel die eindigt op : springt de volgende regel 4 spaties in; regels in hetzelfde blok even ver.",
    NameError: "Je gebruikt een naam die (nog) niet bestaat: een typfout, of een variabele die nog niet is aangemaakt.",
    TypeError: "Je combineert types die niet samengaan (bijv. tekst + getal), of roept een functie aan met het verkeerde aantal argumenten.",
    KeyError: "Die sleutel staat niet in de dictionary. Gebruik .get() als een sleutel kan ontbreken.",
    IndexError: "Die positie bestaat niet in de lijst. Tellen begint bij 0.",
    AttributeError: "Dit type heeft die methode of eigenschap niet. Controleer het type van de variabele.",
    ValueError: "Het type klopt, maar de waarde niet, bijvoorbeeld int(\"abc\").",
    ZeroDivisionError: "Je deelt door nul.",
    JSONDecodeError: "Dit is geen geldige JSON.",
    ModuleNotFoundError: "Deze module is hier niet beschikbaar.",
    UnboundLocalError: "Je gebruikt een variabele in een functie voordat hij daar een waarde heeft."
  };
  const PREV_KEY = "leren:code";
  const prevCode = id => { try { return (JSON.parse(localStorage.getItem(PREV_KEY) || "{}"))[id] || null; } catch (e) { return null; } };
  const savePrev = (id, code) => { try { const m = JSON.parse(localStorage.getItem(PREV_KEY) || "{}"); m[id] = { code: String(code).slice(0, 6000), at: Date.now() }; localStorage.setItem(PREV_KEY, JSON.stringify(m)); } catch (e) {} };
  function staticChecks(q, code) {
    const out = [];
    if (/_{4,}/.test(code)) out.push({ ok: false, msg: "Er staan nog ____ in je code. Vul die eerst in." });
    (q.must || []).forEach(([re, msg]) => { if (!new RegExp(re, "m").test(code)) out.push({ ok: false, msg }); });
    (q.not || []).forEach(([re, msg]) => { if (new RegExp(re, "m").test(code)) out.push({ ok: false, msg }); });
    return out;
  }
  function errBox(err, noLink) {
    if (!err) return "";
    const cid = !noLink && ERRCARD[err.type], k = cid && (cert().cards || []).find(x => x.id === cid);
    return `<div class="pyerr"><b>${esc(err.type)}${err.line ? ` (regel ${err.line})` : ""}</b>: ${esc(err.msg)}${PYERR[err.type] ? `<br><span class="small">${PYERR[err.type]}</span>` : ""}${k ? `<br><button class="linkbtn" data-act="showcard" data-id="${k.id}">${ui.cardShow === k.id ? "Verberg uitleg" : "Uitleg: " + esc(k.title)}</button>` : ""}</div>${k && ui.cardShow === k.id ? cardHtml(k) : ""}`;
  }
  function vCode(c, q, sb, d) {
    const cur = ui.cur, res = cur.res, lines = Math.max(4, Math.min(18, String(cur.code).split("\n").length + 1));
    const mod = c.modules && c.modules[d.id], sec = mod && mod.sections.find(x => x.sub === q.s);
    const above = ui.explain && sec && (!cur.checked || ui.explainAbove);
    const explainHtml = sec ? `<div class="explain${above ? " pre" : ""}"><div class="spread"><span class="eyebrow">Uitleg · ${esc(sec.title)}</span>${above && !cur.newSub ? `<button class="linkbtn" data-act="explain">Verberg</button>` : ""}</div>${secBody(c, q, sec)}</div>` : "";
    const hints = q.h || [], maxH = hints.length + 1;   // laatste niveau = voorbeeldoplossing
    const prev = !cur.checked && prevCode(q.id);
    const lastOfRound = !ui.retry && ui.round.length >= ROUND, lastOfRetry = ui.retry && ui.retry.i >= ui.retry.queue.length - 1;
    const retryN = lastOfRound ? retryList().length : 0;
    const nextLabel = ui.histIdx != null ? "Verder →" : lastOfRound ? (retryN ? `Herkansing (${retryN}) →` : "Bekijk ronde →") : lastOfRetry ? "Bekijk ronde →" : "Volgende vraag →";
    let feedback = "";
    if (cur.busy) feedback = `<div class="runout muted">${A.py && A.py.ready ? "Bezig…" : "Python laden… (eerste keer ongeveer 10 MB, daarna gaat het snel)"}</div>`;
    else if (res && res.unavailable) feedback = `<div class="notice">Python kon niet laden${res.pkgs ? " (extra pakket)" : ""}, bijvoorbeeld omdat je offline bent. Er is <b>niets uitgevoerd</b> en deze poging telt niet mee. Probeer het later opnieuw; hints en de voorbeeldoplossing werken wel.</div>`;
    else if (res && res.timeout) feedback = `<div class="pyerr"><b>Gestopt na 8 seconden.</b><br><span class="small">Waarschijnlijk een lus die nooit eindigt, bijv. een while zonder dat de voorwaarde ooit onwaar wordt.</span></div>`;
    else if (res) {
      const outHtml = res.out ? `<div class="eyebrow">Uitvoer</div><pre class="code out">${esc(res.out)}</pre>` : (cur.mode === "run" && !res.err ? `<p class="small muted">Geen uitvoer. Gebruik print() om iets te tonen.</p>` : "");
      if (cur.mode === "run") feedback = outHtml + errBox(res.err);
      else {
        const all = res.all || [], good = all.filter(x => x.ok).length;
        feedback = `${outHtml}${errBox(res.err)}
          ${all.length ? `<div class="checks"><div class="small"><b>${good} van ${all.length} controles geslaagd</b>${res.pass ? ": je code doet wat er gevraagd wordt." : ""}</div>
          ${all.filter(x => !x.ok).map(x => `<div class="chk no">✗ ${esc(x.msg)}</div>`).join("")}</div>` : ""}
          ${cur.rechecked ? `<p class="small muted">Opnieuw gecontroleerd; dit telt niet mee voor je voortgang.</p>` : ""}`;
      }
    }
    const ver = cur.checked ? `<span class="verdict-line ${cur.ok ? (cur.guess ? "guess" : "ok") : "no"}">${cur.ok ? (cur.guess ? "✓ Goed, met hints" : "✓ Goed") : "✗ Nog niet"}</span>` : "";
    return `${head()}
      <div class="pbar"><button class="btn ghost" data-act="home">← Stoppen</button>${backBtn()}${dots()}</div>
      <div class="q">
        <div class="qmeta"><span>D${d.n} · ${esc(sb.nl || sb.en)}</span>${KIND[q.k] ? `<span class="pill kind">${KIND[q.k]}</span>` : ""}${cur.status === "new" ? '<span class="pill new">Nieuw</span>' : cur.status === "again" ? '<span class="pill again">Herhaling</span>' : ""}${sec && cur.newSub ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Nieuw onderwerp: lees de uitleg"}</button>` : ""}</div>
        ${above ? explainHtml : ""}
        <div class="qtext">${q.q}</div>
        ${cur.hints ? `<ol class="hints">${hints.slice(0, cur.hints).map(h => `<li>${h}</li>`).join("")}</ol>` : ""}
        ${cur.hints >= 2 && !cur.checked ? `<p class="small muted">Met deze hints telt een goed antwoord als gegokt; de vraag komt dan nog even terug.</p>` : ""}
        <textarea class="code-ed" id="codeBox" rows="${lines}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Jouw Python-code">${esc(cur.code)}</textarea>
        <div class="actions">
          ${cur.checked ? `${ver}<button class="btn primary" data-act="next">${nextLabel}</button>`
            : `<span class="hint">${prev ? `<button class="linkbtn" data-act="cprev">Vorige poging laden</button>` : ""}</span><div class="right-actions">${cur.hints < hints.length ? `<button class="linkbtn" data-act="chint">Hint ${cur.hints + 1}/${hints.length}</button>` : ""}${sec && !cur.newSub ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Uitleg"}</button>` : ""}<button class="btn" data-act="crun" ${cur.busy ? "disabled" : ""}>▶ Uitvoeren</button><button class="btn primary" data-act="ccheck" ${cur.busy ? "disabled" : ""}>Controleer</button></div>`}
        </div>
        ${feedback}
        ${cur.checked ? `<div class="after">
          ${ui.curMs.map(m => `<div class="milestone">✓ Mijlpaal: ${msText(m)}</div>`).join("")}
          ${!cur.ok ? `<p class="small muted">Deze opdracht komt over een paar vragen terug. Je kunt je code hieronder nog aanpassen en opnieuw controleren.</p>` : ""}
          <div class="lesson"><span class="eyebrow">Kernles</span><span>${esc(q.ex)}</span></div>
          ${q.x ? `<p class="small xplain">${q.x}</p>` : ""}
          <div class="row"><button class="btn sm" data-act="crun" ${cur.busy ? "disabled" : ""}>▶ Uitvoeren</button><button class="btn sm" data-act="ccheck" ${cur.busy ? "disabled" : ""}>Opnieuw controleren</button>${cur.hints < hints.length ? `<button class="linkbtn" data-act="chint">Hint ${cur.hints + 1}/${hints.length}</button>` : ""}</div>
          <details class="more" ${cur.sol ? "open" : ""}><summary>Voorbeeldoplossing</summary><pre class="code">${esc(q.sol)}</pre>${walkHtml(c, q)}</details>
          <div class="extras">${sec ? `<button class="linkbtn" data-act="explain">${ui.explain ? "Verberg uitleg" : "Uitleg over dit onderwerp"}</button>` : ""}<button class="linkbtn" data-act="report">Klopt deze vraag niet?</button></div>
        </div>` : `${cur.hints >= hints.length && hints.length ? `<p class="small muted">De voorbeeldoplossing (hint ${maxH}) zie je nadat je één keer hebt gecontroleerd.</p>` : ""}`}
        ${ui.explain && sec && cur.checked && !above ? explainHtml : ""}
        ${cur.checked && ui.reportOpen ? `<div class="explain"><label class="small" for="reportBox">Wat klopt er niet?</label>
          <textarea class="input" id="reportBox" style="font-family:var(--display);font-size:0.9rem">${esc(ui.reportText)}</textarea>
          <div class="row"><button class="btn sm" data-act="sendreport" ${ui.reportText.trim() ? "" : "disabled"}>Verstuur melding</button><button class="btn sm ghost" data-act="report">Annuleer</button></div></div>` : ""}
        ${ui.reportDone ? `<div class="notice good">${ui.reportDone}</div>` : ""}
      </div>`;
  }
  async function codeRun(mode) {
    const cur = ui.cur; if (!cur || cur.busy) return;
    const q = C.qmap(cert())[cur.qid], code = cur.code;
    cur.busy = true; cur.mode = mode; cur.res = null; render();
    let res = await A.py.run(code, { tests: mode === "check" ? q.tests : [], pkgs: q.pkgs, mode });
    if (ui.cur !== cur) return;   // intussen een andere vraag
    cur.busy = false;
    if (mode === "check" && !res.unavailable) {
      const stat = staticChecks(q, code);
      const tests = res.timeout ? [] : (res.err ? (q.tests || []).map(() => ({ ok: false, msg: "Niet gecontroleerd: de code stopt eerder met een fout." })) : res.checks || []);
      const all = [...stat, ...tests.map(x => x.ok ? x : { ok: false, msg: x.msg })];
      res = Object.assign({}, res, { all, pass: !res.timeout && !res.err && all.length > 0 && all.every(x => x.ok) });
      if (!res.err && !res.timeout && !tests.length) res.all = [...stat, { ok: false, msg: "Geen controles uitgevoerd." }];
      savePrev(q.id, code);
      if (!cur.checked) {
        cur.guess = cur.hints >= 2; cur.ok = C.answer(null, q, res.pass, cur.guess); cur.checked = true;
        if (ui.retry) ui.retry.res.push(cur.ok && !cur.guess); else ui.round.push({ qid: q.id, ok: cur.ok, guess: cur.guess });
        ui.curMs = C.newMilestones(); ui.roundMs.push(...ui.curMs);
      } else cur.rechecked = true;
    }
    cur.res = res; render();
  }

  /* ---------------- einde van een ronde ---------------- */
  function vRound() {
    const c = cert(), items = ui.round, ok = items.filter(x => x.ok && !x.guess).length;
    const rt = ui.retryDone, learning = learningCount(), r = C.progress().pct;
    const missed = [], seen = new Set(); items.forEach(x => { if ((!x.ok || x.guess) && !seen.has(x.qid)) { seen.add(x.qid); missed.push(x.qid); } });
    return `${head()}
      <div class="pbar"><button class="btn ghost" data-act="home">← Terug</button><span class="where">${esc(scopeLabel(ui.scope))}</span></div>
      <div class="card round">
        <span class="eyebrow">Ronde klaar</span>
        <div class="ready"><span class="big">${ok} van ${items.length}</span><span>meteen goed${rt ? `<br><span class="small muted">herkansing: ${rt.ok} van ${rt.n} goed</span>` : ""}</span></div>
        ${ui.roundMs.length ? `<div class="mslist">${ui.roundMs.map(m => `<div class="milestone">✓ ${msText(m)}</div>`).join("")}</div>` : ""}
        <p class="small">Er zit nu ${pct(r)} van de stof in.${learning ? ` ${learning === 1 ? "Eén vraag komt" : learning + " vragen komen"} vanzelf nog terug tot ${learning === 1 ? "hij goed zit" : "ze goed zitten"}.` : ""}</p>
        ${missed.length ? `<details class="more"><summary>Kernlessen van deze ronde (${missed.length})</summary><div class="rlist">${missed.map(id => { const q = C.qmap(c)[id]; return `<div class="ritem"><div class="qt">${q.q}</div>${q.t === "c" ? `<pre class="code">${esc(q.sol)}</pre>` : q.a.map(i => `<div class="ans">${q.o[i]}</div>`).join("")}<div class="small muted">${esc(q.ex)}</div></div>`; }).join("")}</div></details>` : ""}
        <div class="row"><button class="btn primary" data-act="nextround">Volgende ronde →</button><button class="btn" data-act="home">Klaar voor nu</button></div>
      </div>`;
  }

  /* ---------------- render ---------------- */
  function render() { app.innerHTML = ui.view === "practice" ? vPractice() : ui.view === "round" ? vRound() : ui.view === "overview" ? vOverview() : vHome(); saveRound(); }
  /* Lopende ronde bewaren op dit toestel (T, 25-11-2026): een telefoon laadt de pagina soms opnieuw als hij even
     verborgen was. Bij opnieuw openen ga je verder bij dezelfde vraag. Ouder dan 3 uur = weggooien. */
  const ROUND_KEY = "cca-round", ROUND_MAX_AGE = 3 * 3600 * 1000;
  function saveRound() {
    if (!ui.ready) return;   // nog niet hersteld: niets overschrijven
    try {
      if (ui.view !== "practice" && ui.view !== "round") { localStorage.removeItem(ROUND_KEY); return; }
      if (ui.histIdx != null) return;   // even terugkijken: de lopende vraag niet overschrijven
      localStorage.setItem(ROUND_KEY, JSON.stringify({ at: Date.now(), cert: C.state.activeCert, view: ui.view, from: ui.from, scope: ui.scope, cur: ui.cur,
        recent: ui.recent, round: ui.round, retry: ui.retry, retryDone: ui.retryDone, roundMs: ui.roundMs, hist: ui.hist || [] }));
    } catch (e) {}
  }
  function restoreRound() {
    try {
      const r = JSON.parse(localStorage.getItem(ROUND_KEY) || "null");
      if (!r || Date.now() - r.at > ROUND_MAX_AGE || !A.certs[r.cert]) { localStorage.removeItem(ROUND_KEY); return false; }
      const qm = C.qmap(A.certs[r.cert]);
      if (r.view === "practice" && !(r.cur && qm[r.cur.qid])) { localStorage.removeItem(ROUND_KEY); return false; }
      C.state.activeCert = r.cert;
      Object.assign(ui, { view: r.view, from: r.from, scope: r.scope, cur: r.cur, recent: r.recent || [], round: r.round || [], retry: r.retry || null,
        retryDone: r.retryDone || null, roundMs: r.roundMs || [], curMs: [], hist: (r.hist || []).filter(h => qm[h.qid]), histIdx: null, live: null });
      return true;
    } catch (e) { return false; }
  }
  function setCert(id) {
    C.state.activeCert = id; C.save(); ui.view = "home"; ui.confirm = null; ui.importMsg = null;
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    render(); toTop();
  }
  function resetRound() { ui.round = []; ui.retry = null; ui.retryDone = null; ui.roundMs = []; ui.hist = []; ui.histIdx = null; ui.live = null; }
  function start(kind, id) {
    ui.from = ui.view === "overview" ? "overview" : "home";   // waar 'Stoppen' naartoe gaat
    ui.scope = kind === "all" || kind === "weak" || kind === "hard" ? { kind } : { kind, id };
    ui.recent = []; resetRound();
    newQuestion(); ui.view = "practice"; render(); toTop(".pbar");
  }
  /* Radar: het examen staat in een venster zonder eigen scrollbalk; de Radar-pagina scrolt.
     Zet het gevraagde blok (bijv. de vraag) zo hoog mogelijk, direct onder de vaste tabbladen van de Radar. */
  function toTop(sel) {
    const el = sel ? document.querySelector(sel) : null;
    try {
      if (window.parent !== window && window.frameElement) {
        const pdoc = window.parent.document, sticky = pdoc.querySelector(".filters");
        // Hoogte van de vaste tabbalk plus waar hij blijft plakken (veilige zone bovenaan het scherm)
        const off = sticky ? sticky.getBoundingClientRect().height + (parseFloat(window.parent.getComputedStyle(sticky).top) || 0) : 0;
        const y = window.frameElement.getBoundingClientRect().top + window.parent.scrollY + (el ? el.getBoundingClientRect().top : 0) - off - 10;
        window.parent.scrollTo(0, Math.max(0, y));
        return;
      }
    } catch (e) { /* ander domein: val terug op gewoon scrollen */ }
    if (el) el.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
  }
  function check() {
    const cur = ui.cur; if (!cur || cur.checked) return;
    const q = C.qmap(cert())[cur.qid]; if (cur.sel.length !== q.a.length) return;
    cur.ok = C.answer(null, q, cur.sel, cur.guess); cur.checked = true;
    if (ui.retry) ui.retry.res.push(cur.ok && !cur.guess);
    else ui.round.push({ qid: q.id, ok: cur.ok, guess: cur.guess });
    ui.curMs = C.newMilestones(); ui.roundMs.push(...ui.curMs);
    render();
  }
  function showRound() {
    if (ui.retry) ui.retryDone = { n: ui.retry.queue.length, ok: ui.retry.res.filter(Boolean).length };
    ui.retry = null; ui.view = "round"; ui.cur = null; render(); toTop();
  }
  /* Terug naar de vorige vraag (T, 3-12-2026): beantwoorde vragen van deze ronde blijven bekijkbaar,
     met je antwoord en de uitleg. Opnieuw beantwoorden telt niet; "Volgende" gaat terug naar waar je was. */
  const HIST_MAX = 30;
  function backBtn() {
    const n = (ui.hist || []).length, at = ui.histIdx == null ? n : ui.histIdx;
    return at > 0 ? `<button class="btn ghost sm backq" data-act="prevq" aria-label="Vorige vraag">‹ Vorige</button>` : "";
  }
  function prevQ() {
    const h = ui.hist || []; if (!h.length) return;
    if (ui.histIdx == null) { ui.live = ui.cur; ui.histIdx = h.length; }
    if (ui.histIdx <= 0) return;
    ui.histIdx--; ui.cur = h[ui.histIdx]; ui.explain = false; ui.reportOpen = false; ui.reportDone = null; ui.curMs = [];
    render(); toTop(".pbar");
  }
  function forwardQ() {
    ui.histIdx++;
    if (ui.histIdx >= ui.hist.length) { ui.cur = ui.live; ui.live = null; ui.histIdx = null; }
    else ui.cur = ui.hist[ui.histIdx];
    ui.explain = false; ui.curMs = []; render(); toTop(".pbar");
  }
  function next() {
    if (ui.histIdx != null) return forwardQ();
    if (ui.cur && ui.cur.checked) { ui.hist = (ui.hist || []).concat([Object.assign({}, ui.cur, { busy: false })]).slice(-HIST_MAX); }
    if (ui.retry) {
      if (ui.retry.i >= ui.retry.queue.length - 1) return showRound();
      ui.retry.i++; newQuestion(); render(); toTop(".pbar"); return;
    }
    if (ui.round.length >= ROUND) {
      const list = retryList();
      if (list.length) { ui.retry = { queue: C.shuffle(list), i: 0, res: [] }; newQuestion(); render(); toTop(".pbar"); return; }
      return showRound();
    }
    newQuestion(); render(); toTop(".pbar");
  }
  function nextRound() { resetRound(); ui.view = "practice"; newQuestion(); render(); toTop(".pbar"); }
  function flash(text) {
    let t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); t.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(20px + env(safe-area-inset-bottom,0px));background:var(--ink);color:var(--paper);padding:10px 16px;border-radius:8px;font-size:0.9rem;z-index:40;max-width:calc(100% - 32px)"; document.body.appendChild(t); }
    t.textContent = text; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2400);
  }

  const H = {
    cert: el => setCert(el.dataset.id),
    overview: () => { ui.view = "overview"; try { history.replaceState(null, "", location.pathname); } catch (e) {} render(); toTop(); },
    home: () => { ui.view = ui.from === "overview" ? "overview" : "home"; render(); toTop(); },
    // Kaart in het overzicht: direct oefenen, zonder tussenscherm (T, 25-11-2026)
    go: el => { C.state.activeCert = el.dataset.id; C.save(); try { history.replaceState(null, "", "#" + el.dataset.id); } catch (e) {} start("weak"); },
    start: el => start(el.dataset.kind, el.dataset.id),
    toggle: el => { ui.open[el.dataset.id] = !ui.open[el.dataset.id]; render(); },
    check, next, nextround: nextRound,
    crun: () => codeRun("run"),
    prevq: prevQ,
    sortmode: () => { ui.sortMode = !ui.sortMode; render(); },
    sortmove: el => {
      const o = currentOrder(), i = o.indexOf(el.dataset.id), j = i + Number(el.dataset.dir);
      if (j < 0 || j >= o.length) return;
      [o[i], o[j]] = [o[j], o[i]];
      try { localStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch (e) {}
      render();
    },
    sortreset: () => { try { localStorage.removeItem(ORDER_KEY); } catch (e) {} render(); },
    try: el => { const k = cert().cards.find(x => x.id === el.dataset.id); ui.tries = ui.tries || {}; ui.tries[k.id] = { code: k.code, res: null, busy: false }; tryRun(k.id); },
    tryrun: el => tryRun(el.dataset.id),
    tryreset: el => { const k = cert().cards.find(x => x.id === el.dataset.id); ui.tries[k.id] = { code: k.code, res: null, busy: false }; render(); },
    showcard: el => { ui.cardShow = ui.cardShow === el.dataset.id ? null : el.dataset.id; render(); },
    ccheck: () => codeRun("check"),
    chint: () => { const c = ui.cur; if (c) { c.hints = Math.min((C.qmap(cert())[c.qid].h || []).length, c.hints + 1); render(); } },
    cprev: () => { const c = ui.cur, p = c && prevCode(c.qid); if (p) { c.code = p.code; render(); } },
    guess: () => { if (ui.cur && !ui.cur.checked) { ui.cur.guess = !ui.cur.guess; render(); } },
    allwhy: () => { ui.allWhy = true; render(); },
    explain: () => { ui.explain = !ui.explain; if (!(ui.cur && ui.cur.checked)) ui.explainAbove = ui.explain; render(); if (ui.explain) { const ex = document.querySelector(".explain"); if (ex && ui.cur && ui.cur.checked) ex.scrollIntoView({ block: "nearest" }); } },
    report: () => { ui.reportOpen = !ui.reportOpen; ui.reportDone = null; render(); if (ui.reportOpen) { const b = document.getElementById("reportBox"); if (b) b.focus(); } },
    sendreport: async () => {
      const q = C.qmap(cert())[ui.cur.qid]; const text = ui.reportText; const where = await C.report(null, q, text);
      ui.reportOpen = false; ui.reportText = "";
      // In de Radar (GitHub Pages) gaat een melding als GitHub-issue naar de repository; de maandcontrole verwerkt die.
      if (where !== "account") { try { window.open(C.reportUrl(q, text), "_blank", "noopener"); } catch (e) {} }
      ui.reportDone = where === "account" ? "Gemeld. Deze melding wordt meegenomen bij de volgende update van de vragenbank."
        : "GitHub opent met je melding; tik daar op <b>Create</b>. De maandcontrole verwerkt hem. De melding staat ook in je export.";
      render();
    },
    export: () => { ui.exportOpen = !ui.exportOpen; render(); },
    copy: () => { const box = document.getElementById("exportBox"); const fb = () => { if (box) { box.focus(); box.select(); } };
      try { navigator.clipboard.writeText(C.exportJSON()).then(() => flash("Gekopieerd."), fb); } catch (e) { fb(); } },
    download: async () => {
      const filename = "academy-voortgang-" + new Date().toISOString().slice(0, 10) + ".json";
      try {
        if (C.store.downloads) { await C.store.downloads.save({ filename, data: C.exportJSON() }); flash("Back-up opgeslagen."); return; }
        // Radar (GitHub Pages): gewone browserdownload naar de map Downloads
        const url = URL.createObjectURL(new Blob([C.exportJSON()], { type: "application/json" }));
        const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        flash("Back-up staat in je downloads.");
      } catch (e) { flash("Downloaden lukte niet."); }
    },
    confirm: el => { ui.confirm = el.dataset.what; ui.importMsg = null; render(); },
    cancel: () => { ui.confirm = null; render(); },
    doimport: () => { const r = C.importJSON(ui.importText); ui.confirm = null; ui.importMsg = r.ok ? { ok: true, text: "Voortgang geïmporteerd." } : { ok: false, text: r.msg }; if (r.ok) ui.importText = ""; render(); },
    doreset: () => { C.resetCert(C.state.activeCert); ui.confirm = null; render(); flash("Voortgang gewist."); }
  };

  document.addEventListener("click", e => { const el = e.target.closest("[data-act]"); if (!el || el.disabled) return; const h = H[el.dataset.act]; if (h) h(el, e); });
  document.addEventListener("toggle", e => { if (e.target.matches && e.target.matches("details.pick")) ui.pickOpen = e.target.open; }, true);
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.matches("input[data-opt]") && ui.cur && !ui.cur.checked) {
      const q = C.qmap(cert())[ui.cur.qid], oi = +t.dataset.opt;
      if (q.t === "m") { if (t.checked) { if (!ui.cur.sel.includes(oi) && ui.cur.sel.length < q.a.length) ui.cur.sel.push(oi); } else ui.cur.sel = ui.cur.sel.filter(x => x !== oi); }
      else ui.cur.sel = [oi];
      render(); const f = document.querySelector('input[data-opt="' + oi + '"]'); if (f) f.focus();
    }
    if (t.id === "importFile" && t.files && t.files[0]) { const fr = new FileReader(); fr.onload = () => { ui.importText = String(fr.result || ""); ui.importMsg = null; render(); }; fr.readAsText(t.files[0]); }
  });
  document.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "importBox") { ui.importText = t.value; const b = document.querySelector('[data-what="import"]'); if (b) b.disabled = !t.value.trim(); }
    if (t.id === "codeBox" && ui.cur) { ui.cur.code = t.value; saveRound(); }
    if (t.matches(".try-ed") && ui.tries && ui.tries[t.dataset.card]) ui.tries[t.dataset.card].code = t.value;
    if (t.id === "reportBox") { ui.reportText = t.value; const b = document.querySelector('[data-act="sendreport"]'); if (b) b.disabled = !t.value.trim(); }
  });
  // Editor: Tab = 4 spaties; Enter houdt de inspringing aan (en springt in na een regel die op : eindigt).
  document.addEventListener("keydown", e => {
    const t = e.target; if (!t.matches(".code-ed") || e.metaKey || e.ctrlKey || e.altKey) return;
    const put = txt => { const a = t.selectionStart, b = t.selectionEnd; t.setRangeText(txt, a, b, "end"); t.dispatchEvent(new Event("input", { bubbles: true })); };
    if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); put("    "); }
    else if (e.key === "Enter") {
      const before = t.value.slice(0, t.selectionStart), line = before.slice(before.lastIndexOf("\n") + 1);
      const ind = (line.match(/^ */) || [""])[0] + (/:\s*$/.test(line) ? "    " : "");
      e.preventDefault(); put("\n" + ind);
    }
  });
  document.addEventListener("keydown", e => {
    if (e.target.matches("textarea, input[type=text], select") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (ui.view === "round" && e.key === "Enter" && !e.target.matches("button, a, summary")) { e.preventDefault(); nextRound(); return; }
    if (ui.view !== "practice" || !ui.cur) return;
    const cur = ui.cur, q = C.qmap(cert())[cur.qid];
    if (q.t === "c") { if (e.key === "Enter" && cur.checked && !e.target.matches("button, a, summary")) { e.preventDefault(); next(); } return; }
    const n = parseInt(e.key, 10);
    if (!cur.checked && n >= 1 && n <= cur.order.length) {
      const oi = cur.order[n - 1];
      if (q.t === "m") { if (cur.sel.includes(oi)) cur.sel = cur.sel.filter(x => x !== oi); else if (cur.sel.length < q.a.length) cur.sel.push(oi); }
      else cur.sel = [oi];
      render();
    } else if (!cur.checked && (e.key === "g" || e.key === "G")) { cur.guess = !cur.guess; render();
    } else if (e.key === "Enter" && !e.target.matches("button, a, summary")) { e.preventDefault(); if (cur.checked) next(); else check(); }
  });

  /* ---------------- start ---------------- */
  // Opslagstatus bijwerken zonder het oefenscherm opnieuw te tekenen (dat zou een half beantwoorde vraag storen).
  C.store.onChange(() => {
    if (ui.view === "home" && !(document.activeElement && document.activeElement.matches("textarea"))) { render(); return; }
    const el = document.querySelector(".save"); if (!el) return;
    const m = C.store.mode; el.className = "save " + m;
    el.lastChild.textContent = m === "account" ? (C.store.error ? "Opslaan mislukt, opnieuw proberen…" : "Opgeslagen in je account") : m === "browser" ? "Opgeslagen op dit toestel" : "Niet opgeslagen";
  });
  let h = ""; try { h = (location.hash || "").slice(1); } catch (e) {}
  // Direct naar één vraag: #cert:vraag-id (handig voor links en tests), bijv. #py:p1-16
  let direct = null; { const m = h.match(/^(\w+):([\w-]+)$/); if (m && A.certs[m[1]] && C.qmap(A.certs[m[1]])[m[2]]) { direct = m[2]; h = m[1]; } }
  if (h && A.certs[h]) C.state.activeCert = h;
  // Zonder cursus in het adres: eerst het overzicht (bij één cursus direct die cursus).
  if (!(h && A.certs[h]) && courseIds().length > 1) ui.view = "overview";
  render();
  C.init().then(() => {
    ui.ready = true;
    if (h && A.certs[h]) C.state.activeCert = h;
    if (direct) { const q = C.qmap(cert())[direct]; ui.from = "home"; ui.scope = { kind: "sub", id: q.s }; ui.recent = [q.id]; resetRound(); setCurrent(q); ui.view = "practice"; render(); return; }
    if (restoreRound()) { render(); return; }
    if (ui.view === "overview") { render(); return; }
    if (!A.certs[C.state.activeCert]) C.state.activeCert = "ccaof";
    if (ui.view === "home") render();
  });
})();

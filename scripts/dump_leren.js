// Zet de vragen van één cursus als JSON op stdout (voor scripts/check_python_course.py).
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..", "app", "leren");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const s of scripts) if (fs.existsSync(path.join(root, s))) vm.runInContext(fs.readFileSync(path.join(root, s), "utf8"), ctx, { filename: s });
const c = ctx.window.Academy.certs[process.argv[2] || "py"];
process.stdout.write(JSON.stringify(process.argv[3] === "all" ? { questions: c.questions, cards: c.cards || [], walks: c.walks || {}, terms: c.terms || {} } : c.questions));

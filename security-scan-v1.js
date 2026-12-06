/* Pulls every Aikido issue for the sudosilo repos and saves security-v1.json with counts only:
   open and fixed by severity, type and repo, fixes per month, time to fix, and a daily history.
   Needs AIKIDO_CLIENT_ID and AIKIDO_CLIENT_SECRET secrets (Aikido settings, integrations, REST API). */
const fs = require("fs");
const ID = process.env.AIKIDO_CLIENT_ID, SECRET = process.env.AIKIDO_CLIENT_SECRET;
const OUT = "security-v1.json";

const pick = (o, keys) => { for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k]; return null; };
const toMs = v => { if (v == null) return null; if (typeof v === "number") return v < 1e12 ? v * 1000 : v; const t = Date.parse(v); return isNaN(t) ? null : t; };
const month = ms => new Date(ms - 8 * 3600e3).toISOString().slice(0, 7);
const day = ms => new Date(ms - 8 * 3600e3).toISOString().slice(0, 10);

(async () => {
  if (!ID || !SECRET) { console.log("AIKIDO_CLIENT_ID or AIKIDO_CLIENT_SECRET secret is missing"); process.exit(1); }
  const tr = await fetch("https://app.aikido.dev/api/oauth/token", {
    method: "POST",
    headers: { Authorization: "Basic " + Buffer.from(ID + ":" + SECRET).toString("base64"), "Content-Type": "application/json" },
    body: JSON.stringify({ grant_type: "client_credentials" })
  });
  if (!tr.ok) { console.log("token: " + tr.status + " " + (await tr.text()).slice(0, 200)); process.exit(1); }
  const token = (await tr.json()).access_token;

  let issues = [];
  for (let page = 0; page < 50; page++) {
    const r = await fetch(`https://app.aikido.dev/api/public/v1/issues/export?format=json&filter_status=all&per_page=5000&page=${page}`, { headers: { Authorization: "Bearer " + token } });
    if (!r.ok) { console.log("export: " + r.status + " " + (await r.text()).slice(0, 200)); process.exit(1); }
    const j = await r.json();
    const list = Array.isArray(j) ? j : (j.issues || j.data || []);
    issues = issues.concat(list);
    if (list.length < 5000) break;
  }
  console.log("issues:", issues.length);
  if (issues[0]) console.log("fields:", Object.keys(issues[0]).join(", "));

  const sev = ["critical", "high", "medium", "low"];
  const out = {
    generated: new Date().toISOString(), total: issues.length,
    status: {}, openBySeverity: {}, fixedBySeverity: {}, openByType: {},
    foundByMonth: {}, fixedByMonth: {}, daysToFix: null, repos: {}, history: []
  };
  sev.forEach(s => { out.openBySeverity[s] = 0; out.fixedBySeverity[s] = 0; });
  let fixDays = [];
  issues.forEach(i => {
    const status = String(pick(i, ["status"]) || "open").toLowerCase();
    const s = String(pick(i, ["severity"]) || "low").toLowerCase();
    const type = String(pick(i, ["type", "issue_type", "attack_surface"]) || "other").toLowerCase();
    const repo = String(pick(i, ["code_repo_name", "repo_name", "code_repo", "container_repo_name"]) || "other");
    const found = toMs(pick(i, ["first_detected_at", "detected_at", "created_at"]));
    const closed = toMs(pick(i, ["closed_at", "fixed_at", "resolved_at"]));
    const fixed = status === "closed" || status === "fixed";
    out.status[status] = (out.status[status] || 0) + 1;
    const R = out.repos[repo] = out.repos[repo] || { open: 0, fixed: 0, critical: 0, high: 0 };
    if (status === "open") {
      out.openBySeverity[s] = (out.openBySeverity[s] || 0) + 1;
      out.openByType[type] = (out.openByType[type] || 0) + 1;
      R.open++; if (s === "critical") R.critical++; if (s === "high") R.high++;
    }
    if (fixed) {
      out.fixedBySeverity[s] = (out.fixedBySeverity[s] || 0) + 1; R.fixed++;
      if (closed) out.fixedByMonth[month(closed)] = (out.fixedByMonth[month(closed)] || 0) + 1;
      if (closed && found && closed >= found) fixDays.push((closed - found) / 864e5);
    }
    if (found) out.foundByMonth[month(found)] = (out.foundByMonth[month(found)] || 0) + 1;
  });
  if (fixDays.length) out.daysToFix = Math.round(fixDays.reduce((a, b) => a + b, 0) / fixDays.length * 10) / 10;

  let old = {};
  try { old = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch (e) {}
  const today = day(Date.now());
  out.history = (old.history || []).filter(h => h.date !== today);
  out.history.push({ date: today, open: out.status.open || 0, fixed: (out.status.closed || 0) + (out.status.fixed || 0), critical: out.openBySeverity.critical, high: out.openBySeverity.high });
  out.history = out.history.slice(-400);
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
  console.log("open", out.status.open || 0, "fixed", (out.status.closed || 0) + (out.status.fixed || 0), out.openBySeverity);
})();

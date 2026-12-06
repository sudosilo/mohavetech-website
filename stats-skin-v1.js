/* Statistics page skins. Classic keeps the original look. Report turns the page into a light,
   printed-report style sheet: a headline strip of key numbers, each section in its own card,
   and calmer bar colors. The choice is remembered on this device. */
(function () {
  var KEY = "hub-stats-skin";
  var css = ""
    + "html.stats-report body #stats-view#stats-view{--ink:#1d2330;--muted:#5d6675;--line:#dcd8cf;--paper:#f7f5f0;--card:#ffffff;--accent:#2f5d8a;--accent2:#c2410c;"
    + "background:var(--paper)!important;color:var(--ink)!important;max-width:1000px;margin:12px auto 40px;padding:28px 28px 36px;border-radius:14px;"
    + "box-shadow:0 10px 40px rgba(0,0,0,.35);font-family:system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;column-count:auto!important}"
    + "html.stats-report body #stats-view#stats-view *{color:inherit!important;-webkit-text-fill-color:currentColor!important;text-shadow:none!important}"
    + "html.stats-report body #stats-view#stats-view h2{font-size:13px;font-weight:650;letter-spacing:.02em;color:var(--accent)!important;margin:0 0 10px;padding:0;border:0;background:none!important;font-family:inherit;text-transform:none}"
    + "html.stats-report body #stats-view#stats-view .sr-title{font-size:30px;font-weight:700;letter-spacing:-.01em;margin:0 0 4px;color:var(--ink)!important}"
    + "html.stats-report body #stats-view#stats-view .sr-sub{color:var(--muted)!important;margin:0 0 20px;max-width:64ch}"
    + "html.stats-report body #stats-view#stats-view .sr-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 22px}"
    + "html.stats-report body #stats-view#stats-view .sr-kpi{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px}"
    + "html.stats-report body #stats-view#stats-view .sr-kpi b{display:block;font-size:28px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ink)!important;line-height:1.1}"
    + "html.stats-report body #stats-view#stats-view .sr-kpi span{display:block;color:var(--muted)!important;font-size:13px;margin-top:4px}"
    + "html.stats-report body #stats-view#stats-view .sr-card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 18px;margin:0 0 14px;break-inside:avoid}"
    + "html.stats-report body #stats-view#stats-view p{margin:0 0 6px;max-width:72ch}"
    + "html.stats-report body #stats-view#stats-view p[style*='font-size:13px'],html.stats-report body #stats-view#stats-view p[style*='font-size: 13px']{color:var(--muted)!important}"
    + "html.stats-report body #stats-view#stats-view div[style*='margin-bottom']{font-variant-numeric:tabular-nums}"
    + "html.stats-report body #stats-view#stats-view span[style*='height:10px']{height:8px!important;border-radius:4px!important}"
    + "html.stats-report body #stats-view#stats-view span[style*='#00ff00'],html.stats-report body #stats-view#stats-view span[style*='#2447f5']{background:var(--accent)!important}"
    + "html.stats-report body #stats-view#stats-view span[style*='#c9ccd4']{background:#e5e2da!important}"
    + "html.stats-report body #stats-view#stats-view #monthly-tabs button{background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:999px;font-family:inherit!important;padding:6px 14px!important}"
    + "html.stats-report body #stats-view#stats-view #monthly-tabs button[style*='rgb(0, 255, 0)'],html.stats-report body #stats-view#stats-view #monthly-tabs button[style*='#00ff00;color:black']{background:var(--accent)!important;color:#fff!important;border-color:var(--accent)!important}"
    + "html.stats-report body #stats-view#stats-view #monthly-frame{border:1px solid var(--line)!important;border-radius:10px}"
    + "html.stats-report body #stats-view#stats-view a{color:var(--accent)!important}"
    + "html.stats-report body #stats-view#stats-view .sr-charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:0 0 22px}"
    + "html.stats-report body #stats-view#stats-view .sr-chart{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px}"
    + "html.stats-report body #stats-view#stats-view .sr-chart h3{font-size:13px;font-weight:650;color:var(--accent)!important;margin:0 0 8px}"
    + "html.stats-report body #stats-view#stats-view .sr-chart svg{display:block;width:100%;height:auto}"
    + "html.stats-report body #stats-view#stats-view .sr-legend{display:grid;grid-template-columns:auto 1fr auto;gap:2px 8px;font-size:13px;margin-top:8px;align-items:center}"
    + "html.stats-report body #stats-view#stats-view .sr-legend i{display:inline-block;width:10px;height:10px;border-radius:2px}"
    + "html.stats-report body #stats-view#stats-view .sr-legend em{font-style:normal;font-variant-numeric:tabular-nums;color:var(--muted)!important;text-align:right}"
    + "html.stats-report body #stats-view#stats-view .sr-note{font-size:12px;color:var(--muted)!important;margin-top:6px}"
    + "#stats-skin{display:flex;gap:6px;justify-content:flex-end;margin:0 0 8px}"
    + "html body #stats-view #stats-skin button{-webkit-text-fill-color:#1d2330!important;font:13px system-ui,sans-serif!important;padding:4px 12px!important;border-radius:999px!important;border:1px solid #9aa0aa!important;background:#fff!important;color:#1d2330!important;cursor:pointer}"
    + "html.stats-report body #stats-view#stats-view #stats-skin button.on,html body #stats-view #stats-skin button.on{background:#2f5d8a!important;border-color:#2f5d8a!important;color:#fff!important;-webkit-text-fill-color:#fff!important}"
    + "@media (max-width:600px){html.stats-report #stats-view{padding:18px 16px 28px;margin:8px 0 30px;border-radius:0}html.stats-report #stats-view .sr-title{font-size:24px}html.stats-report #stats-view .sr-kpi b{font-size:22px}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function get() { try { return localStorage.getItem(KEY) || "report"; } catch (e) { return "report"; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} apply(); }
  function apply() { document.documentElement.classList.toggle("stats-report", get() === "report"); dress(); }

  var vel = null;
  fetch("velocity-v1.json?t=" + Math.floor(Date.now() / 600000)).then(function (r) { return r.json(); }).then(function (d) { vel = d; redo(); }).catch(function () {});
  var extra = {};
  ["pages-v1.json", "railway-sites-v1.json", "cloudflare-sites-v1.json", "stores-v1.json"].forEach(function (f) {
    fetch(f + "?t=" + Math.floor(Date.now() / 600000)).then(function (r) { return r.json(); }).then(function (d) { extra[f] = d; redo(); }).catch(function () {});
  });
  function redo() { var h = document.querySelector("#stats-view .sr-head"); if (h) h.remove(); dress(); }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function list(d) { return !d ? [] : Array.isArray(d) ? d : (d.sites || d.pages || []); }

  // donut chart with a legend
  function donut(title, parts, center, note) {
    var total = parts.reduce(function (a, p) { return a + p[1]; }, 0) || 1, r = 52, c = 2 * Math.PI * r, off = 0, arcs = "";
    parts.forEach(function (p) {
      var len = p[1] / total * c;
      if (len > 0) arcs += '<circle r="' + r + '" cx="70" cy="70" fill="none" stroke="' + p[2] + '" stroke-width="22" stroke-dasharray="' + Math.max(0, len - 1.5) + ' ' + (c - len + 1.5) + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 70 70)"/>';
      off += len;
    });
    var h = '<div class="sr-chart"><h3>' + esc(title) + '</h3><svg viewBox="0 0 140 140" style="max-width:170px;margin:0 auto">' + arcs
      + '<text x="70" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="#1d2330">' + esc(center[0]) + '</text>'
      + '<text x="70" y="86" text-anchor="middle" font-size="10" fill="#5d6675">' + esc(center[1]) + '</text></svg><div class="sr-legend">';
    parts.forEach(function (p) { h += '<i style="background:' + p[2] + '"></i><span>' + esc(p[0]) + '</span><em>' + fmt(p[1]) + '</em>'; });
    return h + '</div>' + (note ? '<div class="sr-note">' + esc(note) + '</div>' : '') + '</div>';
  }
  // vertical column chart
  function columns(title, rows, color, unit, note) {
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }).concat([1])), n = rows.length, w = 300, hgt = 150, bw = w / n;
    var g = "";
    rows.forEach(function (r, i) {
      var bh = r[1] / max * 110, x = i * bw + bw * 0.18, cw = bw * 0.64;
      g += '<rect x="' + x + '" y="' + (125 - bh) + '" width="' + cw + '" height="' + bh + '" rx="3" fill="' + color + '"/>';
      g += '<text x="' + (x + cw / 2) + '" y="' + (120 - bh) + '" text-anchor="middle" font-size="10" font-weight="600" fill="#1d2330">' + fmt(r[1]) + '</text>';
      g += '<text x="' + (x + cw / 2) + '" y="140" text-anchor="middle" font-size="9" fill="#5d6675">' + esc(r[0]) + '</text>';
    });
    return '<div class="sr-chart"><h3>' + esc(title) + '</h3><svg viewBox="0 0 ' + w + ' ' + hgt + '"><line x1="0" y1="125.5" x2="' + w + '" y2="125.5" stroke="#dcd8cf"/>' + g + '</svg>' + (note ? '<div class="sr-note">' + esc(note) + '</div>' : '') + '</div>';
  }
  // 24 hour clock of when the coding happens
  function clock(title, hours, note) {
    var max = Math.max.apply(null, hours.concat([0.1])), g = "";
    for (var i = 0; i < 24; i++) {
      var a = (i / 24) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 0.85) / 24) * 2 * Math.PI - Math.PI / 2, r0 = 30, r1 = 30 + hours[i] / max * 52;
      var p = function (ang, rr) { return (80 + rr * Math.cos(ang)).toFixed(1) + " " + (80 + rr * Math.sin(ang)).toFixed(1); };
      g += '<path d="M' + p(a, r0) + ' L' + p(a, r1) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + p(a2, r1) + ' L' + p(a2, r0) + ' A' + r0 + ' ' + r0 + ' 0 0 0 ' + p(a, r0) + 'Z" fill="' + (i >= 6 && i < 18 ? "#c2410c" : "#2f5d8a") + '" opacity="' + (0.35 + 0.65 * hours[i] / max).toFixed(2) + '"/>';
    }
    [["12a", 0], ["6a", 6], ["12p", 12], ["6p", 18]].forEach(function (l) {
      var a = (l[1] / 24) * 2 * Math.PI - Math.PI / 2;
      g += '<text x="' + (80 + 22 * Math.cos(a)).toFixed(1) + '" y="' + (83 + 22 * Math.sin(a)).toFixed(1) + '" text-anchor="middle" font-size="8" fill="#5d6675">' + l[0] + '</text>';
    });
    return '<div class="sr-chart"><h3>' + esc(title) + '</h3><svg viewBox="0 0 160 160" style="max-width:200px;margin:0 auto">' + g + '</svg>' + (note ? '<div class="sr-note">' + esc(note) + '</div>' : '') + '</div>';
  }

  function charts() {
    var h = '<div class="sr-charts">';
    try {
      if (typeof baseDates !== "undefined") {
        var b = [0, 0, 0, 0, 0], now = Date.now();
        Object.keys(baseDates).forEach(function (k) { var d = (now - new Date(baseDates[k]).getTime()) / 864e5; b[d < 7 ? 0 : d < 30 ? 1 : d < 60 ? 2 : d < 90 ? 3 : 4]++; });
        h += donut("Portfolio health", [["Under 7 days", b[0], "#2e9d4f"], ["7 to 30 days", b[1], "#d6b400"], ["30 to 60 days", b[2], "#e07b1a"], ["60 to 90 days", b[3], "#cc3333"], ["Over 90 days", b[4], "#8a8a8a"]], [Math.round(b[0] / Math.max(1, b.reduce(function (x, y) { return x + y; }, 0)) * 100) + "%", "fresh this week"], "Time since each app was last updated.");
      }
    } catch (e) {}
    var pages = list(extra["pages-v1.json"]).length, rail = list(extra["railway-sites-v1.json"]).filter(function (x) { return x.kind === "site"; }).length, cf = list(extra["cloudflare-sites-v1.json"]).length;
    var vercel = Array.prototype.filter.call(document.querySelectorAll("#alpha-view p > a"), function (x) { return /vercel\.app|mohave\.wtf/.test(x.href); }).length;
    h += donut("Where the apps live", [["Vercel", vercel, "#1d2330"], ["GitHub Pages", pages, "#2e9d4f"], ["Railway", rail, "#7a3cff"], ["Cloudflare", cf, "#f38020"]], [fmt(vercel + pages + rail + cf), "live sites"]);
    var stores = {}, products = {};
    list(extra["stores-v1.json"]).forEach(function (x) { stores[x.store] = (stores[x.store] || 0) + 1; products[String(x.name).toLowerCase().slice(0, 12)] = 1; });
    var sc = { "itch.io": "#fa5c5c", "Etsy": "#f1641e", "Shopify": "#5e8e3e", "Gumroad": "#ff5ec8", "Newgrounds": "#ff7f00", "CrazyGames": "#6842ff" };
    var sp = Object.keys(stores).map(function (k) { return [k, stores[k], sc[k] || "#888"]; });
    if (sp.length) h += donut("Store listings", sp, [fmt(sp.reduce(function (a, p) { return a + p[1]; }, 0)), "listings"]);
    if (vel && vel.months) {
      var ms = Object.keys(vel.months).sort().slice(-6);
      var mn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      h += columns("Real coding hours by month", ms.map(function (m) { return [mn[+m.slice(5) - 1], vel.months[m].realHours]; }), "#2f5d8a", "h", "Commits less than 45 minutes apart count as one session.");
      h += columns("Commits by month", ms.map(function (m) { return [mn[+m.slice(5) - 1], vel.months[m].commits]; }), "#c2410c");
      h += columns("New repositories by month", ms.map(function (m) { return [mn[+m.slice(5) - 1], (vel.months[m].created || []).length]; }), "#2e9d4f");
    }
    if (vel && vel.fieldTwin && vel.fieldTwin.byHour) h += clock("When the coding happens", vel.fieldTwin.byHour, "Each wedge is an hour of the day, longer means more coding. Orange is daytime.");
    if (vel && vel.fieldTwin && vel.fieldTwin.offTicketHours != null) h += donut("Coding and the day job", [["Off the clock", vel.fieldTwin.offTicketHours, "#2f5d8a"], ["During a work ticket", vel.fieldTwin.onTicketHours, "#c2410c"]], [Math.round(vel.fieldTwin.offTicketHours / Math.max(1, vel.fieldTwin.offTicketHours + vel.fieldTwin.onTicketHours) * 100) + "%", "off the clock"], "Coding hours matched against Field Twin tickets.");
    return h + '</div>';
  }

  // group each heading and what follows it into a card
  function cards(root) {
    var kids = Array.prototype.slice.call(root.children), card = null;
    kids.forEach(function (k) {
      if (k.classList.contains("sr-card") || k.id === "stats-skin" || k.classList.contains("sr-head") || k.id === "velocity-box" || k.id === "security-box") { card = null; return; }
      if (k.tagName === "H2") { card = document.createElement("section"); card.className = "sr-card"; root.insertBefore(card, k); }
      if (card) card.appendChild(k);
    });
  }

  var busy = false;
  function dress() {
    var el = document.getElementById("stats-view");
    if (!el || busy) return;
    busy = true;
    try {
      if (!document.getElementById("stats-skin")) {
        var bar = document.createElement("div");
        bar.id = "stats-skin";
        bar.innerHTML = '<button type="button" data-v="classic">Classic</button><button type="button" data-v="report">Report</button>';
        bar.addEventListener("click", function (e) { var v = e.target.getAttribute("data-v"); if (v) set(v); });
        el.insertBefore(bar, el.firstChild);
      }
      Array.prototype.forEach.call(document.querySelectorAll("#stats-skin button"), function (b) { b.classList.toggle("on", b.getAttribute("data-v") === get()); });
      if (get() !== "report") {
        var hd = el.querySelector(".sr-head"); if (hd) hd.remove();
        Array.prototype.forEach.call(el.querySelectorAll(".sr-card"), function (c) { while (c.firstChild) c.parentNode.insertBefore(c.firstChild, c); c.remove(); });
        var f = el.querySelector(":scope > h2"); if (f) f.style.display = "";
        busy = false; return;
      }
      if (!el.querySelector(".sr-head")) {
        var head = document.createElement("div");
        head.className = "sr-head";
        var apps = document.querySelectorAll("#alpha-view p > a").length;
        var h = '<div class="sr-title">Mohave Technology Group</div><p class="sr-sub">Portfolio statistics for every app on the index, refreshed from GitHub, the hosts and the stores.</p><div class="sr-kpis">';
        h += '<div class="sr-kpi"><b>' + fmt(apps) + '</b><span>apps on the index</span></div>';
        if (vel) {
          var lines = 0; (vel.repos || []).forEach(function (r) { lines += r.lines; });
          h += '<div class="sr-kpi"><b>' + fmt(vel.realHours || 0) + '</b><span>real hours of coding</span></div>';
          h += '<div class="sr-kpi"><b>' + fmt(lines) + '</b><span>lines of code</span></div>';
          h += '<div class="sr-kpi"><b>' + fmt((vel.repos || []).length) + '</b><span>repositories</span></div>';
        }
        h += '</div>' + charts();
        head.innerHTML = h;
        var sk = document.getElementById("stats-skin");
        el.insertBefore(head, sk.nextSibling);
        var first = el.querySelector(":scope > h2");
        if (first && /^Statistics$/i.test(first.textContent.trim())) first.style.display = "none";
      }
      cards(el);
      ["velocity-box", "security-box"].forEach(function (id) { var b = document.getElementById(id); if (b) cards(b); });
    } finally { busy = false; }
  }

  apply();
  var el = document.getElementById("stats-view");
  if (el && window.MutationObserver) {
    var t = null;
    new MutationObserver(function () { if (busy) return; clearTimeout(t); t = setTimeout(dress, 60); }).observe(el, { childList: true, subtree: true });
  }
})();

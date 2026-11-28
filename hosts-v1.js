/* Who hosts each app. Adds a small host mark at the front of every app row, worked out from the app's own address,
   and a Railway section listing every Railway service that serves a web page (railway-sites-v1.json, every three hours). */
(function () {
  var HOSTS = [
    { test: /\.vercel\.app$|(^|\.)mohave\.wtf$/, name: "Vercel", mark: String.fromCharCode(0x25b2), color: "#222222" },
    { test: /\.up\.railway\.app$|\.railway\.app$/, name: "Railway", mark: "R", color: "#7a3cff" },
    { test: /\.github\.io$/, name: "GitHub Pages", mark: "G", color: "#2da44e" },
    { test: /\.pages\.dev$|\.workers\.dev$/, name: "Cloudflare", mark: "C", color: "#f38020" },
    { test: /\.netlify\.app$/, name: "Netlify", mark: "N", color: "#00a7b5" }
  ];
  function hostOf(href) {
    var h = "";
    try { h = new URL(href, location.href).hostname; } catch (e) { return null; }
    for (var i = 0; i < HOSTS.length; i++) if (HOSTS[i].test.test(h)) return HOSTS[i];
    return { name: "Other host (" + h + ")", mark: "?", color: "#888888" };
  }
  function css() {
    var s = document.createElement("style");
    s.textContent = ".host-mark{display:inline-block;min-width:1.1em;height:1.1em;line-height:1.1em;margin-left:10px;font-size:.72em;font-weight:700;text-align:center;border-radius:3px;color:#fff;-webkit-text-fill-color:#fff;vertical-align:.12em;font-family:system-ui,sans-serif}"
      + ".host-mark.vercel{background:transparent!important;color:inherit;-webkit-text-fill-color:currentColor;opacity:.75}";
    document.head.appendChild(s);
  }
  /* the host mark goes at the end of the row, after the colored dropdown ticks */
  function place(p, m) {
    var ticks = p.querySelectorAll(".troll-toggle");
    var last = ticks.length ? ticks[ticks.length - 1] : null;
    if (last) { if (last.nextSibling !== m) last.insertAdjacentElement("afterend", m); }
    else if (p.lastElementChild !== m) p.appendChild(m);
  }
  function mark() {
    var links = document.querySelectorAll("#category-view p > a, #alpha-view p > a");
    Array.prototype.forEach.call(links, function (a) {
      var p = a.parentNode;
      if (!p) return;
      var have = p.querySelector(".host-mark");
      if (have) { place(p, have); return; }
      var h = hostOf(a.getAttribute("href") || "");
      if (!h) return;
      var m = document.createElement("span");
      m.className = "host-mark" + (h.name === "Vercel" ? " vercel" : "");
      m.textContent = h.mark;
      m.title = "Hosted on " + h.name;
      m.setAttribute("aria-label", m.title);
      if (h.name !== "Vercel") m.style.background = h.color;
      place(p, m);
    });
  }
  function ageColor(d) {
    if (!d) return "#888888";
    var days = Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
    return days < 7 ? "#00ff00" : days < 30 ? "#ffff00" : days < 60 ? "#ffa500" : days < 90 ? "#ff4444" : "#888888";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function railwayLists(sites) {
    var web = sites.filter(function (s) { return s.kind === "site"; });
    if (!web.length) return;
    ["category-view", "alpha-view"].forEach(function (id) {
      var box = document.getElementById(id);
      if (!box || box.querySelector(".rws-head")) return;
      var h = document.createElement("h2");
      h.className = "rws-head";
      h.textContent = "Railway";
      var gp = box.querySelector(".gp-head");
      if (gp) box.insertBefore(h, gp); else box.appendChild(h);
      web.forEach(function (s) {
        var p = document.createElement("p");
        p.className = "rws-row";
        p.innerHTML = '<a href="https://' + esc(s.domain) + '" style="color:' + ageColor(s.lastDeploy) + '">' + esc(s.name) + '</a><span class="tag" style="color:#7a3cff">-' + esc(s.project) + '</span>';
        box.insertBefore(p, gp || null);
      });
    });
  }
  function start() {
    css();
    fetch("railway-sites-v1.json?t=" + Math.floor(Date.now() / 600000), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : { sites: [] }; })
      .then(function (j) { railwayLists((j && j.sites) || []); mark(); })
      .catch(function () { mark(); });
    var n = 0, t = setInterval(function () { mark(); if (++n > 16) clearInterval(t); }, 1500);
  }
  if (document.readyState === "complete") setTimeout(start, 900);
  else window.addEventListener("load", function () { setTimeout(start, 900); });
})();

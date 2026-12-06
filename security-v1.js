/* Security section on the Statistics tab and a security line in each app's drop-down.
   Reads security-v1.json, written twice a day from Aikido by the security-scan workflow. */
(function () {
  var RED = "#cc3333", GREEN = "#2e9d4f", GRAY = "#888888";
  var SEV = [["critical", "#8b0000"], ["high", RED], ["medium", "#e07b1a"], ["low", "#d6b400"]];
  var ALIAS = { "kvs": "kvs-roulette", "offset-listener": "song-offset-listener", "tanksandzombies": "tanks-and-zombies", "equivalence-engine": "cross-venue-equivalence-engine", "ebutuoy": "ebutuoy-frontend", "shitty-ass-trading": "shitty-ass-trading-app", "threat-atlas": "threat-atlas-v3", "tile-spinner": "tilespinneratlas", "dronesim-blue": "dronesim", "coffeekit1": "coffeekit", "rat-site": "rat", "skwiggle": "skwiggle-v105", "ming-globe": "mind-globe" };
  var data = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bar(px, color) { return '<span style="display:inline-block;height:10px;width:' + Math.max(2, px) + 'px;background:' + color + ';vertical-align:middle;border-radius:2px"></span>'; }

  function section() {
    var el = document.getElementById("stats-view");
    if (!el || !data) return;
    var box = document.getElementById("security-box");
    if (!box) {
      box = document.createElement("div");
      box.id = "security-box";
      var v = document.getElementById("velocity-box");
      if (v && v.nextSibling) el.insertBefore(box, v.nextSibling); else el.appendChild(box);
    }
    var d = data, st = d.status || {};
    var open = st.open || 0, fixed = (st.closed || 0) + (st.fixed || 0), ign = (st.ignored || 0) + (st.snoozed || 0);
    var h = '<h2>Security</h2>';
    h += '<p>' + open + ' open, ' + fixed + ' fixed' + (ign ? ', ' + ign + ' ignored or snoozed' : '') + ', from ' + d.total + ' issues Aikido has found.</p>';
    if (d.total) h += '<p>' + Math.round(fixed / d.total * 100) + '% fixed' + (d.daysToFix != null ? ', ' + d.daysToFix + ' days from found to fixed on average' : '') + '.</p>';
    h += '<p style="font-size:13px">Open by severity</p>';
    var maxS = Math.max(1, Math.max.apply(null, SEV.map(function (s) { return d.openBySeverity[s[0]] || 0; })));
    SEV.forEach(function (s) {
      var n = d.openBySeverity[s[0]] || 0, f = (d.fixedBySeverity || {})[s[0]] || 0;
      h += '<div style="margin-bottom:4px;font-size:13px"><span style="display:inline-block;min-width:70px">' + s[0] + '</span> ' + bar(Math.round(n / maxS * 160), s[1]) + ' ' + n + ' open, ' + f + ' fixed</div>';
    });
    var types = Object.keys(d.openByType || {}).sort(function (a, b) { return d.openByType[b] - d.openByType[a]; });
    if (types.length) h += '<p style="font-size:13px">Open by kind: ' + types.map(function (t) { return esc(t.replace(/_/g, " ")) + ' ' + d.openByType[t]; }).join(', ') + '</p>';
    var months = Object.keys(Object.assign({}, d.foundByMonth, d.fixedByMonth)).sort().slice(-6);
    if (months.length) {
      h += '<p style="font-size:13px">Found and fixed by month</p>';
      var maxM = Math.max(1, Math.max.apply(null, months.map(function (m) { return Math.max(d.foundByMonth[m] || 0, d.fixedByMonth[m] || 0); })));
      months.forEach(function (m) {
        h += '<div style="margin-bottom:4px;font-size:13px"><span style="display:inline-block;min-width:70px">' + m + '</span> ' + bar(Math.round((d.foundByMonth[m] || 0) / maxM * 120), RED) + ' ' + (d.foundByMonth[m] || 0) + ' found ' + bar(Math.round((d.fixedByMonth[m] || 0) / maxM * 120), GREEN) + ' ' + (d.fixedByMonth[m] || 0) + ' fixed</div>';
      });
    }
    var hist = (d.history || []).slice(-30);
    if (hist.length > 1) {
      var a = hist[0], b = hist[hist.length - 1];
      h += '<p style="font-size:13px">Since ' + esc(a.date) + ': open went from ' + a.open + ' to ' + b.open + ', fixed from ' + a.fixed + ' to ' + b.fixed + '.</p>';
    }
    var repos = Object.keys(d.repos || {}).filter(function (r) { return d.repos[r].open; }).sort(function (x, y) {
      var X = d.repos[x], Y = d.repos[y]; return (Y.critical * 100 + Y.high * 10 + Y.open) - (X.critical * 100 + X.high * 10 + X.open);
    });
    if (repos.length) {
      h += '<p style="font-size:13px">Most open issues</p>';
      repos.slice(0, 15).forEach(function (r) {
        var R = d.repos[r];
        h += '<div style="margin-bottom:3px;font-size:13px"><span style="display:inline-block;min-width:150px;word-break:break-all">' + esc(r) + '</span> ' + R.open + ' open' + (R.critical ? ', ' + R.critical + ' critical' : '') + (R.high ? ', ' + R.high + ' high' : '') + (R.fixed ? ', ' + R.fixed + ' fixed' : '') + '</div>';
      });
    }
    h += '<p style="font-size:13px">From Aikido, read twice a day. Last read ' + esc(String(d.generated).slice(0, 10)) + '.</p>';
    box.innerHTML = h;
  }

  function lines() {
    if (!data) return;
    var by = {};
    Object.keys(data.repos || {}).forEach(function (r) { by[r.toLowerCase()] = data.repos[r]; });
    Array.prototype.forEach.call(document.querySelectorAll(".appstats-panel"), function (box) {
      if (box.getAttribute("data-sec")) return;
      var p = box.previousElementSibling, a = p && p.querySelector("a");
      if (!a) return;
      box.setAttribute("data-sec", "1");
      var n = a.textContent.trim().toLowerCase(), R = by[n] || by[ALIAS[n]];
      var t = document.createElement("p");
      t.style.margin = "3px 0";
      if (!R) { t.textContent = "Security: no Aikido issues"; t.style.color = GREEN; }
      else {
        t.textContent = "Security: " + R.open + " open" + (R.critical ? " (" + R.critical + " critical)" : R.high ? " (" + R.high + " high)" : "") + ", " + R.fixed + " fixed";
        t.style.color = R.critical || R.high ? RED : R.open ? "#e07b1a" : GREEN;
      }
      var last = box.lastElementChild;
      box.insertBefore(t, last);
    });
  }

  fetch("security-v1.json?t=" + Math.floor(Date.now() / 600000)).then(function (r) { return r.json(); }).then(function (d) {
    data = d;
    section(); lines();
    setInterval(function () { section(); lines(); }, 3000);
  }).catch(function () {});
})();

/* Compact app rows for the desktop index. Each app is one line: the full name first, then as many small icons as the column has room for.
   Hovering a row lifts it above its neighbours with the full size boxed buttons, so every link stays easy to click.
   Replaces the old fit, which shrank all text to make room for full size buttons. */
(function () {
  var Q = "(min-width: 900px) and (hover: hover) and (pointer: fine)";
  var mq = window.matchMedia(Q);
  var V = "#category-view p, #alpha-view p";
  var P = "#category-view p > :not(a:first-child), #alpha-view p > :not(a:first-child)";
  var css = document.createElement("style");
  css.id = "rows-v1";
  css.textContent = "@media " + Q + " {"
    + V.split(", ").map(function (s) { return "html body " + s; }).join(", ") + " { display: flex; align-items: center; gap: 3px; white-space: nowrap; margin: 0 !important; padding: 1px 4px; border-radius: 4px; position: relative; line-height: 1.35; overflow: hidden; }"
    + V.split(", ").map(function (s) { return "html body " + s + " > a:first-child"; }).join(", ") + " { flex: 0 0 auto; max-width: 100%; overflow: hidden; text-overflow: ellipsis; margin-right: 4px; }"
    + P.split(", ").map(function (s) { return "html body " + s; }).join(", ") + " { flex: 0 0 auto; margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important; box-shadow: none !important; line-height: 1 !important; font-size: .8em !important; }"
    + P.split(", ").map(function (s) { return "html body " + s + " svg, html body " + s + " img"; }).join(", ") + " { width: .95em !important; height: .95em !important; }"
    + V.split(", ").map(function (s) { return "html body " + s + ":hover, html body " + s + ":focus-within"; }).join(", ") + " { z-index: 20; overflow: visible; background: var(--rows-bg, #000); box-shadow: 0 0 0 1px currentColor, 0 4px 14px rgba(0,0,0,.35); width: max-content; min-width: 100%; box-sizing: border-box; }"
    + P.split(", ").map(function (s) { return "html body " + s.replace(" > ", ":hover > ") + ", html body " + s.replace(" > ", ":focus-within > "); }).join(", ") + " { font-size: 1em !important; padding: 2px 5px !important; border: 1px solid #888 !important; border-radius: 3px; margin-left: 4px !important; }"
    + V.split(", ").map(function (s) { return "html body " + s + ":hover > a:first-child"; }).join(", ") + " { overflow: visible; }"
    + "#category-view h2, #alpha-view h2 { margin: 10px 0 3px !important; font-size: 1.05em; }"
    + "}";
  document.head.appendChild(css);

  function bg() { return document.documentElement.classList.contains("dark") ? "#05070c" : "#ffffff"; }

  var busy = false;
  function fit() {
    if (busy) return;
    busy = true;
    document.documentElement.style.setProperty("--rows-bg", bg());
    ["category-view", "alpha-view"].forEach(function (id) {
      var v = document.getElementById(id);
      if (!v) return;
      if (!mq.matches) { v.style.height = ""; v.style.overflow = ""; v.style.columnFill = ""; v.style.columnCount = ""; v.style.fontSize = ""; v.style.columnGap = ""; return; }
      if (v.offsetParent === null) return;
      var top = v.getBoundingClientRect().top + window.scrollY;
      v.style.height = Math.max(300, window.innerHeight - top - 10) + "px";
      v.style.overflow = "hidden";
      v.style.columnFill = "auto";
      v.style.columnGap = "18px";
      // Biggest text that fits on one screen; columns stay wide enough for a name plus its icons.
      var sizes = [16, 15, 14, 13, 12.5, 12, 11.5, 11];
      for (var i = 0; i < sizes.length; i++) {
        v.style.fontSize = sizes[i] + "px";
        var n = Math.max(1, Math.floor((v.clientWidth + 18) / (sizes[i] * 16 + 18)));
        v.style.columnCount = n;
        if (v.scrollWidth <= v.clientWidth + 1) break;
      }
    });
    busy = false;
  }
  window.mohaveFitRows = fit;
  function later() { setTimeout(fit, 80); }
  window.addEventListener("load", function () { fit(); setTimeout(fit, 1500); setTimeout(fit, 4000); setTimeout(fit, 8000); });
  window.addEventListener("resize", later);
  document.addEventListener("click", later);
  document.addEventListener("input", later);
})();

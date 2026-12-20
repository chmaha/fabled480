(function () {
  var COLOURS = {
    indigo: { name: "Indigo", bg0: "#2a2b2e", bg1: "#0f1014", pn: "#17181c", bx: "#111217", ac: "#9eb1ff", a2: "#cad4ff", dk: "#0d101c", hv: "#343846" },
    gold:   { name: "Gold", bg0: "#2d2c2b", bg1: "#121110", pn: "#1a1918", bx: "#151412", ac: "#cbb99f", a2: "#e2d8ca", dk: "#161410", hv: "#3f3c37" },
    cyan:   { name: "Cyan", bg0: "#272d2e", bg1: "#0d1314", pn: "#141b1c", bx: "#0e1617", ac: "#4ccce6", a2: "#9de3f1", dk: "#05181c", hv: "#2a4246" },
    orange: { name: "Orange", bg0: "#2f2b28", bg1: "#16110d", pn: "#1e1914", bx: "#19130f", ac: "#ffa057", a2: "#ffcba3", dk: "#201207", hv: "#4b3a2d" },
    ruby:   { name: "Ruby", bg0: "#2f2a2a", bg1: "#150f10", pn: "#1d1717", bx: "#181112", ac: "#ff949d", a2: "#ffc4c9", dk: "#1d0d0f", hv: "#483436" },
    jade:   { name: "Jade", bg0: "#272f2d", bg1: "#0c1513", pn: "#131e1b", bx: "#0d1915", ac: "#1fd8a4", a2: "#84eacd", dk: "#031f17", hv: "#284a40" },
    yellow: { name: "Yellow", bg0: "#2e2e27", bg1: "#15140c", pn: "#1d1c13", bx: "#18160d", ac: "#f5e147", a2: "#faee9a", dk: "#1d1a03", hv: "#474328" },
    grass:  { name: "Grass", bg0: "#2a2e2b", bg1: "#0f1410", pn: "#171c18", bx: "#111712", ac: "#71d083", a2: "#b1e5bb", dk: "#0d1c10", hv: "#354638" },
    lime:   { name: "Lime", bg0: "#2c2e29", bg1: "#12140e", pn: "#1a1c15", bx: "#14170f", ac: "#bde56c", a2: "#dbf1ae", dk: "#151b09", hv: "#3e452f" },
    plum:   { name: "Plum", bg0: "#2d292d", bg1: "#120e13", pn: "#1a161b", bx: "#151016", ac: "#e796f3", a2: "#f2c5f8", dk: "#170a18", hv: "#403142" }
  };
  var KEY = "fabled480-colour", FIRST = "indigo";

  function load() {
    var m = /[?&]colour=([a-z]+)/.exec(window.location.search);
    if (m && COLOURS.hasOwnProperty(m[1])) return m[1];
    try { var c = window.localStorage.getItem(KEY); if (c && COLOURS.hasOwnProperty(c)) return c; } catch (e) {}
    return FIRST;
  }

  function save(c) {
    try { window.localStorage.setItem(KEY, c); } catch (e) {}
  }

  function apply(c) {
    var root = document.documentElement;
    Object.keys(COLOURS[c]).forEach(function (k) { if (k !== "name") root.style.setProperty("--" + k, COLOURS[c][k]); });
    document.querySelectorAll("img[data-shot]").forEach(function (img) {
      var src = "img/" + c + "/" + img.getAttribute("data-shot") + ".webp";
      if (img.getAttribute("src") !== src) img.src = src;
    });
    document.querySelectorAll(".swatch").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-colour") === c ? "true" : "false");
    });
    document.querySelectorAll("[data-colour-name]").forEach(function (el) { el.textContent = COLOURS[c].name; });
  }

  function buildSwatches() {
    document.querySelectorAll(".swatches").forEach(function (box) {
      Object.keys(COLOURS).forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "swatch";
        b.setAttribute("data-colour", c);
        b.setAttribute("aria-label", COLOURS[c].name);
        b.title = COLOURS[c].name;
        b.style.setProperty("--sw", COLOURS[c].ac);
        b.addEventListener("click", function () { save(c); apply(c); });
        box.appendChild(b);
      });
    });
  }

  function buildTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var buttons = group.querySelectorAll("[role=tab]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (o) {
            var on = o === btn;
            o.setAttribute("aria-selected", on ? "true" : "false");
            o.tabIndex = on ? 0 : -1;
            document.getElementById(o.getAttribute("aria-controls")).hidden = !on;
          });
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          var list = Array.prototype.slice.call(buttons), i = list.indexOf(btn);
          var next = list[(i + (e.key === "ArrowRight" ? 1 : list.length - 1)) % list.length];
          next.focus();
          next.click();
        });
      });
    });
  }

  function buildCallouts() {
    document.querySelectorAll(".annotated").forEach(function (fig) {
      var marks = fig.querySelectorAll(".mark"), items = document.querySelectorAll("[data-for='" + fig.id + "'] li");
      function hi(n, on) {
        marks.forEach(function (m) { if (m.getAttribute("data-n") === n) m.classList.toggle("on", on); });
        items.forEach(function (li) { if (li.getAttribute("data-n") === n) li.classList.toggle("on", on); });
      }
      marks.forEach(function (m) {
        m.addEventListener("mouseenter", function () { hi(m.getAttribute("data-n"), true); });
        m.addEventListener("mouseleave", function () { hi(m.getAttribute("data-n"), false); });
      });
      items.forEach(function (li) {
        li.addEventListener("mouseenter", function () { hi(li.getAttribute("data-n"), true); });
        li.addEventListener("mouseleave", function () { hi(li.getAttribute("data-n"), false); });
      });
    });
  }

  apply(load());
  document.addEventListener("DOMContentLoaded", function () {
    buildSwatches();
    apply(load());
    buildTabs();
    buildCallouts();
    latestRelease();
  });

  function latestRelease() {
    if (!window.fetch) return;
    fetch("https://api.github.com/repos/chmaha/fabled480/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        if (!rel || !rel.tag_name || !rel.assets) return;
        var version = rel.tag_name.replace(/^v/, "");
        document.querySelectorAll("[data-release=version]").forEach(function (el) { el.textContent = version; });
        rel.assets.forEach(function (a) {
          document.querySelectorAll("[data-asset]").forEach(function (el) {
            if (a.name.slice(-el.dataset.asset.length) === el.dataset.asset) el.href = a.browser_download_url;
          });
          document.querySelectorAll("[data-size]").forEach(function (el) {
            if (a.name.slice(-el.dataset.size.length) === el.dataset.size) el.textContent = Math.round(a.size / 1e6) + " MB";
          });
        });
      })
      .catch(function () {});
  }
})();

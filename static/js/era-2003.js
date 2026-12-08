/*
 * Easter egg: "2003 mode". Switches the site to the original 2003 bump.net
 * palette (tokens in css/tokens.css under [data-era="2003"]).
 * Triggers (each one toggles): type 2003 anywhere outside a text field,
 * tap the masthead road sign five times, or visit any page with ?2003
 * (?now switches back). The choice is remembered in localStorage and
 * re-applied before first paint by the inline script in head.html.
 */
(function () {
  var KEY = "bump-era";
  var FONTS = "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&family=Roboto+Mono:wght@400;500;700&display=swap";
  var root = document.documentElement;

  function loadFonts() {
    if (document.getElementById("era-2003-fonts")) return;
    var link = document.createElement("link");
    link.id = "era-2003-fonts";
    link.rel = "stylesheet";
    link.href = FONTS;
    document.head.appendChild(link);
  }

  function toast(text) {
    var el = document.querySelector(".era-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "era-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = text;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.remove(); }, 3000);
  }

  function set(on, announce) {
    if (on) { root.setAttribute("data-era", "2003"); loadFonts(); }
    else root.removeAttribute("data-era");
    try { on ? localStorage.setItem(KEY, "2003") : localStorage.removeItem(KEY); } catch (e) {}
    if (announce) toast(on ? "Welcome back to 2003." : "Back to the present.");
  }

  function toggle() { set(root.getAttribute("data-era") !== "2003", true); }

  if (root.getAttribute("data-era") === "2003") loadFonts();

  var q = location.search;
  if (/[?&]2003\b/.test(q)) set(true, true);
  else if (/[?&]now\b/.test(q)) set(false, true);

  var typed = "";
  document.addEventListener("keydown", function (e) {
    var t = e.target;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    typed = (typed + e.key).slice(-4);
    if (typed === "2003") { typed = ""; toggle(); }
  });

  var logo = document.querySelector(".masthead__logo");
  if (logo) {
    var taps = 0, timer;
    logo.addEventListener("click", function () {
      taps += 1;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 1500);
      if (taps >= 5) { taps = 0; toggle(); }
    });
  }
})();

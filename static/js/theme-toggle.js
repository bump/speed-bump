/*
 * Light/dark toggle (area C).
 * Default follows the OS (prefers-color-scheme, handled in tokens.css).
 * Clicking stores an explicit choice in localStorage and sets
 * <html data-theme="light|dark">; head.html re-applies it before first paint.
 */
(function () {
  var KEY = "bump-theme";
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");
  if (!button) return;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function isDark() {
    var forced = root.getAttribute("data-theme");
    if (forced) return forced === "dark";
    return !!(media && media.matches);
  }

  function render() {
    var dark = isDark();
    button.textContent = dark ? "Light" : "Dark";
    button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  button.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    render();
  });

  if (media && media.addEventListener) media.addEventListener("change", render);
  button.hidden = false;
  render();
})();

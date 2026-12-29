// Blocking initial theme setter to avoid light/dark flash on first paint.
(function () {
  var theme = "light";
  try {
    var stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      theme = stored;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.add("js-enabled");
})();


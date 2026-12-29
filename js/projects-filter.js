(function () {
  var filterBar = document.getElementById("archive-filters");
  var statusEl = document.getElementById("archive-status");
  var emptyState = document.getElementById("archive-empty");
  var resetBtn = document.getElementById("archive-reset-btn");
  if (!filterBar) return;

  var buttons = Array.prototype.slice.call(filterBar.querySelectorAll("button[data-filter]"));
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-archive-item]"));
  var groups = Array.prototype.slice.call(document.querySelectorAll("[data-archive-group]"));

  function applyFilter(key, updateUrl) {
    var valid = buttons.some(function (b) {
      return b.getAttribute("data-filter") === key;
    });
    var activeKey = valid ? key : "all";

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === activeKey));
    });

    var visibleCount = 0;
    items.forEach(function (item) {
      var tags = (item.getAttribute("data-tags") || "").split(/\s+/);
      var show = activeKey === "all" || tags.indexOf(activeKey) !== -1;
      item.hidden = !show;
      if (show) visibleCount += 1;
    });

    groups.forEach(function (group) {
      var groupItems = group.querySelectorAll("[data-archive-item]:not([hidden])");
      group.hidden = groupItems.length === 0;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (statusEl) {
      statusEl.textContent =
        visibleCount === 1 ? "1 item shown" : visibleCount + " items shown";
    }

    if (updateUrl && window.history && window.history.pushState) {
      var url = new URL(window.location.href);
      if (activeKey === "all") {
        url.searchParams.delete("filter");
      } else {
        url.searchParams.set("filter", activeKey);
      }
      window.history.pushState({ filter: activeKey }, "", url.toString());
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"), true);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      applyFilter("all", true);
      var allBtn = filterBar.querySelector('button[data-filter="all"]');
      if (allBtn) allBtn.focus();
    });
  }

  window.addEventListener("popstate", function () {
    var params = new URLSearchParams(window.location.search);
    applyFilter(params.get("filter") || "all", false);
  });

  var initialParams = new URLSearchParams(window.location.search);
  var initialFilter = initialParams.get("filter") || "all";
  if (initialFilter !== "all") {
    applyFilter(initialFilter, false);
  }
})();


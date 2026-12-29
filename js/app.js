(function () {
  "use strict";

  function initializeModuleSearch() {
    var search = document.getElementById("moduleSearch");
    var rows = Array.prototype.slice.call(document.querySelectorAll("#moduleTable tbody tr"));
    var feedback = document.getElementById("searchFeedback");

    if (!search || !feedback || rows.length === 0) {
      return;
    }

    search.addEventListener("input", function () {
      var query = search.value.trim().toLocaleLowerCase();
      var visibleCount = 0;

      rows.forEach(function (row) {
        var matches = row.getAttribute("data-searchable").toLocaleLowerCase().indexOf(query) !== -1;
        row.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      });

      feedback.textContent = query
        ? "Showing " + visibleCount + " of " + rows.length + " modules"
        : "Showing all " + rows.length + " modules";
    });
  }

  function initializeDate() {
    var dateElement = document.getElementById("currentDate");
    if (!dateElement) {
      return;
    }

    dateElement.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(new Date());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initializeDate();
    initializeModuleSearch();
  });
})();

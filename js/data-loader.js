(function () {
  "use strict";

  function loadData(file) {
    return new Promise(function(resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", file, true);
      xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
          if (xhr.status === 200) {
            try {
              resolve(JSON.parse(xhr.responseText));
            } catch(e) {
              reject(new Error("JSON parse error: " + e.message));
            }
          } else {
            reject(new Error("HTTP error: " + xhr.status));
          }
        }
      };
      xhr.send();
    });
  }

  async function loadDashboardData() {
    try {
      var [summary, guards, clients, finance] = await Promise.allSettled([
        loadData("data/summary.json"),
        loadData("data/guards.json"),
        loadData("data/clients.json"),
        loadData("data/finance.json")
      ]);

      if (summary.status === "fulfilled" && summary.value) {
        window.dashboardData = window.dashboardData || {};
        window.dashboardData.summary = summary.value;
      }

      if (guards.status === "fulfilled" && guards.value) {
        window.dashboardData = window.dashboardData || {};
        window.dashboardData.guards = guards.value;
      }

      if (clients.status === "fulfilled" && clients.value) {
        window.dashboardData = window.dashboardData || {};
        window.dashboardData.clients = clients.value;
      }

      if (finance.status === "fulfilled" && finance.value) {
        window.dashboardData = window.dashboardData || {};
        window.dashboardData.finance = finance.value;
      }

      console.log("Dashboard data loaded successfully", window.dashboardData);
    } catch(error) {
      console.warn("Could not load dashboard data:", error);
    }
  }

  document.addEventListener("DOMContentLoaded", function() {
    loadDashboardData();
  });

  window.loadDashboardData = loadDashboardData;
})();
(function () {
  "use strict";

  var modules = {
    "ceo-dashboard": {
      title: "CEO Dashboard",
      subtitle: "A clear view of your security business.",
      description: "The executive overview will be built here using the shared PELT workspace components."
    },
    "guard-roster": {
      title: "Guard Roster",
      subtitle: "People, assignments, and guard scheduling.",
      description: "The guard roster and check-in experience will be built here using the shared PELT workspace components."
    },
    "incident-reports": {
      title: "Supervisor Incident Reports",
      subtitle: "Structured reporting for supervisors and field teams.",
      description: "Supervisor incident reporting and review tools will be built here using the shared PELT workspace components."
    },
    "finance-dashboard": {
      title: "Finance Dashboard",
      subtitle: "A workspace for finance and business reporting.",
      description: "Finance, receivables, and payroll views will be built here using the shared PELT workspace components."
    },
    "operations-dashboard": {
      title: "Operations Dashboard",
      subtitle: "Operational oversight for teams and client sites.",
      description: "Operations and dispatch views will be built here using the shared PELT workspace components."
    },
    "client-intake": {
      title: "Client Intake Forms",
      subtitle: "A consistent starting point for new client relationships.",
      description: "Client intake and onboarding forms will be built here using the shared PELT workspace components."
    },
    "client-management": {
      title: "Client Management",
      subtitle: "A shared workspace for clients and contracts.",
      description: "Client records and contract management will be built here using the shared PELT workspace components."
    }
  };

  var shell;
  var sidebar;
  var toggle;
  var scrim;
  var title;
  var subtitle;
  var directory;
  var placeholder;
  var placeholderTitle;
  var placeholderDescription;

  function closeMobileNavigation() {
    shell.classList.remove("mobile-nav-open");
    scrim.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }

  function toggleNavigation() {
    if (window.matchMedia("(max-width: 767px)").matches) {
      var isOpen = shell.classList.toggle("mobile-nav-open");
      scrim.hidden = !isOpen;
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      if (isOpen) {
        sidebar.querySelector(".nav-link").focus();
      }
      return;
    }

    var isCollapsed = shell.classList.toggle("sidebar-collapsed");
    toggle.setAttribute("aria-expanded", String(!isCollapsed));
    toggle.setAttribute("aria-label", isCollapsed ? "Expand sidebar" : "Collapse sidebar");
  }

  function renderRoute() {
    var id = window.location.hash.slice(1) || "ceo-dashboard";
    if (!Object.prototype.hasOwnProperty.call(modules, id)) {
      id = "ceo-dashboard";
      window.history.replaceState(null, "", window.location.pathname + window.location.search + "#" + id);
    }

    var module = modules[id];
    title.textContent = module.title;
    subtitle.textContent = module.subtitle;
    directory.hidden = id !== "ceo-dashboard";
    placeholder.hidden = id === "ceo-dashboard";
    placeholderTitle.textContent = module.title + " foundation";
    placeholderDescription.textContent = module.description;

    document.title = "PELT Security | " + module.title;
    document.querySelectorAll("[data-module]").forEach(function (link) {
      if (link.getAttribute("data-module") === id) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (window.matchMedia("(max-width: 767px)").matches) {
      closeMobileNavigation();
    }
  }

  function initializeNavigation() {
    shell = document.getElementById("appShell");
    sidebar = document.getElementById("appSidebar");
    toggle = document.getElementById("navigationToggle");
    scrim = document.getElementById("sidebarScrim");
    title = document.getElementById("pageTitle");
    subtitle = document.getElementById("pageSubtitle");
    directory = document.getElementById("moduleDirectory");
    placeholder = document.getElementById("modulePlaceholder");
    placeholderTitle = document.getElementById("placeholderTitle");
    placeholderDescription = document.getElementById("placeholderDescription");

    toggle.addEventListener("click", toggleNavigation);
    scrim.addEventListener("click", closeMobileNavigation);
    window.addEventListener("hashchange", renderRoute);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && shell.classList.contains("mobile-nav-open")) {
        closeMobileNavigation();
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (!window.matchMedia("(max-width: 767px)").matches) {
        closeMobileNavigation();
      }
    });

    renderRoute();
  }

  document.addEventListener("DOMContentLoaded", initializeNavigation);
})();

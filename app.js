(function () {
  const KEYS = {
    name: "lyssy.name",
    state: "lyssy.state",
    theme: "lyssy.theme",
  };

  const STATES = ["QLD", "NSW", "VIC", "SA", "WA", "TAS", "NT", "ACT"];
  const THEMES = ["pink", "blue", "mint"];
  const SCREENS = ["home", "tips", "mistakes", "videos", "hours", "apps"];
  const THEME_COLORS = {
    pink: "#F4A6C1",
    blue: "#7EAFF0",
    mint: "#7DCFB0",
  };

  const greetingName = document.getElementById("greeting-name");
  const nameInput = document.getElementById("name-input");
  const stateSelect = document.getElementById("state-select");
  const stateChip = document.getElementById("state-chip");
  const themeButtons = Array.from(document.querySelectorAll(".theme-swatch"));
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const appsData = window.LYSSY_APPS_DATA || { lastChecked: "", unofficialNote: "", states: {} };
  const appsLede = document.getElementById("apps-lede");
  const appsChecked = document.getElementById("apps-checked");
  const appsNote = document.getElementById("apps-note");
  const appsStatePanel = document.getElementById("apps-state-panel");
  const appsOtherBtn = document.getElementById("apps-other-btn");
  const appsOtherPanel = document.getElementById("apps-other-panel");
  const appsStateGrid = document.getElementById("apps-state-grid");
  let homeState = "QLD";
  let viewingState = "QLD";

  function readStore(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (err) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      /* Private mode can block storage; the UI still works for this visit. */
    }
  }

  function cleanName(value) {
    return String(value || "").replace(/\s+/g, " ").trim().slice(0, 24);
  }

  function displayName(value) {
    return cleanName(value) || "there";
  }

  function applyTheme(theme) {
    const next = THEMES.indexOf(theme) === -1 ? "pink" : theme;
    document.documentElement.setAttribute("data-theme", next);
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", THEME_COLORS[next]);
    }
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-theme") === next ? "true" : "false");
    });
    writeStore(KEYS.theme, next);
  }

  function applyName(name) {
    const cleaned = cleanName(name);
    greetingName.textContent = displayName(cleaned);
    if (document.activeElement !== nameInput) {
      nameInput.value = cleaned;
    }
    writeStore(KEYS.name, cleaned);
  }

  function applyState(state) {
    const next = STATES.indexOf(state) === -1 ? "QLD" : state;
    const homeChanged = next !== homeState;
    homeState = next;
    stateSelect.value = next;
    stateChip.textContent = next;
    writeStore(KEYS.state, next);
    if (homeChanged) {
      viewingState = next;
    }
    renderApps();
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function linkButton(href, label, kind) {
    if (!href) {
      return "";
    }
    return (
      '<a class="apps-link apps-link-' +
      kind +
      '" href="' +
      escapeHtml(href) +
      '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(label) +
      "</a>"
    );
  }

  function renderApps() {
    if (!appsStatePanel) {
      return;
    }
    const data = appsData.states[viewingState] || appsData.states.QLD;
    const viewingHome = viewingState === homeState;
    if (appsChecked) {
      appsChecked.textContent = "Last checked: " + (appsData.lastChecked || "unknown");
    }
    if (appsNote) {
      appsNote.textContent = appsData.unofficialNote || "";
    }
    if (appsLede) {
      appsLede.textContent = viewingHome
        ? "Showing official apps and pages for " + data.name + ", the state you picked on the home screen."
        : "Showing official apps and pages for " + data.name + ". Your home screen state is still " + homeState + ".";
    }
    if (appsOtherBtn) {
      appsOtherBtn.textContent = viewingHome ? "See other states" : "See other states, or go back to " + homeState;
    }

    const cards = (data.items || [])
      .map(function (item) {
        const buttons = [
          linkButton(item.page, "Official page", "page"),
          linkButton(item.extraPage, item.extraPageLabel || "Open link", "page"),
          linkButton(item.play, "Google Play", "play"),
          linkButton(item.appStore, "App Store", "store"),
        ].join("");
        const carry = item.carryTitle
          ? '<div class="apps-carry">' +
            '<p class="apps-carry-title">' +
            escapeHtml(item.carryTitle) +
            "</p>" +
            "<p>" +
            escapeHtml(item.carryAnswer) +
            "</p>" +
            (item.carryTips ? "<p>" + escapeHtml(item.carryTips) + "</p>" : "") +
            (item.carrySource
              ? '<p class="apps-source">Carry rule source: <a href="' +
                escapeHtml(item.carrySource) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(item.carrySource) +
                "</a></p>"
              : "") +
            (item.carryExtraSource
              ? '<p class="apps-source">Also: <a href="' +
                escapeHtml(item.carryExtraSource) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(item.carryExtraSource) +
                "</a></p>"
              : "") +
            "</div>"
          : "";
        return (
          '<article class="apps-card">' +
          '<p class="apps-kind">' +
          escapeHtml(item.kind) +
          "</p>" +
          "<h2>" +
          escapeHtml(item.name) +
          "</h2>" +
          "<p>" +
          escapeHtml(item.summary) +
          "</p>" +
          carry +
          '<div class="apps-links">' +
          buttons +
          "</div>" +
          '<p class="apps-source">Source: <a href="' +
          escapeHtml(item.source) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.source) +
          "</a></p>" +
          "</article>"
        );
      })
      .join("");

    appsStatePanel.innerHTML =
      '<p class="apps-state-kicker">' +
      escapeHtml(viewingState) +
      " · " +
      escapeHtml(data.name) +
      "</p>" +
      cards;

    if (appsStateGrid) {
      appsStateGrid.innerHTML = STATES.map(function (code) {
        const state = appsData.states[code];
        const label = state ? state.name : code;
        const pressed = code === viewingState ? "true" : "false";
        const homeMark = code === homeState ? " · yours" : "";
        return (
          '<button type="button" class="apps-state-btn" data-apps-state="' +
          code +
          '" aria-pressed="' +
          pressed +
          '">' +
          escapeHtml(code) +
          " — " +
          escapeHtml(label) +
          homeMark +
          "</button>"
        );
      }).join("");
    }
  }

  function currentScreen() {
    const hash = (location.hash || "#home").replace("#", "");
    return SCREENS.indexOf(hash) === -1 ? "home" : hash;
  }

  function showScreen(name) {
    SCREENS.forEach(function (screen) {
      const node = document.getElementById("screen-" + screen);
      const active = screen === name;
      node.hidden = !active;
      node.classList.toggle("is-active", active);
    });
    window.scrollTo(0, 0);
    const heading = document.querySelector("#screen-" + name + " h1");
    if (heading && name !== "home") {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  function goHome() {
    if (location.hash && location.hash !== "#home") {
      location.hash = "#home";
    } else {
      showScreen("home");
    }
  }

  const savedName = readStore(KEYS.name, "Alyssa");
  const savedState = readStore(KEYS.state, "QLD");
  const savedTheme = readStore(KEYS.theme, "pink");

  applyTheme(savedTheme);
  applyName(savedName === "" ? "" : savedName || "Alyssa");
  homeState = STATES.indexOf(savedState) === -1 ? "QLD" : savedState;
  viewingState = homeState;
  applyState(savedState);
  nameInput.value = cleanName(savedName === "" ? "" : savedName || "Alyssa");
  showScreen(currentScreen());

  nameInput.addEventListener("input", function () {
    applyName(nameInput.value);
  });

  nameInput.addEventListener("blur", function () {
    nameInput.value = cleanName(nameInput.value);
    applyName(nameInput.value);
  });

  stateSelect.addEventListener("change", function () {
    applyState(stateSelect.value);
  });

  stateChip.addEventListener("click", function () {
    document.getElementById("personalise").scrollIntoView({ behavior: "smooth", block: "start" });
    stateSelect.focus();
  });

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.getAttribute("data-theme"));
    });
  });

  document.querySelectorAll("[data-back]").forEach(function (button) {
    button.addEventListener("click", goHome);
  });

  if (appsOtherBtn && appsOtherPanel) {
    appsOtherBtn.addEventListener("click", function () {
      const open = appsOtherPanel.hidden;
      appsOtherPanel.hidden = !open;
      appsOtherBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (appsStateGrid) {
    appsStateGrid.addEventListener("click", function (event) {
      const button = event.target.closest("[data-apps-state]");
      if (!button) {
        return;
      }
      viewingState = button.getAttribute("data-apps-state");
      renderApps();
      window.scrollTo(0, 0);
    });
  }

  window.addEventListener("hashchange", function () {
    showScreen(currentScreen());
  });

  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;

    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController || refreshing) {
        return;
      }
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(function () {
        /* Offline install still works from the last successful registration. */
      });
    });
  }
})();

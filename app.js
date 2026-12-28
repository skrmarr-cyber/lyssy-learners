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
    stateSelect.value = next;
    stateChip.textContent = next;
    writeStore(KEYS.state, next);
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

(function () {
  const STATES = ["QLD", "NSW", "VIC", "SA", "WA", "TAS", "NT", "ACT"];
  const tipsData = window.LYSSY_TIPS || { items: [], lastChecked: "", note: "", unofficialNote: "" };
  const mistakesData = window.LYSSY_MISTAKES || { items: [], lastChecked: "", note: "", unofficialNote: "", stateNames: {}, stateDifferences: {} };

  const tipsRoot = document.getElementById("tips-list");
  const mistakesRoot = document.getElementById("mistakes-list");
  const tipsIntro = document.getElementById("tips-intro");
  const mistakesIntro = document.getElementById("mistakes-intro");
  const tipsAbout = document.getElementById("tips-about");
  const mistakesAbout = document.getElementById("mistakes-about");
  const stateSelect = document.getElementById("state-select");

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentState() {
    const value = stateSelect ? stateSelect.value : "QLD";
    return STATES.indexOf(value) === -1 ? "QLD" : value;
  }

  function stateName(code) {
    return (mistakesData.stateNames && mistakesData.stateNames[code]) || code;
  }

  function uniqueSources(groups) {
    const seen = {};
    const list = [];
    (groups || []).forEach(function (sources) {
      (sources || []).forEach(function (source) {
        if (!source || !source.url || seen[source.url]) return;
        seen[source.url] = true;
        list.push(source);
      });
    });
    return list;
  }

  function aboutPanel(data, sourceGroups) {
    const sources = uniqueSources(sourceGroups);
    const links = sources
      .map(function (source) {
        return (
          '<a href="' +
          escapeHtml(source.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(source.name) +
          "</a>"
        );
      })
      .join("");
    return (
      '<details class="about-panel">' +
      "<summary>Sources / About</summary>" +
      "<p>" +
      escapeHtml(data.note) +
      "</p>" +
      "<p>" +
      escapeHtml(data.unofficialNote) +
      "</p>" +
      "<p>Last checked: " +
      escapeHtml(data.lastChecked) +
      "</p>" +
      '<div class="about-sources">' +
      links +
      "</div>" +
      "</details>"
    );
  }

  function primaryLabel(labels) {
    const order = ["Instant fail", "Fail item", "Test may stop", "Can add up", "Minor error", "Common mistake"];
    for (let i = 0; i < order.length; i += 1) {
      if ((labels || []).indexOf(order[i]) !== -1) return order[i];
    }
    return "";
  }

  function labelClass(label) {
    const key = String(label || "").toLowerCase();
    if (key.indexOf("instant") !== -1) return "label-instant";
    if (key.indexOf("minor") !== -1) return "label-minor";
    if (key.indexOf("fail") !== -1 || key.indexOf("add up") !== -1) return "label-fail";
    return "label-note";
  }

  function otherStateNotes(notes, state) {
    const entries = Object.keys(notes || {}).filter(function (code) {
      return code !== state && notes[code];
    });
    if (!entries.length) return "";
    return (
      '<details class="other-notes">' +
      "<summary>Other states</summary>" +
      entries
        .map(function (code) {
          return "<p><strong>" + escapeHtml(code) + ":</strong> " + escapeHtml(notes[code]) + "</p>";
        })
        .join("") +
      "</details>"
    );
  }

  function renderIntro(node, state, hint) {
    if (!node) return;
    node.innerHTML =
      '<p class="guide-state">' +
      escapeHtml(stateName(state)) +
      '</p><p class="guide-hint">' +
      escapeHtml(hint) +
      "</p>";
  }

  function renderTips() {
    if (!tipsRoot) return;
    const state = currentState();
    renderIntro(tipsIntro, state, "Tap a card for the full tip.");
    tipsRoot.innerHTML = (tipsData.items || [])
      .map(function (item, index) {
        const ownNote = item.stateNotes && item.stateNotes[state];
        return (
          '<details class="tip-card">' +
          "<summary>" +
          '<span class="card-icon" aria-hidden="true">' +
          escapeHtml(item.icon || String(index + 1)) +
          "</span>" +
          '<span class="card-copy">' +
          '<span class="card-kicker">Tip ' +
          (index + 1) +
          "</span>" +
          "<strong>" +
          escapeHtml(item.title) +
          "</strong>" +
          "<span>" +
          escapeHtml(item.line || item.body) +
          "</span>" +
          "</span>" +
          "</summary>" +
          '<div class="card-detail">' +
          "<p>" +
          escapeHtml(item.body) +
          "</p>" +
          (ownNote ? '<p class="state-note">' + escapeHtml(ownNote) + "</p>" : "") +
          otherStateNotes(item.stateNotes, state) +
          "</div>" +
          "</details>"
        );
      })
      .join("");
    if (tipsAbout) {
      tipsAbout.innerHTML = aboutPanel(
        tipsData,
        (tipsData.items || []).map(function (item) {
          return item.sources;
        })
      );
    }
  }

  function renderMistakes() {
    if (!mistakesRoot) return;
    const state = currentState();
    renderIntro(mistakesIntro, state, "Tap a card to see how to avoid it.");

    const overview = mistakesData.stateDifferences && mistakesData.stateDifferences[state];
    const overviewHtml = overview
      ? '<details class="state-overview">' +
        "<summary>" +
        '<span class="card-icon" aria-hidden="true">📍</span>' +
        '<span class="card-copy">' +
        '<span class="card-kicker">Your test</span>' +
        "<strong>" +
        escapeHtml(overview.title) +
        "</strong>" +
        "<span>" +
        escapeHtml(overview.line || overview.body) +
        "</span>" +
        "</span>" +
        "</summary>" +
        '<div class="card-detail"><p>' +
        escapeHtml(overview.body) +
        "</p></div>" +
        "</details>"
      : "";

    const cards = (mistakesData.items || [])
      .map(function (item) {
        const labels = (item.labels && item.labels[state]) || [];
        const label = primaryLabel(labels);
        const ownNote = item.stateNotes && item.stateNotes[state];
        const avoidExtra = item.avoidByState && item.avoidByState[state];
        return (
          '<details class="mistake-card">' +
          "<summary>" +
          '<span class="card-icon" aria-hidden="true">' +
          escapeHtml(item.icon || "!") +
          "</span>" +
          '<span class="card-copy">' +
          (label ? '<span class="mistake-label ' + labelClass(label) + '">' + escapeHtml(label) + "</span>" : "") +
          "<strong>" +
          escapeHtml(item.title) +
          "</strong>" +
          "<span>" +
          escapeHtml(item.line || item.looksLike) +
          "</span>" +
          "</span>" +
          "</summary>" +
          '<div class="card-detail">' +
          "<p>" +
          escapeHtml(item.looksLike) +
          "</p>" +
          "<h3>How to avoid it</h3>" +
          "<p>" +
          escapeHtml(item.avoid) +
          "</p>" +
          (avoidExtra ? "<p>" + escapeHtml(avoidExtra) + "</p>" : "") +
          (item.generalNote ? "<p>" + escapeHtml(item.generalNote) + "</p>" : "") +
          (ownNote ? '<p class="state-note">' + escapeHtml(ownNote) + "</p>" : "") +
          otherStateNotes(item.stateNotes, state) +
          "</div>" +
          "</details>"
        );
      })
      .join("");

    mistakesRoot.innerHTML = overviewHtml + cards;
    if (mistakesAbout) {
      const groups = (mistakesData.items || []).map(function (item) {
        return item.sources;
      });
      Object.keys(mistakesData.stateDifferences || {}).forEach(function (code) {
        groups.push(mistakesData.stateDifferences[code].sources);
      });
      mistakesAbout.innerHTML = aboutPanel(mistakesData, groups);
    }
  }

  function renderAll() {
    renderTips();
    renderMistakes();
  }

  renderAll();

  if (stateSelect) {
    stateSelect.addEventListener("change", renderAll);
  }

  window.addEventListener("hashchange", function () {
    const hash = (location.hash || "").replace("#", "");
    if (hash === "tips" || hash === "mistakes") {
      renderAll();
    }
  });
})();
